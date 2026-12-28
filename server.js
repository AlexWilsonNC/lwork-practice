const express = require('express');
const path = require("path");
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();
// const https = require('https');
const crypto = require('crypto');
const nodemailer = require('nodemailer');
const multer = require('multer');
const streamifier = require('streamifier');
const { v2: cloudinary } = require('cloudinary');

const app = express();
const port = process.env.PORT || 5000;

// Bulk card request protection
const MAX_ACTIVE_CARD_LOADS = 2;
const MAX_QUEUED_CARD_LOADS = 6;
const MAX_CARD_REQUESTS = 50;
const CARD_QUEUE_TIMEOUT = 5000;

let activeCardLoads = 0;
let pendingCardRequests = 0;

const cardLoadQueue = [];
const inFlightCardRequests = new Map();

function cardServerBusyError() {
  const error = new Error('Card server is temporarily busy');
  error.status = 503;
  return error;
}

function processCardLoadQueue() {
  while (
    activeCardLoads < MAX_ACTIVE_CARD_LOADS &&
    cardLoadQueue.length > 0
  ) {
    const job = cardLoadQueue.shift();

    clearTimeout(job.timer);
    activeCardLoads++;

    Promise.resolve()
      .then(job.task)
      .then(job.resolve, job.reject)
      .finally(() => {
        activeCardLoads--;
        processCardLoadQueue();
      });
  }
}

function queueCardLoad(task) {
  if (cardLoadQueue.length >= MAX_QUEUED_CARD_LOADS) {
    return Promise.reject(cardServerBusyError());
  }

  return new Promise((resolve, reject) => {
    const job = { task, resolve, reject };

    job.timer = setTimeout(() => {
      const index = cardLoadQueue.indexOf(job);

      if (index !== -1) {
        cardLoadQueue.splice(index, 1);
        reject(cardServerBusyError());
      }
    }, CARD_QUEUE_TIMEOUT);

    cardLoadQueue.push(job);
    processCardLoadQueue();
  });
}

app.use(cors());
app.use(express.json());

const ORIGIN_SECRET = process.env.ORIGIN_SECRET;

const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const CANONICAL_HOST = 'www.ptcglegends.com';
const HEROKU_HOSTS = new Set([
  'ptcg-legends-6abc11783376.herokuapp.com',
  'ptcglegends.herokuapp.com',
]);

app.use((req, res, next) => {
  const host = (req.headers.host || '').split(':')[0].toLowerCase();

  // Do not redirect the public Heroku hostname anymore.
  // Requests hitting Heroku directly should die here instead.
  if (HEROKU_HOSTS.has(host)) {
    return res.status(403).send('Forbidden');
  }

  // Keep the apex domain redirect working.
  if (host === 'ptcglegends.com') {
    return res.redirect(301, `https://${CANONICAL_HOST}${req.originalUrl}`);
  }

  // Production traffic for www must have been sent through Cloudflare.
  if (process.env.NODE_ENV === 'production' && host === CANONICAL_HOST) {
    const suppliedSecret = req.get('X-PTCGL-Origin');

    if (!ORIGIN_SECRET || suppliedSecret !== ORIGIN_SECRET) {
      return res.status(403).send('Forbidden');
    }
  }

  next();
});

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const {
  MONGODB_URI,
  CARD_MONGODB_URI,
  PLAYERS_MONGODB_URI,
  DECKS_MONGODB_URI,
  EMAILS_MONGODB_URI,
  CARDSINDECKLISTS_MONGODB_URI,
  JWT_SECRET,
  SALT_ROUNDS = 10,
  USER_MONGODB_URI,
  PROMOS_PER_FORMAT_MONGODB_URI
} = process.env;

mongoose.connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connection successful'))
  .catch(err => console.error('MongoDB connection error:', err));

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const authConnection = mongoose.createConnection(
  USER_MONGODB_URI,
  { useNewUrlParser: true, useUnifiedTopology: true }
);
authConnection.on('error', console.error.bind(console, 'Auth DB error:'));
authConnection.once('open', () => console.log('Connected to Auth DB'));

const eventConnection = mongoose.createConnection(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
const cardConnection = mongoose.createConnection(CARD_MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
const playersConnection = mongoose.createConnection(PLAYERS_MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
const decksConnection = mongoose.createConnection(DECKS_MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
const decklistsDb = mongoose.createConnection(CARDSINDECKLISTS_MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
const emailsConnection = mongoose.createConnection(EMAILS_MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });
const promosPerFormatConnection = mongoose.createConnection(PROMOS_PER_FORMAT_MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });

async function getCardByKey(key) {
  if (!key) return null;
  const i = key.lastIndexOf('-');
  if (i < 0) return null;
  const set = key.slice(0, i);
  const number = key.slice(i + 1);
  const collection = cardConnection.collection(set);
  if (!collection) return null;
  return await collection.findOne({ number: String(number) });
}

async function getPromoCardsForFormat(format) {
  if (!format) return [];

  const promoDocs = await promosPerFormatConnection
    .collection('legalPromos')
    .find({ format: String(format) })
    .toArray();

  const cards = await Promise.all(
    promoDocs.map(async doc => {
      if (!doc?.key) return null;
      return await getCardByKey(doc.key);
    })
  );

  return cards.filter(Boolean);
}

function pickMascotFields(card, prefix = '') {
  if (!card) return {};
  const img = card.images?.large || null;
  const trait = {
    HasAncientTrait: !!card.ancientTrait,
    IsTagTeam: !!(card.subtypes || []).includes('TAG TEAM'),
    HasBreakTrait: !!(card.subtypes || []).includes('BREAK'),
    IsLegendCard: !!(card.subtypes || []).includes('LEGEND'),
    SpecificallyLugiaLegend: card.name === 'Lugia LEGEND',
    SpecificallyZoroarkGX: card.name === 'Zoroark-GX',
  };
  return prefix
    ? {
      [`${prefix}MascotImageUrl`]: img,
      [`${prefix}HasAncientTrait`]: trait.HasAncientTrait,
      [`${prefix}IsTagTeam`]: trait.IsTagTeam,
      [`${prefix}HasBreakTrait`]: trait.HasBreakTrait,
      [`${prefix}IsLegendCard`]: trait.IsLegendCard,
      [`${prefix}SpecificallyLugiaLegend`]: trait.SpecificallyLugiaLegend,
      [`${prefix}SpecificallyZoroarkGX`]: trait.SpecificallyZoroarkGX,
    }
    : {
      mascotImageUrl: img,
      hasAncientTrait: trait.HasAncientTrait,
      isTagTeam: trait.IsTagTeam,
      hasBreakTrait: trait.HasBreakTrait,
      isLegendCard: trait.IsLegendCard,
      specificallyLugiaLegend: trait.SpecificallyLugiaLegend,
      specificallyZoroarkGX: trait.SpecificallyZoroarkGX,
    };
}

[eventConnection, cardConnection, playersConnection, decksConnection, emailsConnection, promosPerFormatConnection]
  .forEach(conn => {
    conn.on('error', console.error.bind(console, `MongoDB connection error for ${conn.name}:`));
    conn.once('open', () => console.log(`Connected to ${conn.name}`));
  });

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  email: { type: String, unique: true, required: true },
  passwordHash: { type: String, required: true },
  decks: [{
    name: { type: String, required: true },
    mascotCard: { type: String, required: true },
    secondaryMascotCard: { type: String, default: null },
    description: { type: String },
    decklist: { type: Object, required: true },
    createdAt: { type: Date, default: Date.now },
    folderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Folder', default: null },
    favorite: { type: Boolean, default: false },
    mascotImageUrl: { type: String, default: null },
    secondaryMascotImageUrl: { type: String, default: null },
    hasAncientTrait: { type: Boolean, default: false },
    isTagTeam: { type: Boolean, default: false },
    hasBreakTrait: { type: Boolean, default: false },
    isLegendCard: { type: Boolean, default: false },
    specificallyLugiaLegend: { type: Boolean, default: false },
    specificallyZoroarkGX: { type: Boolean, default: false },
    secondaryHasAncientTrait: { type: Boolean, default: false },
    secondaryIsTagTeam: { type: Boolean, default: false },
    secondaryHasBreakTrait: { type: Boolean, default: false },
    secondaryIsLegendCard: { type: Boolean, default: false },
    secondarySpecificallyLugiaLegend: { type: Boolean, default: false },
    secondarySpecificallyZoroarkGX: { type: Boolean, default: false }
  }],
  folders: [{
    name: { type: String, required: true },
    order: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    locked: { type: Boolean, default: false },
    isPublic: { type: Boolean, default: false },
    color: { type: String, default: '#1290eb' }
  }]
});
const User = authConnection.model('User', userSchema, 'users');

function requireAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or malformed Authorization header' });
  }
  const token = auth.split(' ')[1];
  try {
    const { sub } = jwt.verify(token, JWT_SECRET);
    req.userId = sub;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

const plannedEventChecklistItemSchema = new mongoose.Schema(
  {
    completed: {
      type: Boolean,
      default: false
    },

    costCents: {
      type: Number,
      default: 0,
      min: 0
    },

    role: {
      type: String,
      default: '',
      trim: true,
      maxlength: 100
    },

    coveredByOrganizer: {
      type: Boolean,
      default: false
    }
  },
  {
    _id: false
  }
);

const plannedEventChecklistSchema = new mongoose.Schema(
  {
    registered: {
      type: plannedEventChecklistItemSchema,
      default: () => ({})
    },

    travelBooked: {
      type: plannedEventChecklistItemSchema,
      default: () => ({})
    },

    hotelBooked: {
      type: plannedEventChecklistItemSchema,
      default: () => ({})
    },

    decklistSubmitted: {
      type: plannedEventChecklistItemSchema,
      default: () => ({})
    },

    checkedIn: {
      type: plannedEventChecklistItemSchema,
      default: () => ({})
    },

    swagPickedUp: {
      type: plannedEventChecklistItemSchema,
      default: () => ({})
    },

    applicationSubmitted: {
      type: plannedEventChecklistItemSchema,
      default: () => ({})
    },

    roleAssigned: {
      type: plannedEventChecklistItemSchema,
      default: () => ({})
    }
  },
  {
    _id: false
  }
);

const plannedEventSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  eventKey: {
    type: String,
    required: true
  },
  eventName: {
    type: String,
    required: true
  },
  eventDate: {
    type: Date,
    required: true
  },
  eventLogo: {
    type: String,
    default: ''
  },
  eventType: {
    type: String,
    default: ''
  },
  eventLocation: {
    type: String,
    default: ''
  },
  eventSite: {
    type: String,
    default: ''
  },
  attendanceStatus: {
    type: String,
    enum: [
      'interested',
      'going',
      'judging',
      'staffing',
      'casting',
      'spectating'
      // 'cancelled'
    ],
    default: 'interested'
  },
  checklist: {
    type: plannedEventChecklistSchema,
    default: () => ({})
  },
  eventDeck: {
    name: {
      type: String,
      default: ''
    },

    mascotCard: {
      type: String,
      default: ''
    },

    secondaryMascotCard: {
      type: String,
      default: null
    },

    description: {
      type: String,
      default: ''
    },

    /*
     * Uses the same flat array saved by ExportButtons.jsx.
     */
    decklist: {
      type: Array,
      default: undefined
    },

    mascotImageUrl: {
      type: String,
      default: null
    },

    secondaryMascotImageUrl: {
      type: String,
      default: null
    },

    hasAncientTrait: {
      type: Boolean,
      default: false
    },

    isTagTeam: {
      type: Boolean,
      default: false
    },

    hasBreakTrait: {
      type: Boolean,
      default: false
    },

    isLegendCard: {
      type: Boolean,
      default: false
    },

    specificallyLugiaLegend: {
      type: Boolean,
      default: false
    },

    specificallyZoroarkGX: {
      type: Boolean,
      default: false
    },

    secondaryHasAncientTrait: {
      type: Boolean,
      default: false
    },

    secondaryIsTagTeam: {
      type: Boolean,
      default: false
    },

    secondaryHasBreakTrait: {
      type: Boolean,
      default: false
    },

    secondaryIsLegendCard: {
      type: Boolean,
      default: false
    },

    secondarySpecificallyLugiaLegend: {
      type: Boolean,
      default: false
    },

    secondarySpecificallyZoroarkGX: {
      type: Boolean,
      default: false
    },
    sourceCollectionDeckId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null
    },

    updatedAt: {
      type: Date,
      default: null
    }
  },
  notes: {
    type: String,
    default: '',
    maxlength: 5000
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

plannedEventSchema.index(
  { userId: 1, eventKey: 1 },
  { unique: true }
);

const PlannedEvent = authConnection.model(
  'PlannedEvent',
  plannedEventSchema,
  'plannedEvents'
);

const cleanMoneyCents = value => {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 0;

  return Math.max(0, Math.round(parsed));
};

const cleanChecklistText = (value, maxLength = 100) =>
  String(value || '')
    .trim()
    .slice(0, maxLength);

const sanitizeChecklistItem = item => ({
  completed: Boolean(item?.completed),

  costCents: cleanMoneyCents(
    item?.costCents
  ),

  role: cleanChecklistText(
    item?.role,
    100
  ),

  coveredByOrganizer: Boolean(
    item?.coveredByOrganizer
  )
});

const sanitizeChecklist = checklist => ({
  registered: sanitizeChecklistItem(
    checklist?.registered
  ),

  travelBooked: sanitizeChecklistItem(
    checklist?.travelBooked
  ),

  hotelBooked: sanitizeChecklistItem(
    checklist?.hotelBooked
  ),

  decklistSubmitted: sanitizeChecklistItem(
    checklist?.decklistSubmitted
  ),

  checkedIn: sanitizeChecklistItem(
    checklist?.checkedIn
  ),

  swagPickedUp: sanitizeChecklistItem(
    checklist?.swagPickedUp
  ),

  applicationSubmitted: sanitizeChecklistItem(
    checklist?.applicationSubmitted
  ),

  roleAssigned: sanitizeChecklistItem(
    checklist?.roleAssigned
  )
});

const tournamentReportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  username: { type: String, required: true },

  eventName: { type: String, required: true },
  eventType: { type: String, required: true },
  format: { type: String, required: true },
  placement: { type: Number, default: null },

  playerDeck: {
    sprite1: { type: String, required: true },
    sprite2: { type: String, default: '' },
    label: { type: String, default: '' }
  },

  rounds: [{
    round: Number,
    opponentName: String,
    opponentDeck: {
      sprite1: String,
      sprite2: String,
      label: String
    },
    result: String, // W, L, T, ID, BYE, NO_SHOW
    wentFirst: String, // first, second, unknown
    notes: String
  }],

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const TournamentReport = authConnection.model(
  'TournamentReport',
  tournamentReportSchema,
  'tournamentReports'
);

app.post('/api/user/tournament-reports', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('username');
    if (!user) return res.status(404).json({ error: 'User not found' });

    const {
      eventName,
      eventType,
      format,
      placement,
      playerDeck,
      rounds = []
    } = req.body;

    if (!eventName || !eventType || !format || !playerDeck?.sprite1) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const report = await TournamentReport.create({
      userId: req.userId,
      username: user.username,
      eventName,
      eventType,
      format,
      placement: placement || null,
      playerDeck,
      rounds,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.json({ success: true, report });
  } catch (err) {
    console.error('Create tournament report failed:', err);
    res.status(500).json({ error: 'Could not create tournament report' });
  }
});

app.get('/api/user/tournament-reports', requireAuth, async (req, res) => {
  try {
    const reports = await TournamentReport
      .find({ userId: req.userId })
      .sort({ createdAt: -1 });

    res.json(reports);
  } catch (err) {
    console.error('Load tournament reports failed:', err);
    res.status(500).json({ error: 'Could not load tournament reports' });
  }
});

app.get('/api/user/tournament-reports/:id', requireAuth, async (req, res) => {
  try {
    const report = await TournamentReport.findOne({
      _id: req.params.id,
      userId: req.userId
    });

    if (!report) return res.status(404).json({ error: 'Report not found' });

    res.json(report);
  } catch (err) {
    console.error('Load tournament report failed:', err);
    res.status(500).json({ error: 'Could not load tournament report' });
  }
});

app.patch('/api/user/tournament-reports/:id', requireAuth, async (req, res) => {
  try {
    const report = await TournamentReport.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      {
        ...req.body,
        updatedAt: new Date()
      },
      { new: true }
    );

    if (!report) return res.status(404).json({ error: 'Report not found' });

    res.json({ success: true, report });
  } catch (err) {
    console.error('Update tournament report failed:', err);
    res.status(500).json({ error: 'Could not update tournament report' });
  }
});

