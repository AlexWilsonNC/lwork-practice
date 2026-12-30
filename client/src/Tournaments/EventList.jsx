import React, { useState, useEffect, useRef, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { Helmet } from 'react-helmet';
import '../css/tournament-calendar.css';
import { sortedEvents } from './tournaments-data';
import CountdownTooltip from '../Tools/RegCountdown';
import SubscriptionForm from './SubForm';
import { AuthContext } from '../contexts/AuthContext';

import argentina from '../assets/flags/argentina.png';
import australia from '../assets/flags/australia.png';
import austria from '../assets/flags/austria.png';
import belarus from '../assets/flags/belarus.png';
import belgium from '../assets/flags/belgium.png';
import brazil from '../assets/flags/brazil.png';
import canada from '../assets/flags/canada.png';
import chile from '../assets/flags/chile.png';
import china from '../assets/flags/china.png';
import colombia from '../assets/flags/colombia.png';
import croatia from '../assets/flags/croatia.png';
import czechia from '../assets/flags/czech-republic.png';
import denmark from '../assets/flags/denmark.png';
import ecuador from '../assets/flags/ecuador.png';
import elSalvador from '../assets/flags/el-salvador.png';
import finland from '../assets/flags/finland.png';
import france from '../assets/flags/france.png';
import germany from '../assets/flags/germany.png';
import hongKong from '../assets/flags/hong-kong.png';
import indonesia from '../assets/flags/indonesia.png';
import italy from '../assets/flags/italy.png';
import japan from '../assets/flags/japan.png';
import southKorea from '../assets/flags/korea.png';
import malaysia from '../assets/flags/malaysia.png';
import mexico from '../assets/flags/mexico.png';
import netherlands from '../assets/flags/netherlands.png';
import newZealand from '../assets/flags/new-zealand.png';
import norway from '../assets/flags/norway.png';
import panama from '../assets/flags/panama.png';
import peru from '../assets/flags/peru.png';
import philippines from '../assets/flags/philippines.png';
import poland from '../assets/flags/poland.png';
import portugal from '../assets/flags/portugal.png';
import puertoRico from '../assets/flags/puerto-rico.png';
import russia from '../assets/flags/russia.png';
import singapore from '../assets/flags/singapore.png';
import slovakia from '../assets/flags/slovakia.png';
import southAfrica from '../assets/flags/south-africa.png';
import spain from '../assets/flags/spain.png';
import sweden from '../assets/flags/sweden.png';
import switzerland from '../assets/flags/switzerland.png';
import taiwan from '../assets/flags/taiwan.png';
import thailand from '../assets/flags/thailand.png';
import usa from '../assets/flags/usa.png';
import uk from '../assets/flags/uk.png';
import unknown from '../assets/flags/unknown.png';
import online from '../assets/flags/wifi.png';

const countryNames = {
  'argentina': 'Argentina (Latin America)',
  'australia': 'Australia (Oceania)',
  'austria': 'Austria (Europe)',
  'belarus': 'Belarus (Europe)',
  'belgium': 'Belgium (Europe)',
  'brazil': 'Brazil (Latin America)',
  'canada': 'Canada (North America)',
  'chile': 'Chile (Latin America)',
  'panama': 'Panama (Latin America)',
  'china': 'China (Asia-Pacific)',
  'colombia': 'Colombia (Latin America)',
  'croatia': 'Croatia (Europe)',
  'czechia': 'Czechia (Europe)',
  'denmark': 'Denmark (Europe)',
  'ecuador': 'Ecuador (Latin America)',
  'elSalvador': 'El Salvador (Latin America)',
  'finland': 'Finland (Europe)',
  'france': 'France (Europe)',
  'germany': 'Germany (Europe)',
  'greece': 'Greece (Europe)',
  'hongKong': 'Hong Kong (Asia-Pacific)',
  // '/src/assets/flags/hungary.png': 'Hungary (Europe)',
  // '/src/assets/flags/iceland.png': 'Iceland (Europe)',
  'indonesia': 'Indonesia (Asia-Pacific)',
  // '/src/assets/flags/ireland.png': 'Ireland (Europe)',
  // '/src/assets/flags/im.png': 'Isle of Man (Europe)',
  // '/src/assets/flags/isreal.png': 'Israel (Middle East-South Africa)',
  'italy': 'Italy (Europe)',
  'japan': 'Japan (Asia-Pacific)',
  // '/src/assets/flags/somalia.png': 'Somalia (Middle East-South Africa)',
  'southKorea': 'South Korea (Asia-Pacific)',
  // '/src/assets/flags/lithuania.png': 'Lithuania (Europe)',
  'malaysia': 'Malaysia (Asia-Pacific)',
  // '/src/assets/flags/malta.png': 'Malta (Europe)',
  'mexico': 'Mexico (Latin America)',
  // '/src/assets/flags/morocco.png': 'Moroco (Europe)',
  'netherlands': 'Netherlands (Europe)',
  'newZealand': 'New Zealand (Oceania)',
  // '/src/assets/flags/nicaragua.png': 'Nicaragua (Latin America)',
  'norway': 'Norway (Europe)',
  'peru': 'Peru (Latin America)',
  'philippines': 'Philippines (Asia-Pacific)',
  'poland': 'Poland (Europe)',
  'portugal': 'Portugal (Europe)',
  'puertoRico': 'Puerto Rico (North America)',
  'russia': 'Russia (Russia)',
  'singapore': 'Singapore (Asia-Pacific)',
  'slovakia': 'Slovakia (Europe)',
  // '/src/assets/flags/slovenia.png': 'Slovenia (Europe)',
  'southAfrica': 'South Africa (Middle East-South Africa)',
  'spain': 'Spain (Europe)',
  'sweden': 'Sweden (Europe)',
  'switzerland': 'Switzerland (Europe)',
  'taiwan': 'Taiwan (Asia-Pacific)',
  'thailand': 'Thailand (Asia-Pacific)',
  'uk': 'United Kingdom (Europe)',
  'unknown': 'Unknown',
  'usa': 'USA (North America)',
  'online': 'Online',
};

const UpcomingEvents = styled.div`
  background: var(--directory-body);
  color: var(--directory-text);

  --directory-body: ${({ theme }) =>
    theme.themeName === 'dark' ? theme.body : '#f7f8fa'};

  --directory-text: ${({ theme }) =>
    theme.themeName === 'dark' ? theme.text : '#24282e'};

  --directory-accent: ${({ theme }) =>
    theme.themeName === 'dark' ? '#79bdf4' : '#1679c5'};

  --directory-panel: ${({ theme }) =>
    theme.themeName === 'dark' ? '#30353f' : '#dce3e9'};

  --directory-border: ${({ theme }) =>
    theme.themeName === 'dark' ? '#3c414a' : '#cbd3db'};

  --directory-input: ${({ theme }) =>
    theme.themeName === 'dark' ? '#2c3036' : '#f0f2f5'};

  --directory-search-bg: ${({ theme }) =>
    theme.themeName === 'dark' ? '#36383c' : 'var(--directory-input)'};

--directory-search-border: ${({ theme }) =>
    theme.themeName === 'dark' ? '#858b94' : 'var(--directory-border)'};

  --directory-tab: ${({ theme }) =>
    theme.themeName === 'dark'
      ? 'linear-gradient(#343b45, #292e35)'
      : 'linear-gradient(#e8edf2, #cfd9e3)'};

  --directory-row: ${({ theme }) =>
    theme.themeName === 'dark' ? '#2a3039' : '#e5e9ed'};

  --directory-hover: ${({ theme }) =>
    theme.themeName === 'dark' ? '#303e4d' : '#d7e5f2'};

  --directory-muted: ${({ theme }) =>
    theme.themeName === 'dark' ? '#e2e7ec' : '#2b3239'};

    p {color: ${({ theme }) => theme.text};}
    a {color: ${({ theme }) => theme.text};}
    th {color: ${({ theme }) => theme.text};}

    .flag-container {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    line-height: 0;
}
    .flag-tooltip {
        visibility: hidden;
        background-color: #1290eb;
        color: white;
        text-align: center;
        border-radius: 4px;
        padding: 5px 10px;
        font-size: 10px;
        position: absolute;
        z-index: 9999 !important;
        bottom: 95%;
        left: 35%;
        transform: translateX(-50%);
        white-space: nowrap;
        display: block;
    }
    .flag-container:hover .flag-tooltip {
        visibility: visible;
        opacity: 1;
    }
    .event-list-key {
      display: flex;
      flex-direction: row;
      align-items: center;
      font-size: 14px;
      margin-top: -5px;
    }
    .event-list-key span {
      margin-right: 5px;
      font-size: 20px;
    }
    #toggleswitchcopy {
      font-size: 14px;
    }
    @media screen and (max-width: 950px) {
      .flag-container {
          margin-top: 0px;
      }
      .event-list-key {
        font-size: 10px;
        margin-top: -10px;
      }
      .event-list-key span {
        font-size: 16px;
      }
    }
    @media screen and (max-width: 700px) {
      .event-list-key {
        margin-left: 10px;
      }
      #toggleswitchcopy {
        font-size: 12px;
      }
    }
    @media screen and (max-width: 530px) {
      .event-list-key {
        font-size: 8px;
        margin-top: -15px;
      }
      .event-list-key span {
        font-size: 12px;
      }
    }
    @media screen and (max-width: 445px) {
      #toggleswitchcopy {
        font-size: 10px;
      }
    }
`;
const ToggleSwitch = styled.label`
  position: relative;
  display: inline-block;
  width: 32px;
  height: 18px;
  input {
    opacity: 0;
    width: 0;
    height: 0;
  }
  span {
    position: absolute;
    cursor: pointer;
    background-color: #ccc;
    border-radius: 34px;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    transition: 0.4s;
  }
  span:before {
    content: "";
    position: absolute;
    height: 13px;
    width: 13px;
    left: 3px;
    bottom: 2.5px;
    background-color: white;
    border-radius: 50%;
    transition: 0.4s;
  }
  input:checked + span {
    background-color: #1290eb;
  }
  input:checked + span:before {
    transform: translateX(13px);
  }
  @media screen and (max-width: 700px) {
    margin-right: 25px;
    width: 26px;
    height: 16px;
    span:before {
      height: 12px;
      width: 12px;
      left: 3px;
      bottom: 1.7px;
    }
    input:checked + span:before {
      transform: translateX(9px);
    }
  }
  @media screen and (max-width: 530px) {
    margin-right: 15px;
  }
  @media screen and (max-width: 445px) {
    margin-right: 7px;
    width: 22px;
    height: 14px;
    span:before {
      height: 10px;
      width: 10px;
      left: 3px;
      bottom: 2px;
    }
    input:checked + span:before {
      transform: translateX(7px);
    }
  }
`;
const FilterTop = styled.div``;

const regionFlags = {
  'NA': [usa, canada, puertoRico, online],
  'LA': [brazil, argentina, peru, colombia, mexico, chile, elSalvador, ecuador, panama, online],
  'EU': [germany, france, uk, spain, poland, austria, belarus, belgium, croatia, czechia, denmark, finland, italy, netherlands, norway, portugal, russia, slovakia, spain, sweden, switzerland, online],
  'OC': [australia, newZealand, online],
  'AP': [china, hongKong, indonesia, japan, southKorea, malaysia, philippines, singapore, taiwan, thailand, online],
  'MS': [southAfrica, online]
};

function flagNameToKey(url) {
  const base = url.split('/').pop().split('.')[0];
  return base
    .split('-')
    .map((part, i) =>
      i === 0
        ? part
        : part.charAt(0).toUpperCase() + part.slice(1)
    )
    .join('');
}

const parseRegistrationTime = (timeStr) => {
  return new Date(timeStr);
};

const EXPIRATION_TIME = 60 * 60 * 1000; // 1 hour in milliseconds

const saveFiltersWithExpiration = (key, filters) => {
  const now = new Date().getTime();
  const data = { filters, timestamp: now };
  localStorage.setItem(key, JSON.stringify(data));
};

const loadFiltersWithExpiration = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (data) {
      const now = new Date().getTime();
      if (now - data.timestamp < EXPIRATION_TIME) {
        return data.filters;
      } else {
        console.log(`Filters for ${key} expired and removed.`);
        localStorage.removeItem(key); // Remove expired filters
      }
    }
  } catch (error) {
    console.error(`Error parsing localStorage data for ${key}:`, error);
    localStorage.removeItem(key); // Remove invalid or corrupted data
  }
  return null;
};

