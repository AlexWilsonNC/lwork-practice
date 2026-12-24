import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import Modal from '../Tools/Interstitial';
import '../css/players.css';
import '../css/deckspage.css';
import tournamentFormats from '../tournament-formats.json';

const formatOrder = tournamentFormats.formatOrder;
const FORMAT_SEASONS = tournamentFormats.seasons;
const WORLDS_FORMATS = tournamentFormats.worlds;

const DeckListContainer = styled.div`
  background: ${({ theme }) => theme.body};
  color: ${({ theme }) => theme.text};

  --decks-body: ${({ theme }) => theme.body};
  --decks-text: ${({ theme }) => theme.text};

  --decks-panel: ${({ theme }) =>
    theme.themeName === 'dark' ? '#303741' : '#e5edf5'};

  --decks-row: ${({ theme }) =>
    theme.themeName === 'dark' ? '#303741' : '#e1eaf3'};

  --decks-border: ${({ theme }) =>
    theme.themeName === 'dark' ? '#414b58' : '#d3dce5'};

  --decks-input: ${({ theme }) =>
    theme.themeName === 'dark' ? '#343b45' : '#ffffff'};

  --decks-muted: ${({ theme }) =>
    theme.themeName === 'dark' ? '#b6c4d3' : '#586777'};

  --decks-accent: ${({ theme }) =>
    theme.themeName === 'dark' ? '#79c5ff' : '#1679c5'};

  --decks-hover: ${({ theme }) =>
    theme.themeName === 'dark' ? '#394e63' : '#c9e4fa'};

  .results-table td a {
    color: var(--decks-text);
  }

  .results-table td a:hover {
    color: var(--decks-accent);
  }

  .spinner {
    border-left-color: ${({ theme }) => theme.spinner};
  }
`;

const FormatSeparator = styled.tr`
  background-color: #1291eba4 !important;
  color: white !important;
  font-weight: bold;
  text-align: left;
  @media screen and (max-width: 950px) {
    .paddingfive {
        height: 28px !important;
    }
  }
  @media screen and (max-width: 450px) {
    .paddingfive {
        height: 20px !important;
    }
  }
`;

const archetypeSpriteOverrides = {
  "Haymaker": { sprite1: "hitmonchan", sprite2: "electabuzz" },
  "Haymaker Articuno": { sprite1: "hitmonchan", sprite2: "articuno" },
  "Lickitung Stall": { sprite1: "blank", sprite2: "lickitung" },
  "Mewtwo": { sprite1: "blank", sprite2: "mewtwo" },
  "Clefable": { sprite1: "blank", sprite2: "clefable" },
  "Nidoqueen": { sprite1: "blank", sprite2: "nidoqueen" },
  "Mr. Mime": { sprite1: "blank", sprite2: "mr-mime" },
  "Wigglytuff": { sprite1: "blank", sprite2: "wigglytuff" },
  "Arcanine": { sprite1: "blank", sprite2: "arcanine" },
  "Typhlosion": { sprite1: "blank", sprite2: "typhlosion" },
  "Sandslash": { sprite1: "blank", sprite2: "sandslash" },
  "Raichu": { sprite1: "blank", sprite2: "raichu" },
  "Slowking": { sprite1: "blank", sprite2: "slowking" },
  "Steelix": { sprite1: "blank", sprite2: "steelix" },
  "Espeon": { sprite1: "blank", sprite2: "espeon" },
  "Tyranitar": { sprite1: "blank", sprite2: "tyranitar" },
  "Meganium": { sprite1: "blank", sprite2: "meganium" },
  "Kingdra": { sprite1: "blank", sprite2: "kingdra" },
  "Lanturn": { sprite1: "blank", sprite2: "lanturn" },
  "Sneasel": { sprite1: "blank", sprite2: "sneasel" },
  "Donphan": { sprite1: "blank", sprite2: "donphan" },
  "Dark Blastoise": { sprite1: "blank", sprite2: "blastoise" },
  "Golduck": { sprite1: "blank", sprite2: "golduck" },
  "Team Aqua": { sprite1: "blank", sprite2: "kyogre" },
  "Sceptile": { sprite1: "blank", sprite2: "sceptile" },
  "Gorebyss": { sprite1: "blank", sprite2: "gorebyss" },
  "Machamp": { sprite1: "blank", sprite2: "machamp" },
  "Shiftry": { sprite1: "blank", sprite2: "shiftry" },
  "Blaziken": { sprite1: "blank", sprite2: "blaziken" },
  "Metagross": { sprite1: "blank", sprite2: "metagross" },
  "Empoleon": { sprite1: "blank", sprite2: "empoleon" },
  "Banette Eeveelutions": { sprite1: "banette", sprite2: "eevee" },
  "Gallade Lock": { sprite1: "gallade", sprite2: "absol" },
  "Scizor": { sprite1: "blank", sprite2: "scizor" },
  "Gengar": { sprite1: "blank", sprite2: "gengar" },
  "QueenGar": { sprite1: "gengar", sprite2: "nidoqueen" },
  "Froslass": { sprite1: "blank", sprite2: "froslass" },
  "Dragapult": { sprite1: "blank", sprite2: "dragapult" },
  "Gholdengo": { sprite1: "blank", sprite2: "gholdengo" },
};