app.delete('/api/user/tournament-reports/:id', requireAuth, async (req, res) => {
  try {
    const deleted = await TournamentReport.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!deleted) return res.status(404).json({ error: 'Report not found' });

    res.json({ success: true });
  } catch (err) {
    console.error('Delete tournament report failed:', err);
    res.status(500).json({ error: 'Could not delete tournament report' });
  }
});

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 4 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image uploads are allowed'));
    }
  }
});

function uploadBufferToCloudinary(buffer, options = {}) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: 'ptcg-legends/deck-assets',
        resource_type: 'image',
        ...options
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
}

const userDeckSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  mascotCard: { type: String, required: true },
  secondaryMascotCard: { type: String, default: null },
  description: { type: String },
  decklist: { type: Object, required: true },
  folderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Folder', default: null },
  createdAt: { type: Date, default: Date.now }
});
const UserDeck = authConnection.model('UserDeck', userDeckSchema, 'userdecks');

app.post('/api/auth/signup', async (req, res) => {
  const { email, password, username } = req.body;
  if (!username) return res.status(400).json({ error: 'Username is required' });
  if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

  const normalizedEmail = email.toLowerCase();

  try {
    const conflict = await User.findOne({
      $or: [
        { email: normalizedEmail },
        { username }
      ]
    });
    if (conflict) {
      if (conflict.email === normalizedEmail) {
        return res.status(400).json({ error: 'Email already in use' });
      } else {
        return res.status(400).json({ error: 'Username already in use' });
      }
    }

    const passwordHash = await bcrypt.hash(password, Number(SALT_ROUNDS));
    const newUser = new User({ username, email, passwordHash });
    await newUser.save();

    const token = jwt.sign({ sub: newUser._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    if (err.code === 11000) {
      res.status(400).json({ error: 'Email already in use' });
    } else {
      console.error(err);
      res.status(500).json({ error: 'Server error' });
    }
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { identifier, password } = req.body;
  if (!identifier || !password) return res.status(400).json({ error: 'Identifier and password are required' });

  try {
    const user = await User.findOne({
      $or: [
        { email: identifier.toLowerCase() },
        { username: identifier }
      ]
    });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ sub: user._id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({
      token,
      username: user.username,
      email: user.email
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/user/decks', requireAuth, async (req, res) => {
  const {
    name,
    mascotCard,
    secondaryMascotCard,
    description,
    decklist,
    folderId
  } = req.body;

  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    let folderObjectId = null;
    if (folderId) {
      const folder = user.folders.id(folderId);
      if (!folder) return res.status(400).json({ error: 'Invalid folderId' });
      folderObjectId = folder._id;
    }

    const primary = await getCardByKey(mascotCard);
    const secondary = secondaryMascotCard ? await getCardByKey(secondaryMascotCard) : null;

    const deckDoc = {
      name,
      mascotCard,
      secondaryMascotCard: secondaryMascotCard || null,
      description: description || '',
      decklist,
      folderId: folderObjectId,
      createdAt: new Date(),

      ...pickMascotFields(primary),
      ...pickMascotFields(secondary, 'secondary')
    };

    user.decks.push(deckDoc);
    await user.save();

    const created = user.decks[user.decks.length - 1];
    res.json({ success: true, deck: created });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not save deck' });
  }
});
app.get('/api/user/decks', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('decks');
    res.json(user.decks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load decks' });
  }
});
app.patch('/api/user/decks/:deckId/favorite', requireAuth, async (req, res) => {
  const { deckId } = req.params;
  const { favorite } = req.body;
  try {
    await User.updateOne(
      { _id: req.userId, 'decks._id': deckId },
      { $set: { 'decks.$.favorite': favorite } }
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not update favorite' });
  }
});
app.patch('/api/user/decks/:deckId/rename', requireAuth, async (req, res) => {
  const { deckId } = req.params;
  const { name } = req.body;
  try {
    await User.updateOne(
      { _id: req.userId, 'decks._id': deckId },
      { $set: { 'decks.$.name': name } }
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not rename deck' });
  }
});
app.patch('/api/user/decks/:deckId/description', requireAuth, async (req, res) => {
  const { deckId } = req.params;
  const { description } = req.body;
  try {
    await User.updateOne(
      { _id: req.userId, 'decks._id': deckId },
      { $set: { 'decks.$.description': description } }
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not update description' });
  }
});
app.patch('/api/user/decks/:deckId/mascots', requireAuth, async (req, res) => {
  try {
    const { mascotCard } = req.body;
    const rawSecondary = req.body.secondaryMascotCard;
    const hasSecondary = !!(rawSecondary && String(rawSecondary).trim());
    const secondaryMascotCard = hasSecondary ? String(rawSecondary).trim() : null;

    const primary = await getCardByKey(mascotCard);
    const primaryFields = pickMascotFields(primary);

    const $set = {
      'decks.$.mascotCard': mascotCard,
      'decks.$.mascotImageUrl': primaryFields.mascotImageUrl,
      'decks.$.hasAncientTrait': primaryFields.hasAncientTrait,
      'decks.$.isTagTeam': primaryFields.isTagTeam,
      'decks.$.hasBreakTrait': primaryFields.hasBreakTrait,
      'decks.$.isLegendCard': primaryFields.isLegendCard,
      'decks.$.specificallyLugiaLegend': primaryFields.specificallyLugiaLegend,
      'decks.$.specificallyZoroarkGX': primaryFields.specificallyZoroarkGX,
    };

    if (secondaryMascotCard) {
      const secondary = await getCardByKey(secondaryMascotCard);
      const sec = pickMascotFields(secondary, 'secondary');
      Object.assign($set, {
        'decks.$.secondaryMascotCard': secondaryMascotCard,
        'decks.$.secondaryMascotImageUrl': sec.secondaryMascotImageUrl || null,
        'decks.$.secondaryHasAncientTrait': !!sec.secondaryHasAncientTrait,
        'decks.$.secondaryIsTagTeam': !!sec.secondaryIsTagTeam,
        'decks.$.secondaryHasBreakTrait': !!sec.secondaryHasBreakTrait,
        'decks.$.secondaryIsLegendCard': !!sec.secondaryIsLegendCard,
        'decks.$.secondarySpecificallyLugiaLegend': !!sec.secondarySpecificallyLugiaLegend,
        'decks.$.secondarySpecificallyZoroarkGX': !!sec.secondarySpecificallyZoroarkGX,
      });
    } else {
      Object.assign($set, {
        'decks.$.secondaryMascotCard': null,
        'decks.$.secondaryMascotImageUrl': null,
        'decks.$.secondaryHasAncientTrait': false,
        'decks.$.secondaryIsTagTeam': false,
        'decks.$.secondaryHasBreakTrait': false,
        'decks.$.secondaryIsLegendCard': false,
        'decks.$.secondarySpecificallyLugiaLegend': false,
        'decks.$.secondarySpecificallyZoroarkGX': false,
      });
    }

    await User.updateOne(
      { _id: req.userId, 'decks._id': req.params.deckId },
      { $set }
    );

    const user = await User.findById(req.userId).select('decks');
    res.json({ success: true, deck: user.decks.id(req.params.deckId) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not update mascots' });
  }
});
app.post('/api/user/decks/:deckId/duplicate', requireAuth, async (req, res) => {
  const { deckId } = req.params;
  try {
    const user = await User.findById(req.userId);
    const original = user.decks.id(deckId);
    if (!original) return res.status(404).json({ error: 'Deck not found' });
    const base = original.name.replace(/\s\(\d+\)$/, '');
    const siblings = user.decks.filter(d => d.name.startsWith(base));
    const copyCount = siblings.length;
    const newName = `${base} (${copyCount})`;
    user.decks.push({
      name: newName,
      mascotCard: original.mascotCard,
      secondaryMascotCard: original.secondaryMascotCard,
      description: original.description,
      decklist: original.decklist,
      mascotImageUrl: original.mascotImageUrl,
      secondaryMascotImageUrl: original.secondaryMascotImageUrl,
      hasAncientTrait: original.hasAncientTrait,
      isTagTeam: original.isTagTeam,
      hasBreakTrait: original.hasBreakTrait,
      isLegendCard: original.isLegendCard,
      specificallyLugiaLegend: original.specificallyLugiaLegend,
      specificallyZoroarkGX: original.specificallyZoroarkGX,
      secondaryHasAncientTrait: original.secondaryHasAncientTrait,
      secondaryIsTagTeam: original.secondaryIsTagTeam,
      secondaryHasBreakTrait: original.secondaryHasBreakTrait,
      secondaryIsLegendCard: original.secondaryIsLegendCard,
      secondarySpecificallyLugiaLegend: original.secondarySpecificallyLugiaLegend,
      secondarySpecificallyZoroarkGX: original.secondarySpecificallyZoroarkGX,
    });
    await user.save();
    res.json({ success: true, deck: user.decks[user.decks.length - 1] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not duplicate deck' });
  }
});
app.get('/api/users/:username/decks/:deckId', async (req, res) => {
  try {
    const { username, deckId } = req.params;

    const user = await User.findOne({
      username: new RegExp(`^${escapeRegex(username)}$`, 'i')
    }).select('username decks folders');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const deck = user.decks.id(deckId);

    if (!deck) {
      return res.status(404).json({ error: 'Deck not found' });
    }

    const out = deck.toObject ? deck.toObject() : deck;

    const folder = out.folderId
      ? user.folders.id(out.folderId)
      : null;

    res.json({
      deck: {
        ...out,
        folderId: out.folderId ? String(out.folderId) : ''
      },
      folder: folder
        ? {
          _id: String(folder._id),
          name: folder.name,
          color: folder.color
        }
        : null,
      username: user.username
    });
  } catch (err) {
    console.error('Shared deck lookup failed:', err);
    res.status(500).json({ error: 'Could not load shared deck' });
  }
});
app.delete('/api/user/decks/:deckId', requireAuth, async (req, res) => {
  const { deckId } = req.params;
  try {
    await User.updateOne(
      { _id: req.userId },
      { $pull: { decks: { _id: deckId } } }
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not delete deck' });
  }
});
app.put('/api/user/decks/:deckId', requireAuth, async (req, res) => {
  const { name, mascotCard, secondaryMascotCard, description, decklist } = req.body;
  try {
    const user = await User.findById(req.userId);
    const deck = user.decks.id(req.params.deckId);
    if (!deck) return res.status(404).json({ error: 'Deck not found' });
    deck.name = name;
    deck.mascotCard = mascotCard;
    deck.secondaryMascotCard = secondaryMascotCard;
    deck.description = description;
    deck.decklist = decklist;
    deck.createdAt = Date.now();

    const primary = await getCardByKey(deck.mascotCard);
    Object.assign(deck, pickMascotFields(primary));
    if (deck.secondaryMascotCard) {
      const secondary = await getCardByKey(deck.secondaryMascotCard);
      Object.assign(deck, pickMascotFields(secondary, 'secondary'));
    } else {
      deck.secondaryMascotImageUrl = null;
      deck.secondaryHasAncientTrait = false;
      deck.secondaryIsTagTeam = false;
      deck.secondaryHasBreakTrait = false;
      deck.secondaryIsLegendCard = false;
      deck.secondarySpecificallyLugiaLegend = false;
      deck.secondarySpecificallyZoroarkGX = false;
    }

    await user.save();
    res.json({ success: true, deck });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not update deck' });
  }
});
userDeckSchema.add({
  folderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Folder', default: null },
  mascotImageUrl: { type: String, default: null },
  secondaryMascotImageUrl: { type: String, default: null },

  hasAncientTrait: { type: Boolean, default: false },
  isTagTeam: { type: Boolean, default: false },
  hasBreakTrait: { type: Boolean, default: false },
  isLegendCard: { type: Boolean, default: false },
  specificallyLugiaLegend: { type: Boolean, default: false },
  specificallyZoroarkGX: { type: Boolean, default: false },

  secondaryHasAncientTrait: { type: Boolean, default: false },
  secondaryIsTagTeam: { type: Boolean, default: false },
  secondaryHasBreakTrait: { type: Boolean, default: false },
  secondaryIsLegendCard: { type: Boolean, default: false },
  secondarySpecificallyLugiaLegend: { type: Boolean, default: false },
  secondarySpecificallyZoroarkGX: { type: Boolean, default: false }
});
app.get('/api/user/folders', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('folders');
    res.json(user.folders.sort((a, b) => a.order - b.order));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load folders' });
  }
});
app.post('/api/user/folders', requireAuth, async (req, res) => {
  const { name, color } = req.body;
  if (!name) return res.status(400).json({ error: 'Name is required' });

  try {
    const user = await User.findById(req.userId);
    const nextOrder = user.folders.length;
    user.folders.push({
      name,
      order: nextOrder,
      color: color || undefined
    });
    await user.save();
    res.json(user.folders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not create folder' });
  }
});
app.patch('/api/user/folders/sort', requireAuth, async (req, res) => {
  // pull both order *and* locked from the client
  const { order = [], locked = [] } = req.body;

  try {
    const user = await User.findById(req.userId);
    // build a quick lookup by folder ID
    const byId = user.folders.reduce((map, f) => {
      map[f._id] = f;
      return map;
    }, {});

    // update each folder’s order AND locked flag
    order.forEach((fid, idx) => {
      const f = byId[fid];
      if (f) {
        f.order = idx;
        f.locked = locked.includes(fid);
      }
    });

    // re‑sort the array in memory for the response
    user.folders.sort((a, b) => a.order - b.order);

    await user.save();
    res.json(user.folders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not reorder folders' });
  }
});
app.patch('/api/user/folders/:id', requireAuth, async (req, res) => {
  const { name, color } = req.body;
  try {
    const user = await User.findById(req.userId);
    const folder = user.folders.id(req.params.id);
    if (!folder) return res.status(404).json({ error: 'Folder not found' });
    folder.name = name;
    if (color !== undefined) {
      folder.color = color;
    }
    await user.save();
    res.json(user.folders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not rename folder' });
  }
});
app.patch('/api/user/decks/:deckId/move', requireAuth, async (req, res) => {
  const { folderId } = req.body;
  try {
    const user = await User.findById(req.userId);
    const deck = user.decks.id(req.params.deckId);
    if (!deck) return res.status(404).json({ error: 'Deck not found' });
    deck.folderId = folderId;
    await user.save();
    res.json({ deck });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not move deck' });
  }
});
app.get('/api/user/decks/:deckId', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    const deck = user.decks.id(req.params.deckId);
    if (!deck) return res.status(404).json({ error: 'Deck not found' });

    const out = deck.toObject ? deck.toObject() : deck;
    out.folderId = out.folderId ? String(out.folderId) : '';
    res.json(out);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Could not fetch deck' });
  }
});
app.delete('/api/user/folders/:folderId', requireAuth, async (req, res) => {
  const { folderId } = req.params;
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ error: 'User not found' });

    // remove the folder
    user.folders = user.folders.filter(f => f._id.toString() !== folderId);

    // un‐assign it from any decks
    user.decks.forEach(deck => {
      if (deck.folderId?.toString() === folderId) {
        deck.folderId = undefined;
      }
    });

    await user.save();

    // return the updated folders array
    res.json({ folders: user.folders });
  } catch (err) {
    console.error('Error deleting folder:', err);
    res.status(500).json({ error: 'Could not delete folder' });
  }
});
app.patch('/api/user/decks/:id/move', requireAuth, async (req, res) => {
  const { folderId } = req.body;
  try {
    const deck = await UserDeck.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      { folderId },
      { new: true }
    );
    if (!deck) return res.status(404).json({ error: 'Deck not found' });
    res.json({ deck });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not move deck' });
  }
});
app.patch('/api/user/profile', requireAuth, async (req, res) => {
  const { username, email } = req.body;
  if (!username && !email) {
    return res.status(400).json({ error: 'Nothing to update' });
  }
  try {
    const user = await User.findById(req.userId);
    if (username) user.username = username;
    if (email) user.email = email;
    await user.save();
    res.json({ username: user.username, email: user.email });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not update profile' });
  }
});
app.patch('/api/auth/password', requireAuth, async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Current and new passwords required' });
  }
  try {
    const user = await User.findById(req.userId);
    const match = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!match) {
      return res.status(401).json({ error: 'Current password incorrect' });
    }
    user.passwordHash = await bcrypt.hash(newPassword, Number(SALT_ROUNDS));
    await user.save();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not change password' });
  }
});
app.post('/api/auth/forgot-password', async (req, res) => {
  const { identifier } = req.body; // can be email or username
  if (!identifier) {
    return res.status(400).json({ error: 'Please provide your email or username.' });
  }

  try {
    // find by email OR username
    const user = await User.findOne({
      $or: [
        { email: identifier.toLowerCase() },
        { username: identifier }
      ]
    });
    if (!user) {
      // don’t leak which one exists
      return res.status(200).json({ message: 'If that account exists, you’ll get an email shortly.' });
    }

    // generate a random temporary password
    const tempPassword = crypto.randomBytes(4).toString('hex'); // 8 chars
    const hash = await bcrypt.hash(tempPassword, Number(SALT_ROUNDS));
    user.passwordHash = hash;
    await user.save();

    // send the email
    await transporter.sendMail({
      from: '"PTCGLegends Support" <ptcglegends@gmail.com>',
      to: user.email,
      subject: 'Your PTCGLegends Temporary Password',
      text: `Hi ${user.username},\n\n` +
        `We’ve reset your password as requested. Your temporary password is:\n\n` +
        `    ${tempPassword}\n\n` +
        `Please log in using this password. Then in your profile, choose “Change Password” to set a new one of your own.\n\n` +
        `Keep this email until you've succesfully changed your password.\n\n` +
        `~ PTCGLegends`
    });

    res.json({ message: 'If that account exists, you’ll get an email shortly.' });
  } catch (err) {
    console.error('Forgot-password error:', err);
    res.status(500).json({ error: 'Could not process that request' });
  }
});
app.patch('/api/user/folders/:id/public', requireAuth, async (req, res) => {
  const { isPublic } = req.body;
  try {
    const user = await User.findById(req.userId);
    const folder = user.folders.id(req.params.id);
    if (!folder) return res.status(404).json({ error: 'Folder not found' });
    folder.isPublic = Boolean(isPublic);
    await user.save();
    res.json({ folders: user.folders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not update folder visibility' });
  }
});
app.get('/api/public/:username/deck-collection', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username }).select('decks folders');
    if (!user) return res.status(404).json({ error: 'User not found' });

    // collect IDs of public folders
    const publicFolderIds = user.folders
      .filter(f => f.isPublic)
      .map(f => f._id.toString());

    // filter decks in those folders
    const publicDecks = user.decks
      .filter(d => d.folderId && publicFolderIds.includes(d.folderId.toString()));

    res.json({
      folders: user.folders.filter(f => f.isPublic),
      decks: publicDecks
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load public collection' });
  }
});

// Define the schema for emails
const emailSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  dateSubscribed: { type: Date, default: Date.now }
});

// Create the model for emails
const EmailSubscription = emailsConnection.model('EmailSubscription', emailSchema, 'emails');

// POST route for subscribing emails
app.post('/api/subscribe', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, message: 'Email is required' });
  }

  try {
    const newEmail = new EmailSubscription({ email });
    await newEmail.save();
    console.log(`Successfully subscribed email: ${email}`);
    res.status(200).json({ success: true, message: 'Subscription successful' });
  } catch (error) {
    if (error.code === 11000) {
      // Handle duplicate email error
      res.status(400).json({ success: false, message: 'Email is already subscribed' });
    } else {
      console.error('Error saving email subscription:', error);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  }
});