const slugifyEventPart = value =>
  String(value || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const getPlannerEventKey = event => {
  if (event.id) {
    return String(event.id);
  }

  return [
    slugifyEventPart(event.name),
    slugifyEventPart(event.date)
  ]
    .filter(Boolean)
    .join('__');
};

const EventList = () => {
  const { theme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const token = user?.token || localStorage.getItem('PTCGLegendsToken');
  const [plannedEvents, setPlannedEvents] = useState(new Map());
  const [planningEventKey, setPlanningEventKey] = useState('');
  const [planMenuEventKey, setPlanMenuEventKey] = useState('');
  const [planError, setPlanError] = useState('');
  const isUpcomingInitially = !location.pathname.includes("/completed") && !location.pathname.includes("/retro");
  const [showUpcoming, setShowUpcoming] = useState(isUpcomingInitially);
  const [showRetro, setShowRetro] = useState(location.pathname.includes("/retro"));
  const [eventTypeFilter, setEventTypeFilter] = useState(() => loadFiltersWithExpiration('eventTypeFilter') || '');
  const [countryFilter, setCountryFilter] = useState('');
  const [formatFilter, setFormatFilter] = useState(
    () => loadFiltersWithExpiration('formatFilter') || ''
  );
  const [yearFilter, setYearFilter] = useState(() => loadFiltersWithExpiration('yearFilter') || '');
  const [sortOrder, setSortOrder] = useState(() => loadFiltersWithExpiration('sortOrder') || 'newest');
  const [viewType, setViewType] = useState('upcoming');
  const [regionFilter, setRegionFilter] = useState(() => loadFiltersWithExpiration('regionFilter') || '');
  const [searchTerm, setSearchTerm] = useState(() => loadFiltersWithExpiration('searchTerm') || '');
  const [showModal, setShowModal] = useState(false);
  const [showOnlyWithResults, setShowOnlyWithResults] = useState(false);
  const plannerMenuRef = useRef(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const getEventSeason = (event) => {
    return event.id?.split('_')?.[0] || '';
  };

  const uniqueSeasons = Array.from(
    new Set(sortedEvents.map(getEventSeason).filter(Boolean))
  ).sort();

  useEffect(() => {
    const isCompleted = location.pathname.includes("/completed");
    const isRetro = location.pathname.includes("/retro");
    setShowUpcoming(!isCompleted && !isRetro);
    setShowRetro(isRetro);
    setViewType(isRetro ? 'retro' : (isCompleted ? 'completed' : 'upcoming'));
  }, [location.pathname]);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  useEffect(() => {
    saveFiltersWithExpiration('eventTypeFilter', eventTypeFilter);
    saveFiltersWithExpiration('yearFilter', yearFilter);
    saveFiltersWithExpiration('sortOrder', sortOrder);
    saveFiltersWithExpiration('regionFilter', regionFilter);
    saveFiltersWithExpiration('searchTerm', searchTerm);
    saveFiltersWithExpiration('formatFilter', formatFilter);
  }, [eventTypeFilter, yearFilter, sortOrder, regionFilter, searchTerm, formatFilter]);

  const filteredEvents = sortedEvents.filter(event => {
    if (!showRetro && formatFilter) {
      const isExpanded = event.expanded === true;

      if (formatFilter === 'standard' && isExpanded) {
        return false;
      }

      if (formatFilter === 'expanded' && !isExpanded) {
        return false;
      }
    }
    const eventDate = new Date(event.date);
    const eventSeason = getEventSeason(event);
    const isInRegion = regionFilter ? regionFlags[regionFilter].includes(event.flag) : true;
    const matchesSearchTerm = event.name.toLowerCase().includes(searchTerm.toLowerCase()) || event.eventType.toLowerCase().includes(searchTerm.toLowerCase());

    if (showRetro) {
      return event.eventType === 'retro' &&
        isInRegion &&
        matchesSearchTerm &&
        (eventTypeFilter ? event.eventType === eventTypeFilter : true) &&
        (countryFilter ? event.flag === countryFilter : true) &&
        (yearFilter ? eventSeason === yearFilter : true);
    } else {
      return isInRegion &&
        matchesSearchTerm &&
        (eventTypeFilter ? event.eventType === eventTypeFilter : true) &&
        (countryFilter ? event.flag === countryFilter : true) &&
        (yearFilter ? eventSeason === yearFilter : true) &&
        (() => {
          const now = new Date();

          // Exception: 2026 Worlds should display as completed immediately
          if (event.id === '2026_WORLDS') {
            return showUpcoming ? false : true;
          }

          const cutoffDate = new Date(eventDate);
          cutoffDate.setDate(cutoffDate.getDate() + 2);

          return showUpcoming
            ? cutoffDate >= now
            : cutoffDate < now;
        })() &&
        event.eventType !== 'retro' &&
        (!showUpcoming && showOnlyWithResults ? event.id && event.results !== false : true);
    }
  });

  const sortedFilteredEvents = filteredEvents.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);

    if (showUpcoming) {
      return sortOrder === 'oldest' ? dateB - dateA : dateA - dateB;
    } else {
      return sortOrder === 'oldest' ? dateA - dateB : dateB - dateA;
    }
  });

  const handleButtonClick = (path) => {
    navigate(path);
    setEventTypeFilter('');
    setRegionFilter('');
    setYearFilter('');
    setFormatFilter('');
  };

  const resetFilters = () => {
    setEventTypeFilter('');
    setRegionFilter('');
    setYearFilter('');
    setSortOrder('newest');
    setSearchTerm('');
    setFormatFilter('');
  };

  useEffect(() => {
    const handleClickOutside = event => {
      if (
        planMenuEventKey &&
        plannerMenuRef.current &&
        !plannerMenuRef.current.contains(event.target)
      ) {
        setPlanMenuEventKey('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      );
    };
  }, [planMenuEventKey]);

  useEffect(() => {
    if (!showUpcoming || !token) {
      setPlannedEvents(new Map());
      return;
    }

    let cancelled = false;

    const loadPlannedEvents = async () => {
      try {
        const res = await fetch('/api/user/planned-events', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (!res.ok) {
          throw new Error('Log back in to load your event planner');
        }

        const plans = await res.json();

        if (cancelled) return;

        setPlannedEvents(
          new Map(
            plans.map(plan => [
              plan.eventKey,
              plan
            ])
          )
        );
      } catch (err) {
        console.error(err);

        if (!cancelled) {
          setPlanError(err.message);
        }
      }
    };

    loadPlannedEvents();

    return () => {
      cancelled = true;
    };
  }, [showUpcoming, token]);

  const addEventToPlanner = async (event, attendanceStatus) => {
    if (!token) {
      navigate('/login', {
        state: {
          from: location.pathname,
          message: 'Log in to add tournaments to your Event Planner.'
        }
      });

      return;
    }

    const eventKey = getPlannerEventKey(event);

    setPlanningEventKey(eventKey);
    setPlanError('');

    try {
      const res = await fetch('/api/user/planned-events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          eventKey,
          eventName: event.name,
          eventDate: event.date,
          eventType: event.eventType,
          eventLocation: event.location || '',
          eventSite: event.eventSite || '',
          attendanceStatus
        })
      });

      const payload = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          payload.error || 'Could not add this event'
        );
      }

      setPlannedEvents(previous => {
        const next = new Map(previous);
        next.set(eventKey, payload.plan);
        return next;
      });

      setPlanMenuEventKey('');
    } catch (err) {
      console.error(err);
      setPlanError(err.message);
    } finally {
      setPlanningEventKey('');
    }
  };

  const removeEventFromPlanner = async event => {
    const eventKey = getPlannerEventKey(event);
    const currentPlan = plannedEvents.get(eventKey);

    if (!currentPlan?._id || !token) return;

    setPlanningEventKey(eventKey);
    setPlanError('');

    try {
      const res = await fetch(
        `/api/user/planned-events/${currentPlan._id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const payload = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          payload.error || 'Could not remove this event'
        );
      }

      setPlannedEvents(previous => {
        const next = new Map(previous);
        next.delete(eventKey);
        return next;
      });

      setPlanMenuEventKey('');
    } catch (err) {
      console.error(err);
      setPlanError(err.message);
    } finally {
      setPlanningEventKey('');
    }
  };

  return (
    <UpcomingEvents className='center-me tournament-directory' theme={theme}>
      <Helmet>
        <title>Pokémon TCG Tournaments</title>
        <meta name="description" content="Upcoming and Completed Pokémon TCG Tournament info, results, and decks." />
        <meta property="og:title" content="PTCG Legends" />
        <meta property="og:description" content="Upcoming and Completed Pokémon TCG Tournament info, results, and decks." />
        <meta property='og:image' content="https://i.ibb.co/mrSpd4V3/legends-thumbnail.png" />
        <meta property="og:url" content="https://www.ptcglegends.com/tournaments" />
        <meta property="og:type" content="website" />
        <meta name="author" content="PTCG Legends" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="PTCG Legends" />
        <meta name="twitter:description" content="Upcoming and Completed Pokémon TCG Tournament info, results, and decks." />
        <meta name="twitter:image" content="https://i.ibb.co/mrSpd4V3/legends-thumbnail.png" />
      </Helmet>
      <div className='tournament-directory-hero'>
        <div className="tournament-directory-header">
          <div className="tournament-directory-eyebrow">
            POKÉMON TRADING CARD GAME
          </div>
          <h1>Tournaments</h1>
          <p>Explore tournament results, decklists, data and upcoming events.</p>
        </div>

        <div className='completed-n-upcoming'>
          <div className='bts-in'>
            <a onClick={() => handleButtonClick("/tournaments/completed")} className={`completed-btn ${!showUpcoming && !showRetro ? 'active-evt-btn' : ''}`}>
              Completed
            </a>
            <a onClick={() => handleButtonClick("/tournaments/upcoming")} className={`upcoming-btn ${showUpcoming ? 'active-evt-btn' : ''}`}>
              Upcoming
            </a>
            {/* <a onClick={() => handleButtonClick("/tournaments/retro")} className={`retro-btn  ${showRetro ? 'active-evt-btn' : ''}`}>
              Retro
            </a> */}
          </div>
        </div>
      </div>
      <div className='upcoming-events'>
        <div className='right'>
          {!showUpcoming && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '12px' }}>
              <span id='toggleswitchcopy'>Events with results only</span>
              <ToggleSwitch>
                <input
                  type="checkbox"
                  checked={showOnlyWithResults}
                  onChange={() => setShowOnlyWithResults(prev => !prev)}
                />
                <span />
              </ToggleSwitch>
            </div>
          )}
          {showUpcoming && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '12px', marginRight: '2px' }}>
              <span id='toggleswitchcopy'>Select the <strong>+</strong> in the "plan" column to add to your event planner.</span>
            </div>
          )}
        </div>
        <button
          type="button"
          className={`mobile-filter-toggle ${filtersOpen ? 'is-open' : ''}`}
          onClick={() => setFiltersOpen(prev => !prev)}
          aria-expanded={filtersOpen}
          aria-controls="tournament-filters"
        >
          <span className="material-symbols-outlined">tune</span>
          Filters
          <span className="material-symbols-outlined filter-chevron">
            {filtersOpen ? 'expand_less' : 'expand_more'}
          </span>
        </button>

        <FilterTop
          id="tournament-filters"
          className={`filters-top ${filtersOpen ? 'filters-open' : ''}`}
        >
          {!showRetro && (
            <div className='indiv-filter'>
              <p className='sort-events'>Event Type:</p>
              <select value={eventTypeFilter} onChange={e => setEventTypeFilter(e.target.value)}>
                <option value="">All Events</option>
                <optgroup label="Worlds">
                  <option value="worlds">World Championships</option>
                </optgroup>
                <optgroup label="TPCi Events">
                  <option value="internationals">Internationals</option>
                  <option value="regionals">Regionals</option>
                  <option value="speSeries">Special Event</option>
                  {viewType === 'completed' && (<option value="nationals">Nationals</option>)}
                  <option value="worldsOpen">Worlds Open</option>
                  <option value="ptcgo">Players Cup</option>
                </optgroup>
                <optgroup label="Asia-Pacific">
                  <option value="asiachampionship">Countries' Championship</option>
                  <option value="championsLeague">Champions League</option>
                  {/* <option value="premierBallLeague">Premier Ball League</option> */}
                  {/* {viewType === 'completed' && (<option value="eee">Regional League</option>)} */}
                </optgroup>
                {!showUpcoming && (
                  <optgroup label="WotC Era">
                    <option value="stadiumChallenge">Stadium Challenge</option>
                    <option value="superTrainerShowdown">Super Trainer Showdown</option>
                    <option value="megaTropicalBattle">Tropical Mega Battle</option>
                  </optgroup>
                )}
              </select>
            </div>
          )}
          <div className='indiv-filter'>
            <p className='sort-events'>Region:</p>
            <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)}>
              <option value="">All Regions</option>
              <option value="AP">Asia-Pacific</option>
              <option value="EU">Europe</option>
              <option value="LA">Latin America</option>
              <option value="MS">Middle East / South Africa</option>
              <option value="NA">North America</option>
              <option value="OC">Oceania</option>
            </select>
          </div>
          {!showUpcoming && (
            <div className='indiv-filter'>
              <p className='sort-events'>Season:</p>
              <select value={yearFilter} onChange={e => setYearFilter(e.target.value)}>
                <option value="">All Years</option>
                {uniqueSeasons.slice().reverse().map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          )}
          {!showUpcoming && (
            <div className='indiv-filter'>
              <p className='sort-events'>Order:</p>
              <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                <option value="newest">Newest - Oldest</option>
                <option value="oldest">Oldest - Newest</option>
              </select>
            </div>
          )}
          {showUpcoming && (
            <div className='indiv-filter'>
              <p className='sort-events'>Order:</p>
              <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
                <option value="newest">Soonest - Latest</option>
                <option value="oldest">Latest - Soonest</option>
              </select>
            </div>
          )}
          <button onClick={resetFilters} className="reset-btn">Reset</button>
        </FilterTop>
        <div className="tournament-list-search mobile-event-search">
          <span className="material-symbols-outlined">
            search
          </span>
          <input
            type="text"
            placeholder="Search events..."
            aria-label="Search events"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="tournament-list-heading">
          <h2>
            {/* <span className="material-symbols-outlined">
              {showUpcoming ? 'calendar_month' : 'emoji_events'}
            </span> */}
            {showRetro
              ? 'Retro Tournaments'
              : showUpcoming
                ? 'Upcoming Tournaments'
                : 'Completed Tournaments'}
          </h2>
          <div className="tournament-list-actions">
            <div className="tournament-list-search desktop-event-search">
              <span className="material-symbols-outlined">
                search
              </span>
              <input
                type="text"
                placeholder="Search events..."
                aria-label="Search events"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {!showRetro && (
              <div
                className="tournament-format-filter"
                role="group"
                aria-label="Tournament format"
              >
                {[
                  { label: 'All', value: '' },
                  { label: 'Standard', value: 'standard' },
                  { label: 'Expanded', value: 'expanded' }
                ].map(({ label, value }) => (
                  <button
                    key={value}
                    type="button"
                    className={formatFilter === value ? 'active' : ''}
                    aria-pressed={formatFilter === value}
                    onClick={() => setFormatFilter(value)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}

            <span className="tournament-result-count">
              {sortedFilteredEvents.length.toLocaleString()} events
            </span>
          </div>
        </div>
        {planError && (
          <div className="event-plan-error">
            {planError}
          </div>
        )}
        <div className='center'>
          <table className='upcoming-events-table'>
            <thead>
              <tr>
                <th>Date</th>
                <th></th>
                <th>Event</th>
                {!showUpcoming && (
                  <th>Results</th>
                )}
                {/* {showUpcoming && (
                    <th>Registration</th>
                  )} */}
                {showUpcoming && (
                  <>
                    <th>Website</th>
                    <th className="event-plan-heading"
                    // style={{display: 'none'}}
                    >Plan</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {sortedFilteredEvents.map((event, index) => {
                const flagKey = Object.entries({
                  argentina, australia, austria, belarus, belgium, brazil, canada, chile, china, colombia,
                  croatia, czechia, denmark, ecuador, elSalvador, finland, france, germany, hongKong, indonesia,
                  italy, japan, southKorea, malaysia, panama, mexico, netherlands, newZealand, norway, peru, philippines,
                  poland, portugal, puertoRico, russia, singapore, slovakia, southAfrica, spain, sweden,
                  switzerland, taiwan, thailand, usa, uk, unknown, online
                }).find(([, img]) => img === event.flag)?.[0] || 'unknown';
                return (
                  <tr
                    key={getPlannerEventKey(event)}
                    className='event-row'
                  >
                    <td>{event.date}</td>
                    <td>
                      <img src={event.eventLogo} className='event-type-logo2' alt="Event type" />
                    </td>
                    <td>
                      <div className='tournament-event-name'>
                        <div className='tournament-flags-container'>
                          <div className="flag-container">
                            <img
                              className='tournament-flags'
                              src={event.flag}
                              alt={countryNames[flagKey]}
                            />
                            <div className="flag-tooltip">
                              {countryNames[flagKey]}
                            </div>
                          </div>
                          <div className='country-name-tournaments'></div>
                        </div>
                        <div>
                          <a
                            href={event.id ? event.id : '#'}
                            className='event-wth-link'
                            style={{ pointerEvents: event.id ? 'auto' : 'none' }}
                          >
                            {event.name}
                          </a>
                        </div>
                      </div>
                    </td>

                    {!showUpcoming && (
                      <td>
                        {event.id && event.results !== false ? (
                          <a href={event.id} className='event-icon-links'>
                            <span className="material-symbols-outlined">format_list_bulleted</span>
                          </a>
                        ) : null}
                      </td>
                    )}

                    {showUpcoming && (
                      <td>
                        {event.eventSite ? (
                          <a
                            href={event.eventSite}
                            className="event-icon-links"
                            target="_blank"
                            rel="noopener noreferrer"
                            title="Event website"
                          >
                            <span className="material-symbols-outlined">link_2</span>
                          </a>
                        ) : null}
                      </td>
                    )}

                    {showUpcoming && (() => {
                      const eventKey = getPlannerEventKey(event);
                      const currentPlan = plannedEvents.get(eventKey);
                      const isSaving = planningEventKey === eventKey;
                      const menuIsOpen = planMenuEventKey === eventKey;

                      return (
                        <td className="event-plan-cell">
                          <div className="event-plan-control"
                          // style={{display: 'none'}}
                          >
                            <button
                              type="button"
                              className={[
                                'event-plan-button',
                                currentPlan ? 'planned' : '',
                                currentPlan?.attendanceStatus
                              ].filter(Boolean).join(' ')}
                              disabled={isSaving}
                              title={
                                currentPlan
                                  ? 'Edit event plan'
                                  : 'Add to Event Planner'
                              }
                              aria-label={
                                currentPlan
                                  ? `Edit plan for ${event.name}`
                                  : `Add ${event.name} to Event Planner`
                              }
                              onClick={event => {
                                event.stopPropagation();

                                if (!token) {
                                  navigate('/login', {
                                    state: {
                                      from: location.pathname,
                                      message:
                                        'Log in to add tournaments to your Event Planner.'
                                    }
                                  });

                                  return;
                                }

                                setPlanMenuEventKey(
                                  menuIsOpen ? '' : eventKey
                                );
                              }}
                            >
                              <span className="material-symbols-outlined">
                                {isSaving
                                  ? 'progress_activity'
                                  : currentPlan?.attendanceStatus === 'cancelled'
                                    ? 'event_busy'
                                    : currentPlan
                                      ? 'event_available'
                                      : 'add'}
                              </span>
                            </button>

                            {menuIsOpen && (
                              <div className="event-plan-menu" ref={plannerMenuRef} onMouseDown={event => event.stopPropagation()}>
                                <button
                                  type="button"
                                  className={
                                    currentPlan?.attendanceStatus === 'going'
                                      ? 'active'
                                      : ''
                                  }
                                  onClick={() =>
                                    addEventToPlanner(event, 'going')
                                  }
                                >
                                  <span className="material-symbols-outlined">
                                    swords
                                  </span>
                                  Competing
                                </button>
                                <button
                                  type="button"
                                  className={
                                    currentPlan?.attendanceStatus === 'interested'
                                      ? 'active'
                                      : ''
                                  }
                                  onClick={() =>
                                    addEventToPlanner(event, 'interested')
                                  }
                                >
                                  <span className="material-symbols-outlined">
                                    help
                                  </span>
                                  Tentative
                                </button>
                                <button
                                  type="button"
                                  className={
                                    currentPlan?.attendanceStatus === 'judging'
                                      ? 'active'
                                      : ''
                                  }
                                  onClick={() =>
                                    addEventToPlanner(event, 'judging')
                                  }
                                >
                                  <span className="material-symbols-outlined">
                                    gavel
                                  </span>
                                  Judging
                                </button>
                                <button
                                  type="button"
                                  className={
                                    currentPlan?.attendanceStatus === 'staffing'
                                      ? 'active'
                                      : ''
                                  }
                                  onClick={() =>
                                    addEventToPlanner(event, 'staffing')
                                  }
                                >
                                  <span className="material-symbols-outlined">
                                    badge
                                  </span>
                                  Staffing
                                </button>
                                <button
                                  type="button"
                                  className={
                                    currentPlan?.attendanceStatus === 'casting'
                                      ? 'active'
                                      : ''
                                  }
                                  onClick={() =>
                                    addEventToPlanner(event, 'casting')
                                  }
                                >
                                  <span className="material-symbols-outlined">
                                    mic
                                  </span>
                                  Casting
                                </button>
                                <button
                                  type="button"
                                  className={
                                    currentPlan?.attendanceStatus === 'spectating'
                                      ? 'active'
                                      : ''
                                  }
                                  onClick={() =>
                                    addEventToPlanner(event, 'spectating')
                                  }
                                >
                                  <span className="material-symbols-outlined">
                                    visibility
                                  </span>
                                  Spectating
                                </button>
                                {/* <button
                                  type="button"
                                  className={
                                    currentPlan?.attendanceStatus === 'cancelled'
                                      ? 'active'
                                      : ''
                                  }
                                  onClick={() =>
                                    addEventToPlanner(event, 'cancelled')
                                  }
                                >
                                  <span className="material-symbols-outlined">
                                    event_busy
                                  </span>
                                  Cancelled
                                </button> */}
                                {currentPlan && (
                                  <>
                                    <hr></hr>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setPlanMenuEventKey('');
                                        navigate('/account', {
                                          state: {
                                            accountTab: 'events',
                                            plannedEventId: currentPlan._id
                                          }
                                        });
                                      }}
                                    >
                                      <span className="material-symbols-outlined">
                                        checklist
                                      </span>
                                      Open planner
                                    </button>

                                    <button
                                      type="button"
                                      className="remove-plan-option"
                                      onClick={() =>
                                        removeEventFromPlanner(event)
                                      }
                                    >
                                      <span className="material-symbols-outlined">
                                        delete
                                      </span>
                                      Remove
                                    </button>
                                  </>
                                )}
                              </div>
                            )}
                          </div>
                        </td>
                      );
                    })()}
                  </tr>
                )
              })}
            </tbody>
          </table>
          {showModal && (
            <SubscriptionForm
              sortedEvents={sortedEvents} // Pass sortedEvents as a prop
              closeModal={closeModal} // Pass closeModal function to close the modal
            />
          )}
        </div>
        {/* {showUpcoming && (
            <p className='marginbottom event-list-key'>
              <span className="material-symbols-outlined reg-icon">edit_note</span>
              represents that an event's registration is / was live (not taking into account if capped or closed).
            </p>
          )}
          {showUpcoming && (
            <p className='marginbottom event-list-key'>
            <span className="material-symbols-outlined reg-icon">schedule</span>
            signifies that the event's registration has been scheduled + countdown timer for your convenience. 
            </p>          
          )} */}
      </div>
    </UpcomingEvents>
  );
};

export default EventList;