const Decks = () => {
  const { theme } = useTheme();
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('desc');
  const [sortType, setSortType] = useState('format');
  const DEFAULT_FORMAT = formatOrder[0];
  const [selectedFormat, setSelectedFormat] = useState(DEFAULT_FORMAT);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedWorlds, setSelectedWorlds] = useState('');

  // State for managing the interstitial modal
  const [showModal, setShowModal] = useState(false);
  const [externalUrl, setExternalUrl] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');

  // Handle link click for external links
  const handleLinkClick = (e, url) => {
    e.preventDefault();
    setExternalUrl(url); // Store the URL to navigate to after confirmation
    setShowModal(true);   // Show the interstitial modal
  };

  const handleConfirm = () => {
    setShowModal(false);
    window.location.href = externalUrl; // Redirect to the external site
  };

  const handleClose = () => {
    setShowModal(false); // Close the modal without redirecting
  };

  const handleWorldsChange = (e) => {
    const value = e.target.value;

    setSelectedWorlds(value);

    if (!value) return;

    setSelectedFormat(value);
    setSearchParams({ format: value });
  };

  useEffect(() => {
    const formatParam = searchParams.get('format') || DEFAULT_FORMAT;
    setSelectedFormat(formatParam);

    if (!searchParams.get('format')) {
      setSearchParams({ format: DEFAULT_FORMAT }, { replace: true });
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    if (!selectedFormat) return;

    const controller = new AbortController();

    const fetchDecks = async () => {
      try {
        setLoading(true);

        const params = new URLSearchParams({
          format: selectedFormat,
        });

        if (debouncedSearchTerm) {
          params.set('search', debouncedSearchTerm);
        }

        const response = await fetch(
          `/api/decks/summary?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Deck fetch failed: ${response.status}`);
        }

        const data = await response.json();
        setDecks(Array.isArray(data) ? data : []);
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error fetching decks:', error);
          setDecks([]);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDecks();

    return () => controller.abort();
  }, [selectedFormat, debouncedSearchTerm]);

  const handleFormatChange = (event) => {
    const newFormat = event.target.value;
    setSelectedFormat(newFormat);
    setSearchParams({ format: newFormat });
    setSelectedWorlds('');
  };

  const setSortByFormat = () => {
    setSortType('format');
    setSortOrder('desc');
  };

  const navigateToFeaturedDecks = () => {
    navigate('/decks-by-era');
  };

  const normalizeLabel = (label) => {
    return label
      .toLowerCase()
      .replace(/[\s\W-]+/g, '-')
      .replace(/^-|-$/g, ''); // Replace spaces/special chars with hyphens
  };

  const cleanSpriteName = (sprite = '') => {
    return String(sprite || '')
      .replace('/assets/sprites/', '')
      .replace('assets/sprites/', '')
      .replace('sprites/', '')
      .replace('.png', '')
      .trim();
  };

  const cleanDeckLabel = (label = '') => {
    if (label === 'seismitoad-sprites/garbodor') {
      return 'Seismitoad Garbodor';
    } if (label === 'joltik-sprites/pumpkaboo') {
      return 'Night March';
    }

    return label;
  };

  const combinedDecks = Object.values(
    decks.reduce((acc, deck) => {
      const cleanedLabel = cleanDeckLabel(deck.label);

      if (!cleanedLabel || cleanedLabel === '-') return acc;

      if (!cleanedLabel.toLowerCase().includes(searchTerm.toLowerCase())) {
        return acc;
      }

      if (!acc[cleanedLabel]) {
        const cleanedSprite1 = cleanSpriteName(deck.sprite1);
        const cleanedSprite2 = cleanSpriteName(deck.sprite2);
        acc[cleanedLabel] = {
          ...deck,
          label: cleanedLabel,
          deckCount: Number(deck.deckCount || 0),
          sprite1: cleanedSprite1,
          sprite2: cleanedSprite1 === cleanedSprite2 ? '' : cleanedSprite2,
        };
      } else {
        acc[cleanedLabel].deckCount += Number(deck.deckCount || 0);

        if (!acc[cleanedLabel].sprite1 && deck.sprite1) {
          acc[cleanedLabel].sprite1 = cleanSpriteName(deck.sprite1);
        }

        if (!acc[cleanedLabel].sprite2 && deck.sprite2) {
          const cleanedSprite2 = cleanSpriteName(deck.sprite2);

          if (cleanedSprite2 !== acc[cleanedLabel].sprite1) {
            acc[cleanedLabel].sprite2 = cleanedSprite2;
          }
        }

        if (!acc[cleanedLabel].eventDate && deck.eventDate) {
          acc[cleanedLabel].eventDate = deck.eventDate;
        }
      }

      return acc;
    }, {})
  );

  const getFormatSeasons = (format) => {
    const seasons = FORMAT_SEASONS
      .filter(group =>
        group.formats.some(item => item.value === format)
      )
      .map(group => group.season)
      .sort((a, b) => a - b);

    return seasons.length
      ? seasons.join(' / ')
      : 'Unknown';
  };

  const sortedDecks = [...combinedDecks].sort((a, b) => {
    return Number(b.deckCount || 0) - Number(a.deckCount || 0);
  });

  const totalDecksInSelectedFormat = sortedDecks.reduce(
    (sum, deck) => sum + Number(deck.deckCount || 0),
    0
  );

  const resetFilters = () => {
    setSortType('format');
    setSortOrder('desc');
    setSelectedFormat(DEFAULT_FORMAT);
    setSearchTerm('');
    setSearchParams({ format: DEFAULT_FORMAT }, { replace: true });
  };

  return (
    <DeckListContainer theme={theme} className='deck-directory'>
      <Helmet>
        <title>Decks</title>
        <meta
          name='description'
          content={`Deck archetypes from all events documented on PTCG Legends across all eras.`}
        />
        <meta property='og:title' Decks />
        <meta
          property='og:description'
          content={`Deck archetypes from all events documented on PTCG Legends across all eras.`}
        />
        {/* <meta property='og:image' content={eventData.thumbnail} /> */}
        <meta
          property='og:url'
          content={`https://www.ptcglegends.com/decks`}
        />
        <meta property='og:type' content='website' />
        <meta name='author' content='PTCG Legends' />
        <meta name='twitter:card' content='summary_large_image' />
        <meta name='twitter:title' Decks />
        <meta
          name='twitter:description'
          content={`Deck archetypes from all events documented on PTCG Legends across all eras.`}
        />
        {/* <meta name='twitter:image' content={eventData.thumbnail} /> */}
      </Helmet>
      <div className='deck-directory-content'>
        <div className='completed-n-upcoming'>
          <div className='bts-in'>
            <a onClick={setSortByFormat} className={`completed-btn ${sortType === 'format' ? 'active-evt-btn' : ''}`}>Event Results</a>
            {/* <a onClick={navigateToFeaturedDecks} href='www.google.com' className={`upcoming-btn ${sortType === 'format' ? 'inactive-evt-btn' : ''}`}>Decks by Era</a> */}
            <a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/main' onClick={(e) => handleLinkClick(e, 'https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/main')} className="completed-btn marginleftless">Decks by Era</a>
          </div>
          <div className='search-input'>
            <span className="material-symbols-outlined">search</span>
            <input
              type="text"
              className='searcheventsfield'
              placeholder="Search decks..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className='filter-container'>
          <div className='filters-top'>
            <div className='indiv-filter'>
              <p className='sort-events'>Format:</p>
              <select
                value={selectedFormat}
                onChange={handleFormatChange}
              >
                <option value={DEFAULT_FORMAT}>
                  Most Recent
                </option>

                {FORMAT_SEASONS.map(group => (
                  <optgroup
                    key={group.season}
                    label={String(group.season)}
                  >
                    {group.formats.map(format => (
                      <option
                        key={`${group.season}-${format.value}`}
                        value={format.value}
                      >
                        {format.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            <div className='indiv-filter worlds-sort-event-formats'>
              <p className='sort-events'>Worlds Format:</p>
              <select
                value={selectedWorlds}
                onChange={handleWorldsChange}
              >
                <option value="">Select Worlds...</option>

                {WORLDS_FORMATS.map(worlds => (
                  <option
                    key={`${worlds.label}-${worlds.format}`}
                    value={worlds.format}
                  >
                    {worlds.label}
                  </option>
                ))}
              </select>
            </div>
            {/* <div className='indiv-filter'>
              <p className='sort-events'>Order:</p>
              <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                <option value="asc">Oldest - Newest</option>
                <option value="desc">Newest - Oldest</option>
              </select>
            </div> */}
            {/* <button onClick={resetFilters} className="reset-btn">Reset</button> */}
          </div>
        </div>
        {loading ? (
          <div className="spinner"></div>
        ) : (
          <table className='results-table deck-table'>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Deck</th>
                <th></th>
                <th></th>
                <th>Share</th>
                <th className='hideforfifty'>Results</th>
              </tr>
            </thead>
            <tbody>
              {sortedDecks.length > 0 && (
                <>
                  <FormatSeparator>
                    <td colSpan="6" className='paddingfive'>
                      {getFormatSeasons(selectedFormat)}&nbsp; -&nbsp; {selectedFormat}
                    </td>
                  </FormatSeparator>

                  {sortedDecks.map((deck, index) => {
                    const deckCount = Number(deck.deckCount || 0);

                    const overriddenSprites = archetypeSpriteOverrides[deck.label];
                    const sprite1 = cleanSpriteName(overriddenSprites ? overriddenSprites.sprite1 : deck.sprite1);
                    const sprite2 = cleanSpriteName(overriddenSprites ? overriddenSprites.sprite2 : deck.sprite2);
                    const percentage = totalDecksInSelectedFormat > 0
                      ? ((deckCount / totalDecksInSelectedFormat) * 100).toFixed(2)
                      : '0.00';

                    return (
                      <tr key={`${cleanDeckLabel(deck.label)}-${selectedFormat}`} className='deck-table'>
                        <td>{index + 1}</td>

                        <td>
                          {sprite1 && sprite1 !== 'blank' ? (
                            <img
                              src={`/assets/sprites/${sprite1}.png`}
                              alt={`${cleanDeckLabel(deck.label)} sprite`}
                              style={{ width: '55px' }}
                            />
                          ) : sprite2 ? (
                            <img
                              src={`/assets/sprites/${sprite2}.png`}
                              alt={`${cleanDeckLabel(deck.label)} sprite`}
                              style={{ width: '55px' }}
                            />
                          ) : (
                            <img
                              src={`/assets/sprites/blank.png`}
                              alt={`${cleanDeckLabel(deck.label)} sprite`}
                              style={{ width: '55px' }}
                            />
                          )}
                        </td>

                        <td>
                          {sprite2 && sprite1 && sprite1 !== 'blank' && sprite1 !== sprite2 && (
                            <img
                              className='movesecondspritedecks'
                              src={`/assets/sprites/${sprite2}.png`}
                              alt={`${cleanDeckLabel(deck.label)} sprite`}
                              style={{ width: '55px' }}
                            />
                          )}
                        </td>

                        <td>
                          <Link to={`/deck/${encodeURIComponent(cleanDeckLabel(deck.label))}?format=${selectedFormat}`}>
                            {cleanDeckLabel(deck.label)}
                          </Link>
                        </td>

                        <td>{percentage}%</td>
                        <td className='hideforfifty'>{deckCount}</td>
                      </tr>
                    );
                  })}
                </>
              )}
            </tbody>
          </table>
        )}
        {/* <p className='center' style={{ textAlign: 'center' }}>Deck search features are temporarily disabled for maintenance. Sorry for the inconvenience.<br></br><br></br>(Feel free to select "Decks by Era" above however.)</p> */}
      </div>
      {/* Modal for external link confirmation */}
      <Modal
        show={showModal}
        handleClose={handleClose}
        handleConfirm={handleConfirm}
        externalLink={externalUrl}
      />
    </DeckListContainer>
  );
};

export { formatOrder };
export default Decks;