// let standingsCache = null;
// let cacheTimestamp = null;
// const cacheDuration = 5 * 60 * 1000; // 5 minutes

// const fetchStandings = () => {
//   const eventUrl = 'https://pokedata.ovh/standings/0000128/masters/0000128_Masters.json';
//   console.log('Fetching live standings from:', eventUrl);

//   https.get(eventUrl, (response) => {
//     let data = '';

//     response.on('data', (chunk) => {
//       data += chunk;
//     });

//     response.on('end', () => {
//       try {
//         const parsedData = JSON.parse(data);
//         standingsCache = parsedData;
//         cacheTimestamp = Date.now();
//         console.log('Successfully fetched and cached standings data.');
//       } catch (error) {
//         console.error('Error parsing JSON:', error.message);
//       }
//     });

//   }).on('error', (error) => {
//     console.error('Error fetching live standings:', error.message);
//   });
// };

// // Initial fetch to populate cache
// fetchStandings();

// // Regular interval fetch to refresh cache
// setInterval(fetchStandings, cacheDuration);

// app.get('/api/live-standings', (req, res) => {
//   const { eventId, isEventCompleted, finalDataUrl } = req.query;

//   let urlToFetch;
//   if (isEventCompleted === 'true' && finalDataUrl) {
//     urlToFetch = finalDataUrl;  // Use the final data URL if the event is completed
//   } else if (isEventCompleted === 'false') {
//     urlToFetch = 'https://pokedata.ovh/standings/0000129/masters/0000129_Masters.json';  // Replace with actual live URL
//   } else {
//     return res.status(400).json({ error: 'No valid URL available for fetching standings.' });
//   }

//   console.log('Fetching live standings from:', urlToFetch);

//   https.get(urlToFetch, (response) => {
//     let data = '';

//     response.on('data', (chunk) => {
//       data += chunk;
//     });

//     response.on('end', () => {
//       try {
//         const parsedData = JSON.parse(data);
//         res.json(parsedData);
//       } catch (error) {
//         console.error('Error parsing JSON:', error.message);
//         res.status(500).json({ error: 'Error parsing JSON or no data received' });
//       }
//     });

//   }).on('error', (error) => {
//     console.error('Error fetching live standings:', error.message);
//     res.status(500).json({ error: 'Error fetching live standings: ' + error.message });
//   });
// });

const eventSchema = new mongoose.Schema({
  id: String,
  name: String,
  eventType: String,
  eventLogo: String,
  date: String,
  flag: String,
  location: String,
  address: String,
  organizer: String,
  organizerLink: String,
  streamsDay1: String,
  streamsDay2: String,
  streamsDay3: String,
  format: String,
  dayOnePlayers: String,
  dayTwoPlayers: String,
});

const cardSchema = new mongoose.Schema({
  id: String,
  name: String,
  supertype: String,
  setAbbrev: String,
  subtypes: [Object],
  hp: Number,
  types: [Object],
  attacks: [Object],
  weaknesses: [Object],
  resistances: [Object],
  convertedRetreatCost: Number,
  set: {
    id: String,
    number: String,
    printedTotal: Number,
    releaseDate: String,
  },
  number: String,
  rarity: String,
  images: {
    small: String,
    large: String,
  }
});

const playerSchema = new mongoose.Schema({
  id: String,
  name: String,
  flag: String,

  legendsPoints: {
    type: mongoose.Schema.Types.Mixed,
    default: undefined
  },

  results: [{
    eventId: String,
    decklist: String,
    legendsPoints: Number,
    eventType: String,
    dq: Boolean
  }]
});

const deckSchema = new mongoose.Schema({
  label: String,
  year: String,
  decks: [{
    playerId: String,
    playerName: String,
    eventId: String,
    eventName: String,
    eventDate: String,
    division: String,
    placement: Number,
    decklist: Object,
    sprite1: String,
    sprite2: String,
    format: String,
  }]
});

deckSchema.index({
  'decks.format': 1,
  label: 1
});

const Event = eventConnection.model('Event', eventSchema);
const Player = playersConnection.model('Player', playerSchema);
const Deck = decksConnection.model('Deck', deckSchema);

app.get('/events/:id', async (req, res) => {
  try {
    const event = await Event.findOne({ id: req.params.id });

    if (event) {
      res.set('Cache-Control', 'public, max-age=0, s-maxage=300');
      res.json(event);
    } else {
      res.set('Cache-Control', 'no-store');
      res.status(404).send('Event not found');
    }
  } catch (error) {
    res.set('Cache-Control', 'no-store');
    res.status(500).send(error.message);
  }
});

app.get('/event-ids', async (req, res) => {
  try {
    const events = await Event.find({}, 'id');
    const eventIds = events.map(event => event.id);
    res.json(eventIds);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch event IDs' });
  }
});

app.get('/api/cards/searchbyname/partial/:name', async (req, res) => {
  try {
    const rawQ = (req.params.name || '').trim();
    if (!rawQ) return res.json([]);

    const cards = cardConnection.collection('card-database');

    const normalizedRaw = rawQ
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();

    const upperRaw = normalizedRaw.toUpperCase();
    const isShortExactNameQuery =
      upperRaw === 'N' || upperRaw === 'AZ';

    const projection = {
      _id: 0,
      id: 1,
      name: 1,
      supertype: 1,
      subtypes: 1,
      evolvesFrom: 1,
      evolvesTo: 1,
      setAbbrev: 1,
      number: 1,
      images: 1,
      attacks: 1,
      abilities: 1,
      ability: 1,
      text: 1,
      rules: 1,
      flavorText: 1,
      types: 1,
      hp: 1,
      weaknesses: 1,
      resistances: 1,
      retreatCost: 1,
      convertedRetreatCost: 1,
      regulationMark: 1,
      set: 1,
      rarity: 1,
      tcgplayer: 1,
      ancientTrait: 1,
      ancienttrait: 1,
      artist: 1,
      heldItem: 1,
      helditem: 1
    };

    const normalizeForCompare = (value = '') =>
      String(value)
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();

    const DIA = {
      a: '[aàáâãäåāăą]',
      c: '[cçćč]',
      e: '[eèéêëēĕėęě]',
      i: '[iìíîïĩīĭįı]',
      n: '[nñńň]',
      o: '[oòóôõöōŏőøơ]',
      u: '[uùúûüũūŭůűųư]',
      y: '[yýÿŷ]',
      s: '[sśš]',
      z: '[zżźž]',
      l: '[lł]',
      d: '[dď]',
      r: '[rř]',
      t: '[tť]',
    };

    const charClass = (ch) => {
      const base = ch
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
      return DIA[base] || escapeRegex(ch.toLowerCase());
    };

    const buildLooseNameRegex = (q) => {
      const cleaned = String(q || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

      if (!cleaned) return null;

      return new RegExp(
        cleaned.split('').map(charClass).join(''),
        'i'
      );
    };

    let results = [];

    if (isShortExactNameQuery) {
      results = await cards.find(
        {
          name: {
            $regex: `^${escapeRegex(normalizedRaw)}$`,
            $options: 'i'
          }
        },
        { projection }
      ).limit(200).toArray();
    } else {
      const atlasResults = await cards.aggregate([
        {
          $search: {
            index: 'default',
            compound: {
              should: [
                {
                  autocomplete: {
                    query: rawQ,
                    path: 'name',
                    fuzzy: {
                      maxEdits: 1,
                      prefixLength: 1
                    }
                  }
                },
                {
                  text: {
                    query: rawQ,
                    path: 'name',
                    score: { boost: { value: 3 } }
                  }
                }
              ],
              minimumShouldMatch: 1
            }
          }
        },
        {
          $project: {
            ...projection,
            score: { $meta: 'searchScore' }
          }
        },
        { $limit: 200 }
      ]).toArray();

      const looseNameRegex = buildLooseNameRegex(normalizedRaw);

      const fallbackResults = looseNameRegex
        ? await cards.find(
          { name: looseNameRegex },
          { projection }
        ).limit(200).toArray()
        : [];

      const byKey = new Map();

      for (const card of atlasResults) {
        byKey.set(`${card.setAbbrev}|${card.number}`, card);
      }

      for (const card of fallbackResults) {
        const key = `${card.setAbbrev}|${card.number}`;
        if (!byKey.has(key)) {
          byKey.set(key, card);
        }
      }

      results = Array.from(byKey.values());
    }

    const qNorm = normalizeForCompare(normalizedRaw);

    results.sort((a, b) => {
      const aName = normalizeForCompare(a.name);
      const bName = normalizeForCompare(b.name);

      const aStarts = aName.startsWith(qNorm);
      const bStarts = bName.startsWith(qNorm);
      if (aStarts !== bStarts) return aStarts ? -1 : 1;

      const aIdx = aName.indexOf(qNorm);
      const bIdx = bName.indexOf(qNorm);
      if (aIdx !== bIdx) return aIdx - bIdx;

      const scoreDiff = (b.score || 0) - (a.score || 0);
      if (scoreDiff !== 0) return scoreDiff;

      const nameDiff = aName.localeCompare(bName);
      if (nameDiff !== 0) return nameDiff;

      return (parseInt(a.number, 10) || 0) - (parseInt(b.number, 10) || 0);
    });

    res.json(results.slice(0, 200));
  } catch (err) {
    console.error('Error searching cards with Atlas Search:', err);
    res.status(500).json({ error: 'Server error occurred' });
  }
});

app.get('/api/cards/searchbyname/:name', async (req, res) => {
  const cardName = req.params.name.trim();
  console.log(`Searching for card with name: ${cardName}`);
  try {
    const collection = cardConnection.collection('card-database');
    const cards = await collection.find({ name: cardName }).toArray();
    if (cards.length === 0) {
      return res.status(404).json({ message: `Card not found with name: ${cardName}` });
    }

    console.log(`Found ${cards.length} cards for name: ${cardName}`);
    res.json(cards);
  } catch (error) {
    console.error('Error occurred while searching for card:', error);
    res.status(500).json({ message: 'card name', cardName });
  }
});

app.get('/api/cards/searchbytext/partial/:q', async (req, res) => {
  try {
    const qRaw = (req.params.q || '').trim();
    if (!qRaw) return res.json([]);

    const norm = qRaw
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

    const tokens = norm.match(/[a-z0-9]+/g) || [];

    if (tokens.length === 0) return res.json([]);

    const DIA = {
      a: '[aàáâãäåāăą]',
      c: '[cçćč]',
      e: '[eèéêëēĕėęě]',
      i: '[iìíîïĩīĭįı]',
      n: '[nñńň]',
      o: '[oòóôõöōŏőøơ]',
      u: '[uùúûüũūŭůűųư]',
      y: '[yýÿŷ]',
      s: '[sśš]',
      z: '[zżźž]',
      l: '[lł]',
      d: '[dď]',
      r: '[rř]',
      t: '[tť]',
    };

    const charClass = (ch) => {
      const base = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      return DIA[base] || escapeRegex(ch.toLowerCase());
    };

    const toPattern = (q) => {
      const tokens = (q || '')
        .toLowerCase()
        .match(/[a-z0-9]+/g) || [];
      if (tokens.length === 0) return null;

      const tokenPatterns = tokens.map(tok =>
        tok.split('').map(charClass).join('')
      );
      return new RegExp(tokenPatterns.join('[\\s\\S]*?'), 'i');
    };

    const rx = toPattern(qRaw);
    if (!rx) return res.json([]);

    const cards = cardConnection.collection('card-database');

    const cursor = cards.find(
      {
        $or: [
          { name: rx },
          { text: rx },
          { rules: rx },
          { 'attacks.name': rx },
          { 'attacks.text': rx },
          { 'abilities.name': rx },
          { 'abilities.text': rx },
          { 'abilities.type': rx },
          { 'ability.name': rx },
          { 'ability.text': rx },
          { 'ability.type': rx }
        ]
      },
      {
        projection: {
          _id: 0,
          id: 1, name: 1,
          supertype: 1,
          subtypes: 1,
          evolvesFrom: 1,
          evolvesTo: 1,
          setAbbrev: 1,
          number: 1,
          images: 1,
          attacks: 1,
          abilities: 1,
          ability: 1,
          text: 1,
          rules: 1,
          flavorText: 1,
          types: 1,
          hp: 1,
          weaknesses: 1,
          resistances: 1,
          retreatCost: 1,
          convertedRetreatCost: 1,
          set: 1,
          rarity: 1,
          regulationMark: 1,
          tcgplayer: 1
        }
      }
    )
      .limit(200);

    const results = await cursor.toArray();
    res.json(results);
  } catch (e) {
    console.error('searchbytext/partial error:', e);
    res.status(500).json({ error: 'text search failed' });
  }
});

app.post('/api/cards/filter-search', async (req, res) => {
  try {
    const { filters = {} } = req.body || {};
    const {
      supertypes = {},
      sets = {},
      eras = {},
      mechanics = {},
      pokeTypes = {},
      has = {},
      retreat = {},
      attackCost = {},
      artist = '',
      rarity = {},
    } = filters;

    const cards = cardConnection.collection('card-database');

    const and = [];

    const setAllowList = [];
    const setsChecked = Object.values(sets || {}).some(Boolean);

    if (setsChecked) {
      for (const [code, on] of Object.entries(sets || {})) {
        if (on) setAllowList.push(code);
      }
    } else {
      const ERA_TO_SET_CODES = {
        SV1: [
          "DLR",
          "30C",
          "PBL",
          "CRI",
          "POR",
          "ASC",
          "PFL",
          "MEG",
          "MEE",
          "MEP",
          "BLK",
          "WHT",
          "DRI",
          "JTG",
          "PRE",
          "SSP",
          "SCR",
          "SFA",
          "TWM",
          "TEF",
          "PAF",
          "PAR",
          "MEW",
          "OBF",
          "PAL",
          "SVE",
          "SVI",
          "PR-SV"
        ],
        SSH1: [
          "CRZ",
          "SIT",
          "LOR",
          "PGO",
          "ASR",
          "BRS",
          "FST",
          "CEL",
          "EVS",
          "CRE",
          "BST",
          "SHF",
          "VIV",
          "CPA",
          "DAA",
          "RCL",
          "SSH",
          "PR-SW"
        ],
        SM1: [
          "CEC",
          "HIF",
          "UNM",
          "UNB",
          "DET",
          "TEU",
          "LOT",
          "DRM",
          "CES",
          "FLI",
          "UPR",
          "CIN",
          "SLG",
          "BUS",
          "GRI",
          "SUM",
          "PR-SM"
        ],
        XY1: [
          "EVO",
          "STS",
          "FCO",
          "GEN",
          "BKP",
          "BKT",
          "AOR",
          "ROS",
          "DCR",
          "PRC",
          "PHF",
          "FFI",
          "FLF",
          "XY",
          "KSS",
          "PR-XY"
        ],
        BW1: [
          "LTR",
          "PLB",
          "PLF",
          "PLS",
          "BCR",
          "DRX",
          "DEX",
          "NXD",
          "NVI",
          "EPO",
          "BLW",
          "DRV",
          "PR-BLW"
        ],
        HGSS1: [
          "CL",
          "TM",
          "UD",
          "UL",
          "HS",
          "RM",
          "PR-HS"
        ],
        DP1: [
          "AR",
          "SV",
          "RR",
          "P9",
          "PL",
          "SF",
          "P8",
          "LA",
          "MD",
          "P7",
          "GE",
          "SW",
          "P6",
          "MT",
          "DP",
          "P5",
          "PR-DP"
        ],
        RS1: [
          "PK",
          "DF",
          "CG",
          "P4",
          "HP",
          "P3",
          "TK2",
          "LM",
          "DS",
          "P2",
          "UF",
          "EM",
          "DX",
          "TRR",
          "P1",
          "RG",
          "HL",
          "TK1",
          "MA",
          "DR",
          "SS",
          "RS",
          "PR-EX"
        ],
        WOTC: [
          "SK",
          "AQ",
          "EX",
          "N4",
          "N3",
          "SI",
          "N2",
          "N1",
          "G2",
          "G1",
          "LC",
          "TR",
          "B2",
          "FO",
          "JU",
          "BS",
          "PR-BS"
        ]
      };

      const selectedEras = Object.entries(eras || {})
        .filter(([, on]) => !!on)
        .map(([k]) => k);

      if (selectedEras.length) {
        for (const eraKey of selectedEras) {
          const codes = ERA_TO_SET_CODES[eraKey];
          if (Array.isArray(codes)) setAllowList.push(...codes);
        }
      }
    }

    if (setAllowList.length) {
      and.push({ setAbbrev: { $in: setAllowList } });
    }

    const superOnAll = Object.entries(supertypes || {})
      .filter(([, on]) => !!on)
      .map(([k]) => k);

    const TRUE_SUPERTYPES = new Set(['Pokémon', 'Trainer', 'Energy', 'Pokemon']);
    const validSuper = superOnAll
      .map(s => (String(s).toLowerCase().startsWith('pok') ? 'Pokémon' : s))
      .filter(s => TRUE_SUPERTYPES.has(s));

    if (validSuper.length) {
      and.push({ supertype: { $in: validSuper } });
    }

    const detailKeys = new Set(
      Object.entries(supertypes || {})
        .filter(([, on]) => !!on)
        .map(([k]) => String(k))
    );

    const trainerSubtypeOr = [];
    if (detailKeys.has('Item')) {
      trainerSubtypeOr.push({ subtypes: { $elemMatch: { $regex: /^item$/i } } });
    }
    if (detailKeys.has('Supporter')) {
      trainerSubtypeOr.push({ subtypes: { $elemMatch: { $regex: /^supporter$/i } } });
    }
    if (detailKeys.has('Stadium')) {
      trainerSubtypeOr.push({ subtypes: { $elemMatch: { $regex: /^stadium$/i } } });
    }
    if (detailKeys.has('Tool')) {
      trainerSubtypeOr.push({ subtypes: { $elemMatch: { $regex: /^pokémon tool$/i } } });
    }
    if (trainerSubtypeOr.length) {
      and.push({ supertype: 'Trainer' });
      and.push({ $or: trainerSubtypeOr });
    }

    const energySubtypeOr = [];
    if (detailKeys.has('Basic')) {
      energySubtypeOr.push({ subtypes: { $elemMatch: { $regex: /^basic$/i } } });
    }
    if (detailKeys.has('Special')) {
      energySubtypeOr.push({ subtypes: { $elemMatch: { $regex: /^special$/i } } });
    }
    if (energySubtypeOr.length) {
      and.push({ supertype: 'Energy' });
      and.push({ $or: energySubtypeOr });
    }
    const hp = (filters.hp || {});
    if (hp && typeof hp === 'object') {
      const op = String(hp.op || 'eq').toLowerCase();
      const val = Number(hp.value);
      if (Number.isFinite(val)) {
        if (op === 'eq') {
          and.push({ hp: String(val) });
        } else {
          const map = { gt: '$gt', lt: '$lt', ge: '$gte', le: '$lte' };
          const mongoOp = map[op];
          if (mongoOp) {
            and.push({ $expr: { [mongoOp]: [{ $toInt: '$hp' }, val] } });
          }
        }
      }
    }
    const hpVal = Number(hp.value);
    if (Number.isFinite(hpVal)) {
      and.push({ supertype: { $regex: /^(Pokémon|Pokemon)$/i } });

      const hpExpr = { $toInt: { $ifNull: ['$hp', '0'] } };
      switch ((hp.op || 'eq')) {
        case 'gt': and.push({ $expr: { $gt: [hpExpr, hpVal] } }); break;
        case 'lt': and.push({ $expr: { $lt: [hpExpr, hpVal] } }); break;
        case 'ge': and.push({ $expr: { $gte: [hpExpr, hpVal] } }); break;
        case 'le': and.push({ $expr: { $lte: [hpExpr, hpVal] } }); break;
        case 'eq':
        default: and.push({ $expr: { $eq: [hpExpr, hpVal] } }); break;
      }
    }

    const mechOn = Object.entries(mechanics || {}).filter(([, on]) => !!on).map(([k]) => k);
    if (mechOn.length) {
      const mechOr = [];
      for (const m of mechOn) {
        switch (m) {
          case 'ex':
            mechOr.push({ subtypes: /^ex$/ });
            break;
          case 'EX':
            mechOr.push({ subtypes: /^EX$/ });
            break;
          case 'v':
            mechOr.push({ subtypes: /v($|[^a-z])/i });
            mechOr.push({ subtypes: /vmax/i });
            mechOr.push({ subtypes: /vstar/i });
            mechOr.push({ subtypes: /v[-\s]?union/i });
            break;
          case 'gx':
            mechOr.push({ subtypes: /gx/i });
            break;
          case 'ace spec':
            mechOr.push({ subtypes: /ace spec/i }, { rules: /ace spec/i });
            break;
          case 'prism':
            mechOr.push({ subtypes: /prism star/i }, { name: /[♢◆]/ }, { rules: /prism star/i });
            break;
          case 'star':
            mechOr.push({ subtypes: /star/i }, { name: /★/ }, { rules: /gold star/i });
            break;
          case 'fusion strike':
            mechOr.push({ subtypes: /fusion strike/i }, { rules: /fusion strike/i });
            break;
          case 'rapid strike':
            mechOr.push({ subtypes: /rapid strike/i }, { rules: /rapid strike/i });
            break;
          case 'single strike':
            mechOr.push({ subtypes: /single strike/i }, { rules: /single strike/i });
            break;
          case 'mega':
            mechOr.push({ subtypes: /mega/i }, { name: /^m\s/i });
            break;
          case 'plasma':
            mechOr.push({ subtypes: /team plasma/i });
            break;
          case 'ultra beast':
            mechOr.push({ subtypes: /ultra beast/i });
            break;
          case 'sp':
            mechOr.push({ subtypes: /sp/i });
            break;
          case 'radiant':
            mechOr.push({ subtypes: /radiant/i });
            break;
          case 'shining':
            mechOr.push({ name: /shining/i });
            break;
          case 'ancient trait':
            mechOr.push(
              { ancientTrait: { $exists: true } },
              { ancienttrait: { $exists: true } }
            );
            break;
          case 'legend':
            mechOr.push({ subtypes: /legend/i }, { name: /\blegend\b/i });
            break;
          case 'delta species':
            mechOr.push({ subtypes: /delta species/i }, { name: /δ/ }, { rules: /delta species/i });
            break;
          default:
            break;
        }
      }
      if (mechOr.length) and.push({ $or: mechOr });
    }

    const hasActive = Object.entries(has || {}).filter(([, on]) => !!on).map(([k]) => k);

    if (hasActive.length) {
      const hasOr = [];

      const pokemonRegex = { $regex: /^(Pokémon|Pokemon)$/i };

      if (hasActive.includes('Ability')) {
        hasOr.push({
          $and: [
            { supertype: pokemonRegex },
            {
              $or: [
                { 'abilities.type': /ability/i },
                { 'ability.type': /ability/i }
              ]
            }
          ]
        });
      }

      if (hasActive.includes('Poké-Power')) {
        hasOr.push({
          $and: [
            { supertype: pokemonRegex },
            {
              $or: [
                { 'abilities.type': /pok[eé]mon[\s-]*power/i },
                { 'ability.type': /pok[eé]mon[\s-]*power/i },
                { 'abilities.type': /pok[eé]-?power/i },
                { 'ability.type': /pok[eé]-?power/i }
              ]
            }
          ]
        });
      }

      if (hasActive.includes('Poké-Body')) {
        hasOr.push({
          $and: [
            { supertype: pokemonRegex },
            {
              $or: [
                { 'abilities.type': /pok[eé]-?body/i },
                { 'ability.type': /pok[eé]-?body/i }
              ]
            }
          ]
        });
      }

      if (hasActive.includes('Ancient Trait')) {
        hasOr.push({
          $and: [
            { supertype: pokemonRegex },
            {
              $or: [
                { ancientTrait: { $exists: true, $ne: null } },
                { ancienttrait: { $exists: true, $ne: null } },
                { rules: { $elemMatch: { $regex: /ancient\s+trait/i } } },
                { rules: { $regex: /ancient\s+trait/i } }
              ]
            }
          ]
        });
      }

      if (hasActive.includes('Rule Box')) {
        hasOr.push({
          $and: [
            { supertype: { $regex: /^(Pokémon|Pokemon)$/i } },
            {
              $or: [
                { rules: { $elemMatch: { $regex: /\brule\s*:/i } } },
                { rules: { $regex: /\brule\s*:/i } }
              ]
            }
          ]
        });
      }

      if (hasActive.includes('Held Item')) {
        hasOr.push({
          $and: [
            { supertype: pokemonRegex },
            {
              $or: [
                { heldItem: true },
                { heldItem: 'true' },
                { helditem: true },
                { helditem: 'true' }
              ]
            }
          ]
        });
      }

      if (hasOr.length) {
        and.push({ $or: hasOr });
      }
    }

    if (retreat && retreat.value !== '' && retreat.value !== null) {
      const v = Number(retreat.value);
      const op = (retreat.op || 'eq').toLowerCase();
      const cmp = {};
      if (Number.isFinite(v)) {
        if (op === 'gt') cmp.$gt = v;
        else if (op === 'ge') cmp.$gte = v;
        else if (op === 'lt') cmp.$lt = v;
        else if (op === 'le') cmp.$lte = v;
        else cmp.$eq = v;
        and.push({ supertype: { $regex: /^(Pokémon|Pokemon)$/i } });
        and.push({ convertedRetreatCost: Object.keys(cmp)[0] === '$eq' ? v : cmp });
      }
    }

    // --- Attack Cost (Pokémon only) ---
    if (attackCost && ((attackCost.value !== '' && attackCost.value !== null) ||
      (attackCost.energies && Object.values(attackCost.energies).some(Boolean)))) {

      const ABBR_TO_TYPE = { G: 'Grass', R: 'Fire', W: 'Water', L: 'Lightning', P: 'Psychic', F: 'Fighting', D: 'Darkness', M: 'Metal', Y: 'Fairy', C: 'Colorless' };
      const selectedTypes = Object.entries(attackCost.energies || {})
        .filter(([, on]) => !!on)
        .map(([abbr]) => ABBR_TO_TYPE[abbr.toUpperCase()])
        .filter(Boolean);

      const elem = {};

      // numeric side (convertedEnergyCost)
      if (attackCost.value !== '' && attackCost.value !== null) {
        const v = Number(attackCost.value);
        if (Number.isFinite(v)) {
          const op = (attackCost.op || 'eq').toLowerCase();
          if (op === 'gt') elem.convertedEnergyCost = { $gt: v };
          else if (op === 'ge') elem.convertedEnergyCost = { $gte: v };
          else if (op === 'lt') elem.convertedEnergyCost = { $lt: v };
          else if (op === 'le') elem.convertedEnergyCost = { $lte: v };
          else elem.convertedEnergyCost = v;
        }
      }

      // energy type subset: require one attack whose cost includes ALL selected types
      if (selectedTypes.length) {
        elem.cost = { $all: selectedTypes.map(t => new RegExp(`^${t}$`, 'i')) };
      }

      if (Object.keys(elem).length) {
        and.push({ supertype: { $regex: /^(Pokémon|Pokemon)$/i } });
        and.push({ attacks: { $elemMatch: elem } });
      }
    }

    const pokeOn = Object.entries(pokeTypes).filter(([, on]) => !!on).map(([k]) => k);
    if (pokeOn.length) {
      and.push({ types: { $elemMatch: { $in: pokeOn.map(s => new RegExp(`^${s}$`, 'i')) } } });
      and.push({ supertype: 'Pokémon' });
    }

    const artistQ = String(artist || '').trim();
    if (artistQ) {
      and.push({ artist: { $regex: new RegExp(escapeRegex(artistQ), 'i') } });
    }

    const rarityOn = Object.entries(rarity || {}).filter(([, on]) => !!on).map(([k]) => k);
    if (rarityOn.length) {
      const rarityOr = [];
      for (const key of rarityOn) {
        switch (key.toLowerCase()) {
          case 'common': rarityOr.push({ rarity: /^Common$/i }); break;
          case 'uncommon': rarityOr.push({ rarity: /^Uncommon$/i }); break;
          case 'rare': rarityOr.push({ rarity: /^Rare$/i }); break;
          case 'double rare': rarityOr.push({ rarity: /^Double Rare$/i }); break;
          case 'ultra rare': rarityOr.push({ rarity: /^Ultra Rare$/i }, { rarity: /^Rare Ultra$/i }); break;

          // secret variants:
          case 'secret rare':
            rarityOr.push(
              { rarity: /^Rare Secret$/i },
              { rarity: /^Rare Rainbow$/i },
              { rarity: /^Hyper Rare$/i },
              { rarity: /Secret Rare/i },
            );
            break;

          case 'illustration rare': rarityOr.push({ rarity: /^Illustration Rare$/i }); break;
          case 'rainbow rare': rarityOr.push({ rarity: /^Rare Rainbow$/i }); break;
          case 'rare secret': rarityOr.push({ rarity: /^Rare Secret$/i }); break;
          case 'holo rare v': rarityOr.push({ rarity: /^Holo Rare V$/i }, { rarity: /^Rare Holo V$/i }); break;
          case 'special illustration rare': rarityOr.push({ rarity: /^Special Illustration Rare$/i }); break;
          case 'rare holo gx': rarityOr.push({ rarity: /^Rare Holo GX$/i }); break;
          case 'rare holo ex': rarityOr.push({ rarity: /^Rare Holo ex$/i }); break;
          case 'holo rare vmax': rarityOr.push({ rarity: /^Holo Rare VMAX$/i }, { rarity: /^Rare Holo VMAX$/i }); break;
          case 'hyper rare': rarityOr.push({ rarity: /^Hyper Rare$/i }); break;
          case 'rare holo lv.x':
          case 'rare holo lvx':
            rarityOr.push({ rarity: /^Rare Holo LV\.?X$/i }); break;
          case 'holo rare vstar': rarityOr.push({ rarity: /^Holo Rare VSTAR$/i }, { rarity: /^Rare Holo VSTAR$/i }); break;
          case 'radiant rare': rarityOr.push({ rarity: /^Radiant Rare$/i }); break;
          case 'amazing rare': rarityOr.push({ rarity: /^Amazing Rare$/i }); break;
          case 'black white rare': rarityOr.push({ rarity: /^Black White Rare$/i }); break;
          case 'trainer gallery': {
            const tgRx = /trainer[^a-z0-9]*gallery/i;
            rarityOr.push(
              { rarity: tgRx },
              { 'set.name': tgRx },
              { number: /^TG\d+/i }
            );
            break;
          }

          default:
            rarityOr.push({ rarity: new RegExp(`^${escapeRegex(key)}$`, 'i') });
        }
      }
      if (rarityOr.length) and.push({ $or: rarityOr });
    }

    const mongoQuery = and.length ? { $and: and } : {};

    const projection = {
      _id: 0,
      id: 1, name: 1, supertype: 1, subtypes: 1, evolvesFrom: 1, evolvesTo: 1, setAbbrev: 1, number: 1, images: 1,
      attacks: 1, abilities: 1, ability: 1, text: 1, rules: 1, flavorText: 1,
      types: 1, hp: 1, weaknesses: 1, resistances: 1, retreatCost: 1, convertedRetreatCost: 1,
      set: 1, rarity: 1, tcgplayer: 1, ancientTrait: 1, ancienttrait: 1, artist: 1, regulationMark: 1,
      heldItem: 1, helditem: 1, 'held item': 1, 'held-item': 1
    };

    const found = await cards.find(mongoQuery, { projection }).toArray();
    found.sort((a, b) => (parseInt(a.number, 10) || 0) - (parseInt(b.number, 10) || 0));

    res.json(found);
  } catch (err) {
    console.error('filter-search error:', err);
    res.status(500).json({ error: 'filter search failed' });
  }
});

app.get('/api/cards/searchbyflavor/partial/:q', async (req, res) => {
  try {
    const qRaw = (req.params.q || '').trim();
    const setFilter = String(req.query.set || '').trim().toUpperCase();

    if (!qRaw) return res.json([]);

    const norm = qRaw
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

    const tokens = norm.match(/[a-z0-9]+/g) || [];
    if (tokens.length === 0) return res.json([]);

    const DIA = {
      a: '[aàáâãäåāăą]',
      c: '[cçćč]',
      e: '[eèéêëēĕėęě]',
      i: '[iìíîïĩīĭįı]',
      n: '[nñńň]',
      o: '[oòóôõöōŏőøơ]',
      u: '[uùúûüũūŭůűųư]',
      y: '[yýÿŷ]',
      s: '[sśš]',
      z: '[zżźž]',
      l: '[lł]',
      d: '[dď]',
      r: '[rř]',
      t: '[tť]',
    };

    const charClass = (ch) => {
      const base = ch.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      return DIA[base] || escapeRegex(ch.toLowerCase());
    };

    const toPattern = (q) => {
      const tokens = (q || '').toLowerCase().match(/[a-z0-9]+/g) || [];
      if (tokens.length === 0) return null;
      const tokenPatterns = tokens.map(tok => tok.split('').map(charClass).join(''));
      return new RegExp(tokenPatterns.join('[\\s\\S]*?'), 'i');
    };

    const rx = toPattern(qRaw);
    if (!rx) return res.json([]);

    const findQuery = { flavorText: rx };
    if (setFilter) findQuery.setAbbrev = setFilter;

    const cards = cardConnection.collection('card-database');

    const results = await cards.find(findQuery, {
      projection: {
        _id: 0,
        id: 1, name: 1, supertype: 1, subtypes: 1, setAbbrev: 1, number: 1, images: 1,
        attacks: 1, abilities: 1, ability: 1, text: 1, rules: 1, flavorText: 1,
        types: 1, hp: 1, weaknesses: 1, resistances: 1, retreatCost: 1,
        convertedRetreatCost: 1, set: 1, rarity: 1, regulationMark: 1,
        tcgplayer: 1, evolvesFrom: 1, evolvesTo: 1
      }
    }).limit(200).toArray();

    res.json(results);
  } catch (err) {
    console.error('searchbyflavor/partial error:', err);
    res.status(500).json({ error: 'flavor search failed' });
  }
});

app.get('/api/sets/logos', async (req, res) => {
  try {
    const cards = cardConnection.collection('card-database');
    const cursor = cards.aggregate([
      { $match: { 'set.images.logo': { $exists: true, $ne: null } } },
      {
        $group: {
          _id: '$setAbbrev',
          logo: { $first: '$set.images.logo' },
          name: { $first: '$set.name' },
          series: { $first: '$set.series' },
        }
      },
      {
        $project: {
          _id: 0,
          abbrev: '$_id',
          name: 1,
          series: 1,
          logo: 1
        }
      }
    ], { allowDiskUse: true });

    const list = await cursor.toArray();
    res.json(list);
  } catch (e) {
    console.error('Error /api/sets/logos:', e);
    res.status(500).json([]);
  }
});

app.get('/api/cards/:set/:number', async (req, res) => {
  const { set, number } = req.params;

  try {
    const collection = cardConnection.collection(set);
    if (!collection) {
      console.error(`Collection ${set} not found`);
      return res.status(404).json({ message: `Collection ${set} not found` });
    }

    const card = await collection.findOne({ number: String(number) });
    if (card) {
      res.status(200).json(card);
    } else {
      console.error(`Card not found in set: ${set}, number: ${number}`);
      res.status(404).json({ message: `Card not found in set: ${set}, number: ${number}` });
    }
  } catch (error) {
    console.error('Error fetching card:', error);
    res.status(500).send('Error fetching card');
  }
});

app.get('/api/cards/:collectionName', async (req, res) => {
  const collectionName = req.params.collectionName;

  try {
    const collection = cardConnection.collection(collectionName);
    const cards = await collection.find({}).toArray();

    res.status(200).json(cards);
  } catch (error) {
    console.error('Error fetching cards:', error);
    res.status(500).send('Error fetching cards');
  }
});

app.get('/api/cards', async (req, res) => {
  const format = req.query.format;

  if (typeof format !== 'string' || !format.trim()) {
    return res.status(400).json({
      message: 'Format is required'
    });
  }

  const setsToQuery = [
    ...new Set(
      format.split(',')
        .map(set => set.trim())
        .filter(Boolean)
    )
  ];

  if (!setsToQuery.length) {
    return res.status(400).json({
      message: 'Invalid format'
    });
  }

  if (pendingCardRequests >= MAX_CARD_REQUESTS) {
    res.set('Cache-Control', 'no-store');
    res.set('Retry-After', '5');

    return res.status(503).json({
      message: 'Card server is temporarily busy'
    });
  }

  const requestKey = setsToQuery.join(',');

  pendingCardRequests++;

  let released = false;

  const releaseRequest = () => {
    if (!released) {
      released = true;
      pendingCardRequests--;
    }
  };

  res.once('finish', releaseRequest);
  res.once('close', releaseRequest);

  try {
    let request = inFlightCardRequests.get(requestKey);

    if (!request) {
      request = queueCardLoad(async () => {
        const cardPromises = setsToQuery.map(async set => {
          const collection = cardConnection.collection(set);
          return await collection.find({}).toArray();
        });

        const allCards = await Promise.all(cardPromises);

        return JSON.stringify(allCards.flat());
      }).finally(() => {
        inFlightCardRequests.delete(requestKey);
      });

      inFlightCardRequests.set(requestKey, request);
    }

    const cardsJson = await request;

    if (!res.destroyed) {
      res.type('application/json').send(cardsJson);
    }

  } catch (err) {
    if (res.destroyed) return;

    res.set('Cache-Control', 'no-store');

    if (err.status === 503) {
      res.set('Retry-After', '5');

      return res.status(503).json({
        message: 'Card server is temporarily busy'
      });
    }

    console.error('Error fetching format cards:', err);

    res.status(500).json({
      message: 'Failed to fetch cards'
    });
  }
});

app.get('/api/players', async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page || '1', 10), 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit || '200', 10), 1), 500);
    const skip = (page - 1) * limit;

    const sortType = (req.query.sortType || 'results').toLowerCase();  // 'results' | 'name'
    const sortOrder = (req.query.sortOrder || 'desc').toLowerCase();  // 'asc' | 'desc'
    const q = String(req.query.q || '').trim();
    const country = String(req.query.country || '').trim(); // flag code

    const match = {};
    if (country) match.flag = country;

    if (q) {
      // simple, safe substring match
      match.name = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    }

    // default sort
    const dir = sortOrder === 'asc' ? 1 : -1;
    const sort =
      sortType === 'name'
        ? { name: dir, _id: 1 }
        : { resultsCount: dir, name: 1, _id: 1 };

    const [items, total] = await Promise.all([
      Player.aggregate([
        { $match: match },
        {
          $project: {
            _id: 1,
            id: 1,
            name: 1,
            flag: 1,
            resultsCount: { $size: { $ifNull: ['$results', []] } }
          }
        },
        { $sort: sort },
        { $skip: skip },
        { $limit: limit }
      ], { allowDiskUse: true }),

      Player.countDocuments(match)
    ]);

    res.json({
      items,
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit))
    });
  } catch (err) {
    console.error('Error /api/players:', err);
    res.status(500).json({ message: err.message });
  }
});

app.get('/api/players/:id', async (req, res) => {
  try {
    const playerId = decodeURIComponent(req.params.id);
    console.log('Received player ID:', playerId);
    const player = await Player.findOne({ id: playerId });
    if (player) {
      res.json(player);
    } else {
      res.status(404).json({ message: 'Player not found' });
    }
  } catch (error) {
    console.error('Error fetching player:', error);
    res.status(500).json({ message: error.message });
  }
});

app.get('/api/decks', async (req, res) => {
  return res.status(400).json({
    error: 'Use /api/decks/summary?format=FORMAT instead.'
  });
});

app.get('/api/decks/summary', async (req, res) => {
  try {
    const { format, search = '' } = req.query;

    if (!format) {
      return res.status(400).json({ error: 'format is required' });
    }

    const searchRegex = search.trim()
      ? new RegExp(escapeRegex(search.trim()), 'i')
      : null;

    const decks = await Deck.aggregate([
      {
        $match: {
          label: { $ne: '-' },
          ...(searchRegex ? { label: searchRegex } : {}),
          $or: [
            { 'decks.format': format },
            { 'decks.eventFormat': format }
          ]
        }
      },
      {
        $project: {
          label: 1,
          decks: {
            $filter: {
              input: '$decks',
              as: 'd',
              cond: {
                $or: [
                  { $eq: ['$$d.format', format] },
                  { $eq: ['$$d.eventFormat', format] }
                ]
              }
            }
          }
        }
      },
      {
        $project: {
          label: 1,
          deckCount: { $size: '$decks' },
          sprite1: { $arrayElemAt: ['$decks.sprite1', 0] },
          sprite2: { $arrayElemAt: ['$decks.sprite2', 0] },
          eventDate: { $arrayElemAt: ['$decks.eventDate', 0] },
          format: format
        }
      },
      { $sort: { deckCount: -1, label: 1 } },
      { $limit: 150 }
    ]);

    res.json(decks);
  } catch (err) {
    console.error('/api/decks/summary error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/decks/:label', async (req, res) => {
  try {
    const label = req.params.label.replace(/-/g, ' ').toLowerCase();
    const decks = await Deck.find({ label: new RegExp(`^${label}$`, 'i') });
    if (!decks || decks.length === 0) {
      return res.status(404).json({ message: 'No decks found for the given label' });
    }
    res.json(decks);
  } catch (error) {
    console.error('Error fetching decks:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.get('/api/cardDecklists', async (req, res) => {
  try {
    let { set, number } = req.query;
    if (!set || !number) {
      return res.status(400).json({ error: 'Missing set or number parameter' });
    }

    set = set.toUpperCase();
    number = String(number);

    const collection = decklistsDb.collection('cardDecklists');
    const idKey = `${set}-${number}`;
    console.log(`[cardDecklists] lookup by _id: ${idKey}`);

    let doc = await collection.findOne({ _id: idKey });

    if (!doc) {
      console.log(`[cardDecklists] _id miss, trying {set,number}`);
      doc = await collection.findOne({ set, number });
    }

    const occ = (doc && doc.occurrences) || [];
    console.log(`[cardDecklists] found ${occ.length} occurrences for ${set}-${number}`);
    return res.json({ occurrences: occ });
  } catch (err) {
    console.error('Error in /api/cardDecklists:', err);
    return res.status(500).json({ error: 'Server error fetching card decklists' });
  }
});

app.post('/api/user/deck-assets', requireAuth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const result = await uploadBufferToCloudinary(req.file.buffer, {
      public_id: `user_${req.userId}_${Date.now()}`,
      overwrite: false
    });

    res.json({
      success: true,
      asset: {
        publicId: result.public_id,
        assetId: result.asset_id,
        url: result.secure_url,
        width: result.width,
        height: result.height,
        originalFilename: req.file.originalname
      }
    });
  } catch (err) {
    console.error('Deck asset upload failed:', err);
    res.status(500).json({ error: 'Could not upload deck asset' });
  }
});

app.get('/api/export-image-proxy', async (req, res) => {
  try {
    const rawUrl = req.query.url;
    if (!rawUrl) {
      return res.status(400).send('Missing url');
    }

    const decodedUrl = decodeURIComponent(rawUrl);

    const parsed = new URL(decodedUrl);

    const allowedHostSuffixes = [
      'images.pokemontcg.io',
      'images.scrydex.com',
      'res.cloudinary.com',
      'pkmncards.com',
      'ibb.co',
      'i.ibb.co',
      'limitlesstcg.com',
      'nyc3.digitaloceanspaces.com',
      'nyc3.cdn.digitaloceanspaces.com',
      'storage.googleapis.com'
    ];

    const hostAllowed = allowedHostSuffixes.some(
      suffix =>
        parsed.hostname === suffix ||
        parsed.hostname.endsWith(`.${suffix}`)
    );

    if (!hostAllowed) {
      return res.status(403).send(`Host not allowed: ${parsed.hostname}`);
    }

    const response = await fetch(decodedUrl);
    if (!response.ok) {
      return res.status(502).send('Failed to fetch remote image');
    }

    const contentType = response.headers.get('content-type') || 'image/png';
    const arrayBuffer = await response.arrayBuffer();

    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(Buffer.from(arrayBuffer));
  } catch (err) {
    console.error('export-image-proxy failed:', err);
    res.status(500).send('Proxy failed');
  }
});

app.post('/api/user/decks/check-saved', requireAuth, async (req, res) => {
  const { signature: targetSig } = req.body;

  if (!targetSig) {
    return res.status(400).json({ error: 'Signature is required' });
  }

  const flatten = raw => Array.isArray(raw)
    ? raw
    : [...(raw?.pokemon || []), ...(raw?.trainer || []), ...(raw?.energy || [])];

  const norm = (s = '') =>
    String(s)
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[-–—·•'’._/]/g, '')
      .replace(/\s+/g, '');

  const mechSuffix = (name = '') => {
    const m = String(name || '').match(/\b(ex|gx|vmax|vstar|lv\.?x)\b/i);
    return m ? m[1].toLowerCase().replace(/\./g, '') : '';
  };

  const canonicalKey = (c) => {
    const supertype = (c.supertype || '').toLowerCase();
    const name = c.name || '';
    if (supertype === 'trainer' || supertype === 'energy') {
      return `${supertype}:${norm(name)}`;
    }
    return `pokemon:${norm(name)}:${mechSuffix(name)}`;
  };

  const signature = (cards = []) => {
    const parts = cards.map(c => `${canonicalKey(c)}#${Number(c.count || 0)}`);
    parts.sort();
    return parts.join('|');
  };

  try {
    const user = await User.findById(req.userId).select('decks');
    if (!user) return res.status(404).json({ error: 'User not found' });

    const match = user.decks.find(d => signature(flatten(d.decklist)) === targetSig);

    return res.json({
      isAlreadySaved: !!match,
      deckId: match ? String(match._id) : ''
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not check saved deck status' });
  }
});

app.get('/api/user/planned-events', requireAuth, async (req, res) => {
  try {
    const plans = await PlannedEvent
      .find({ userId: req.userId })
      .sort({ eventDate: 1, createdAt: 1 })
      .lean();

    res.json(plans);
  } catch (err) {
    console.error('Could not load planned events:', err);
    res.status(500).json({ error: 'Could not load planned events' });
  }
});

app.post('/api/user/planned-events', requireAuth, async (req, res) => {
  try {
    const {
      eventKey,
      eventName,
      eventDate,
      eventLogo,
      eventType = '',
      eventLocation = '',
      eventSite = '',
      attendanceStatus = 'interested'
    } = req.body;

    if (!eventKey || !eventName || !eventDate) {
      return res.status(400).json({
        error: 'eventKey, eventName, and eventDate are required'
      });
    }

    if (!['interested', 'going', 'judging', 'staffing', 'casting', 'cancelled', 'spectating'].includes(attendanceStatus)) {
      return res.status(400).json({
        error: 'Invalid attendance status'
      });
    }

    const parsedDate = new Date(eventDate);

    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        error: 'Invalid event date'
      });
    }

    const plan = await PlannedEvent.findOneAndUpdate(
      {
        userId: req.userId,
        eventKey: String(eventKey)
      },
      {
        $set: {
          eventName: String(eventName).trim(),
          eventDate: parsedDate,
          eventLogo: String(eventLogo || ''),
          eventType: String(eventType || ''),
          eventLocation: String(eventLocation || ''),
          eventSite: String(eventSite || ''),
          attendanceStatus,
          updatedAt: new Date()
        },
        $setOnInsert: {
          userId: req.userId,
          eventKey: String(eventKey),
          createdAt: new Date()
        }
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    );

    res.json({
      success: true,
      plan
    });
  } catch (err) {
    console.error('Could not add planned event:', err);

    if (err?.code === 11000) {
      return res.status(409).json({
        error: 'This event is already in your planner'
      });
    }

    res.status(500).json({
      error: 'Could not add planned event'
    });
  }
});

app.patch('/api/user/planned-events/:planId', requireAuth, async (req, res) => {
  try {
    const existing = await PlannedEvent.findOne({
      _id: req.params.planId,
      userId: req.userId
    });

    if (!existing) {
      return res.status(404).json({
        error: 'Planned event not found'
      });
    }

    const {
      attendanceStatus,
      checklist,
      notes
    } = req.body;

    if (
      attendanceStatus !== undefined &&
      !['interested', 'going', 'judging', 'staffing', 'casting', 'cancelled', 'spectating'].includes(attendanceStatus)
    ) {
      return res.status(400).json({
        error: 'Invalid attendance status'
      });
    }

    if (attendanceStatus !== undefined) {
      existing.attendanceStatus = attendanceStatus;
    }

    if (checklist !== undefined) {
      existing.checklist = sanitizeChecklist(checklist);
    }

    if (notes !== undefined) {
      existing.notes = String(notes || '').slice(0, 5000);
    }

    existing.updatedAt = new Date();

    await existing.save();

    res.json({
      success: true,
      plan: existing
    });
  } catch (err) {
    console.error('Could not update planned event:', err);
    res.status(500).json({
      error: 'Could not update planned event'
    });
  }
});

app.delete('/api/user/planned-events/:planId', requireAuth, async (req, res) => {
  try {
    const deleted = await PlannedEvent.findOneAndDelete({
      _id: req.params.planId,
      userId: req.userId
    });

    if (!deleted) {
      return res.status(404).json({
        error: 'Planned event not found'
      });
    }

    res.json({ success: true });
  } catch (err) {
    console.error('Could not remove planned event:', err);
    res.status(500).json({
      error: 'Could not remove planned event'
    });
  }
});

const isValidSavedDecklist = decklist => {
  return Array.isArray(decklist) && decklist.length > 0;
};

app.put(
  '/api/user/planned-events/:planId/deck',
  requireAuth,
  async (req, res) => {
    try {
      const plan = await PlannedEvent.findOne({
        _id: req.params.planId,
        userId: req.userId
      });

      if (!plan) {
        return res.status(404).json({
          error: 'Planned event not found'
        });
      }

      const {
        name,
        mascotCard,
        secondaryMascotCard,
        description = '',
        decklist
      } = req.body;

      if (
        !name?.trim() ||
        !mascotCard ||
        !isValidSavedDecklist(decklist)
      ) {
        return res.status(400).json({
          error: 'Deck name, mascot, and decklist are required'
        });
      }

      const primary = await getCardByKey(mascotCard);

      if (!primary) {
        return res.status(400).json({
          error: 'Could not find the selected mascot card'
        });
      }

      const cleanSecondary =
        secondaryMascotCard &&
          String(secondaryMascotCard).trim()
          ? String(secondaryMascotCard).trim()
          : null;

      const secondary = cleanSecondary
        ? await getCardByKey(cleanSecondary)
        : null;

      plan.eventDeck = {
        name: String(name).trim(),
        mascotCard: String(mascotCard),
        secondaryMascotCard: cleanSecondary,
        description: String(description || ''),
        decklist,
        sourceCollectionDeckId: null,
        updatedAt: new Date(),

        ...pickMascotFields(primary),
        ...pickMascotFields(secondary, 'secondary')
      };

      plan.updatedAt = new Date();

      await plan.save();

      res.json({
        success: true,
        plan,
        deck: plan.eventDeck
      });
    } catch (err) {
      console.error('Could not save planned-event deck:', err);

      res.status(500).json({
        error: 'Could not save planned-event deck'
      });
    }
  }
);

app.post(
  '/api/user/planned-events/:planId/deck/from-collection',
  requireAuth,
  async (req, res) => {
    try {
      const { deckId } = req.body;

      if (!deckId) {
        return res.status(400).json({
          error: 'deckId is required'
        });
      }

      const [plan, user] = await Promise.all([
        PlannedEvent.findOne({
          _id: req.params.planId,
          userId: req.userId
        }),

        User.findById(req.userId).select('decks')
      ]);

      if (!plan) {
        return res.status(404).json({
          error: 'Planned event not found'
        });
      }

      if (!user) {
        return res.status(404).json({
          error: 'User not found'
        });
      }

      const collectionDeck = user.decks.id(deckId);

      if (!collectionDeck) {
        return res.status(404).json({
          error: 'Collection deck not found'
        });
      }

      const source = collectionDeck.toObject
        ? collectionDeck.toObject()
        : collectionDeck;

      plan.eventDeck = {
        name: source.name || '',
        mascotCard: source.mascotCard || '',
        secondaryMascotCard:
          source.secondaryMascotCard || null,

        description: source.description || '',
        decklist: source.decklist,

        mascotImageUrl:
          source.mascotImageUrl || null,

        secondaryMascotImageUrl:
          source.secondaryMascotImageUrl || null,

        hasAncientTrait:
          Boolean(source.hasAncientTrait),

        isTagTeam:
          Boolean(source.isTagTeam),

        hasBreakTrait:
          Boolean(source.hasBreakTrait),

        isLegendCard:
          Boolean(source.isLegendCard),

        specificallyLugiaLegend:
          Boolean(source.specificallyLugiaLegend),

        specificallyZoroarkGX:
          Boolean(source.specificallyZoroarkGX),

        secondaryHasAncientTrait:
          Boolean(source.secondaryHasAncientTrait),

        secondaryIsTagTeam:
          Boolean(source.secondaryIsTagTeam),

        secondaryHasBreakTrait:
          Boolean(source.secondaryHasBreakTrait),

        secondaryIsLegendCard:
          Boolean(source.secondaryIsLegendCard),

        secondarySpecificallyLugiaLegend:
          Boolean(source.secondarySpecificallyLugiaLegend),

        secondarySpecificallyZoroarkGX:
          Boolean(source.secondarySpecificallyZoroarkGX),

        sourceCollectionDeckId: source._id,
        updatedAt: new Date()
      };

      plan.updatedAt = new Date();

      await plan.save();

      res.json({
        success: true,
        plan,
        deck: plan.eventDeck
      });
    } catch (err) {
      console.error(
        'Could not copy collection deck to event:',
        err
      );

      res.status(500).json({
        error: 'Could not copy deck to planned event'
      });
    }
  }
);

app.get(
  '/api/user/planned-events/:planId/deck',
  requireAuth,
  async (req, res) => {
    try {
      const plan = await PlannedEvent.findOne({
        _id: req.params.planId,
        userId: req.userId
      }).lean();

      if (!plan) {
        return res.status(404).json({
          error: 'Planned event not found'
        });
      }

      if (!isValidSavedDecklist(plan.eventDeck?.decklist)) {
        return res.status(404).json({
          error: 'This event does not have a saved deck'
        });
      }

      res.json({
        ...plan.eventDeck,
        _id: plan._id,
        plannedEventId: plan._id,
        eventName: plan.eventName
      });
    } catch (err) {
      console.error('Could not load planned-event deck:', err);

      res.status(500).json({
        error: 'Could not load planned-event deck'
      });
    }
  }
);
app.delete(
  '/api/user/planned-events/:planId/deck',
  requireAuth,
  async (req, res) => {
    try {
      const plan = await PlannedEvent.findOne({
        _id: req.params.planId,
        userId: req.userId
      });

      if (!plan) {
        return res.status(404).json({
          error: 'Planned event not found'
        });
      }

      plan.eventDeck = undefined;
      plan.updatedAt = new Date();

      await plan.save();

      res.json({
        success: true,
        plan
      });
    } catch (err) {
      console.error('Could not remove event deck:', err);

      res.status(500).json({
        error: 'Could not remove event deck'
      });
    }
  }
);

app.get('/api/formats/:format/promos', async (req, res) => {
  try {
    const cards = await getPromoCardsForFormat(req.params.format);
    res.json(cards);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not load format promos' });
  }
});

app.use(
  '/legends-rankings',
  express.static(
    path.join(
      __dirname,
      'client',
      'dist',
      'legends-rankings'
    ),
    {
      maxAge: '1h',
      etag: true,
      lastModified: true,
      fallthrough: false
    }
  )
);

app.use(express.static(path.join(__dirname, "./client/dist")));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/dist/index.html'));
});

app.listen(port, () => console.log(`Server running on port ${port}`));
