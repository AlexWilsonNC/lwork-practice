import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import DisplayPokemonSprites from '../Tournaments/pokemon-sprites';
import { getCustomLabel } from '../Tournaments/pokemon-labels';
import { flags, countryNames } from '../Tools/flags';
import '../css/players.css';

import regional25 from '../assets/event-logo/regionals-2025.png';
import regionals from '../assets/event-logo/regionals-hd.png';
import internats25 from '../assets/event-logo/internats-2025.png';
import speSeries from '../assets/profile-pics/play-pokemon-logo.png';
import worldsOpen from '../assets/profile-pics/play-pokemon-logo.png';
import worlds from '../assets/event-logo/worlds-hd.png';
import premierBallLeague from '../assets/event-logo/premier-ball-league.png';
import malaysiaChampionships from '../assets/event-logo/ch-malaysia.png';
import hongkongChampionships from '../assets/event-logo/ch-hongkong.png';
import indonesiaChampionships from '../assets/event-logo/ch-indonesia.png';
import philippenesChampionships from '../assets/event-logo/ch-philippenes.png';
import singaporeChampionships from '../assets/event-logo/ch-singapore.png';
import taiwanChampionships from '../assets/event-logo/ch-taiwan.png';
import thailandChampionships from '../assets/event-logo/ch-thailand.png';
import japanChampionships from '../assets/event-logo/jp-nationals.png';
import ogInternats from '../assets/event-logo/internats-logo.png';
import koreaLeague from '../assets/event-logo/korean-league.png';
import wotcWorlds from '../assets/event-logo/worlds-2002.png';
import worldsOten from '../assets/event-logo/2010worlds.png';
import worldsOnine from '../assets/event-logo/2009worlds.jpg';
import worldsOeight from '../assets/event-logo/2008worlds.png';
import worldsOSeven from '../assets/event-logo/2007worlds.png';
import worldsOsix from '../assets/event-logo/2006worlds.png';
import worldsOfive from '../assets/event-logo/2005worlds.png';
import worldsOfour from '../assets/event-logo/2004worlds.png';
import nationals from '../assets/event-logo/nats-logo.png';
import oldNationals from '../assets/event-logo/old-nats-logo.png';
import oFourNationals from '../assets/event-logo/nats-logo-04.png';
import retro from '../assets/event-logo/retro.png';
import stadiumChallenge from '../assets/event-logo/stadium-challenge-wotc.png';
import fourStadiumChallenge from '../assets/event-logo/old-stadium-challenge.png';
import superTrainerShowdown from '../assets/event-logo/super-trainer-showdown-logo.png';
import megaTropicalBattle from '../assets/event-logo/mega-tropical-battle.png';
import championsLeague from '../assets/event-logo/champions-league.png';
import championshipSeries27 from '../assets/event-logo/2027-championship-series.webp';
import ptcgo from '../assets/event-logo/ptcgo.png';

const logos = {
    retro: retro,
    regionals: regionals,
    speSeries: speSeries,
    worldsOpen: worldsOpen,
    ogInternats: ogInternats,
    worlds: worlds,
    indonesiaChampionships: indonesiaChampionships,
    japanChampionships: japanChampionships,
    philippenesChampionships: philippenesChampionships,
    thailandChampionships: thailandChampionships,
    singaporeChampionships: singaporeChampionships,
    koreaLeague: koreaLeague,
    regional25: regional25,
    internats25: internats25,
    malaysiaChampionships: malaysiaChampionships,
    hongkongChampionships: hongkongChampionships,
    taiwanChampionships: taiwanChampionships,
    wotcWorlds: wotcWorlds,
    nationals: nationals,
    worldsOten: worldsOten,
    worldsOnine: worldsOnine,
    worldsOeight: worldsOeight,
    worldsOSeven: worldsOSeven,
    worldsOsix: worldsOsix,
    worldsOfive: worldsOfive,
    worldsOfour: worldsOfour,
    oldNationals: oldNationals,
    oFourNationals: oFourNationals,
    stadiumChallenge: stadiumChallenge,
    superTrainerShowdown: superTrainerShowdown,
    fourStadiumChallenge: fourStadiumChallenge,
    megaTropicalBattle: megaTropicalBattle,
    championsLeague: championsLeague,
    championshipSeries27: championshipSeries27,
    ptcgo: ptcgo,
}

const playerRedirects = {
    'igor-costa-PT': 'igor-costa-US',
    'james-cox-AU': 'james-cox-NL',
    'takashi-yoneda-JP': 'takashi-yoneda-US',
};

const PlayerProfileContainer = styled.div`
  background: var(--profile-body);
  color: ${({ theme }) => theme.text};
  --profile-body: ${({ theme }) =>
        theme.themeName === 'dark' ? theme.body : '#f7f8fa'};

--profile-panel: ${({ theme }) =>
        theme.themeName === 'dark' ? '#303741' : '#ffffff'};

--profile-row: ${({ theme }) =>
        theme.themeName === 'dark' ? '#303741' : '#ffffff'};

--profile-border: ${({ theme }) =>
        theme.themeName === 'dark' ? '#414b58' : '#d3dce5'};

--profile-accent: ${({ theme }) =>
        theme.themeName === 'dark' ? '#79c5ff' : '#1679c5'};

--profile-muted: ${({ theme }) =>
        theme.themeName === 'dark' ? '#b6c4d3' : '#586777'};
--profile-division-bg: ${({ theme }) =>
        theme.themeName === 'dark' ? '#414d5b' : '#d4dfe9'};

--profile-division-text: ${({ theme }) =>
        theme.themeName === 'dark' ? '#c4d1df' : '#43566d'};

    &.center-error {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 1rem;
    background-image: url(${({ theme }) => theme.unknownplayer});
    background-size: 50vh;
    background-position: center;
    background-repeat: no-repeat;
  }
    h1 { color: ${({ theme }) => theme.text}; }
    @media screen and (max-width: 1000px) {
        .center-error {
            height: 60vh !important;
        }
    }
    .search-input .searcheventsfield {
        background: ${({ theme }) => theme.searchBg};
        color: ${({ theme }) => theme.searchTxt};
    }
  table {
    margin-top: 15px;
    font-size: 14px;
  }
  .results-table th:nth-child(2) {
    padding-left: 5px;
  }
  .small-suffix {
    font-size: 10px;
  }
    .white-link {
        color: ${({ theme }) => theme.text};
    }
  .player-deck-icons .material-symbols-outlined {
    opacity: 1;
    transition: opacity 0.3s;
    color: ${({ theme }) => theme.text};
  }
    .player-deck-icons .material-symbols-outlined:hover {
    color: #1290eb;
    }
    .player-deck-icons .material-symbols-outlined.no-decklist {
     opacity: 0;
     pointer-events: none;
    }
    .player-deck-icons a.no-decklist {
    pointer-events: none;
    }
    .deck-tooltip-container {
    position: relative;
    display: inline-flex;
    align-items: center;
}
.deck-tooltip {
    visibility: hidden;
    background-color: #1290eb;
    color: white;
    text-align: center;
    border-radius: 4px;
    padding: 5px 10px;
    font-size: 12px;
    position: absolute;
    z-index: 9999 !important;
    bottom: 45%;
    left: 52.5%;
    transform: translateX(-50%);
    white-space: nowrap;
    display: block;
}
.deck-tooltip-container:hover .deck-tooltip {
    visibility: visible;
    opacity: 1;
}
    .results-table td a:hover {
    color: #1290eb;
  }
    .flag-container {
        position: relative;
        display: inline-block;
        text-align: center;
        margin-top: 5px;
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
        left: 140%;
        transform: translateX(-50%);
        white-space: nowrap;
        display: block;
    }
    .flag-container:hover .flag-tooltip {
        visibility: visible;
        opacity: 1;
    }
    .dq-player {
        text-decoration: line-through;
        opacity: 0.6;
    }
    .accomplishments-card {
    background: var(--profile-panel);
    border: 1px solid var(--profile-border);
}
    .accomplishments-table td {
        text-align: center;
        padding: 13px 10px;
        background: var(--profile-body);
    }
    .division-filter-buttons button {
        background: ${({ theme }) => theme.themeName === 'dark' ? '#22252b' : '#fff'};
        color: ${({ theme }) => theme.text};
    }
.accomplishment-clickable {
    border: none;
    font-family: inherit;
    font-size: inherit;
    cursor: pointer;
    transition: background-color 0.15s ease,
                box-shadow 0.15s ease,
                transform 0.15s ease;
}

.accomplishment-clickable:hover {
    background-color: rgb(177, 18, 235);
    transform: scale(1.1);
}

.accomplishment-clickable.selected-accomplishment {
    box-shadow: 0 0 0 2px ${({ theme }) => theme.text};
    background-color: rgb(177, 18, 235);
}

.accomplishment-clickable:focus-visible {
    outline: 2px solid ${({ theme }) => theme.text};
    outline-offset: 3px;
}

.active-accomplishment-filter {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-top: 15px;
    padding: 12px 15px;
    border-radius: 6px;
    background: ${({ theme }) =>
        theme.themeName === 'dark' ? '#30353b' : '#e6eaf0'};
}

.accomplishment-filter-description {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
}

.accomplishment-filter-description > span {
    font-size: 11px;
    opacity: 0.7;
}

.clear-accomplishment-filter {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    background: transparent;
    color: ${({ theme }) => theme.text};
    border: 1px solid ${({ theme }) =>
        theme.themeName === 'dark'
            ? 'rgba(255,255,255,0.2)'
            : 'rgba(0,0,0,0.2)'};
    border-radius: 4px;
    padding: 7px 10px;
    font-family: inherit;
    font-size: 12px;
    white-space: nowrap;
    cursor: pointer;
    transition: background-color 0.15s ease;
}

.clear-accomplishment-filter:hover {
    background-color: #1290eb;
    border-color: #1290eb;
    color: white;
}

.clear-accomplishment-filter .material-symbols-outlined {
    font-size: 16px;
}

@media screen and (max-width: 700px) {
    .active-accomplishment-filter {
        padding: 10px;
    }

    .accomplishment-filter-description {
        font-size: 11px;
    }

    .clear-accomplishment-filter {
        font-size: 11px;
        padding: 6px 8px;
    }
} 
    .profile-lp-card {
    background: var(--profile-panel);
    border: 1px solid var(--profile-border);
    border-radius: 10px;
    padding: 20px;
    margin-top: 20px;
}

.profile-lp-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
}

.profile-lp-header h2 {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    font-size: 18px;
}

.profile-lp-header h2 .material-symbols-outlined {
    color: var(--profile-accent);
    font-size: 23px;
}

.profile-lp-link {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    color: var(--profile-accent);
    font-size: 12px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
}

#viewrankingstext:hover {
    text-decoration: underline;
}

.profile-lp-link .material-symbols-outlined {
    font-size: 16px;
}

.profile-lp-controls {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 15px;
}

.profile-lp-filter-group {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
}

.profile-lp-filter-group:last-child {
    align-items: flex-end;
}

.profile-lp-filter-label {
    color: var(--profile-muted);
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
}

@media screen and (max-width: 600px) {
    .profile-lp-controls {
        flex-direction: column;
        align-items: center;
        gap: 12px;
    }

    .profile-lp-filter-group,
    .profile-lp-filter-group:last-child {
        align-items: center;
    }
}

.profile-lp-context {
    color: var(--profile-muted);
    font-size: 12px;
    font-weight: 600;
}

.profile-lp-career {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    padding: 22px 0;
    border-bottom: 1px solid var(--profile-border);
}

.profile-lp-career > div {
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.profile-lp-label {
    font-size: 12px;
    color: var(--profile-muted);
    font-weight: 600;
}

.profile-lp-career strong {
    font-size: 32px;
    font-weight: 800;
    line-height: 1.2;
    font-variant-numeric: tabular-nums;
}

.profile-lp-points {
    color: var(--profile-accent);
}

.profile-lp-career-rank {
    text-align: right;
}

.profile-lp-peak-heading {
    font-size: 12px;
    font-weight: 700;
    color: var(--profile-muted);
    margin: 18px 0 10px;
}

.profile-lp-peak-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
}

.profile-lp-peak-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 15px 5px;
    background: var(--profile-body);
    border-radius: 7px;
    border: 1px solid rgba(154, 154, 154, 0.5);
}

.profile-lp-peak-item strong {
    font-size: 23px;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
}

.profile-lp-peak-points {
    color: var(--profile-accent);
    font-size: 12px;
    font-weight: 600;
}

.profile-lp-unranked {
    padding: 30px 10px 15px;
    text-align: center;
    font-size: 13px;
    color: var(--profile-muted);
}

@media screen and (max-width: 600px) {
    .profile-lp-card {
        padding: 14px;
    }

    .profile-lp-header h2 {
        font-size: 15px;
        gap: 5px;
    }

    .profile-lp-header h2 .material-symbols-outlined {
        font-size: 19px;
    }

    .profile-lp-link {
        font-size: 10px;
    }

    .profile-lp-career strong {
        font-size: 25px;
    }

    .profile-lp-label {
        font-size: 10px;
    }

    .profile-lp-peak-item strong {
        font-size: 19px;
    }

    .profile-lp-peak-points {
        font-size: 10px;
    }

    .profile-lp-peak-grid {
        gap: 6px;
    }
}

@media screen and (max-width: 380px) {
    .profile-lp-controls {
        flex-direction: column;
        align-items: center;
    }

    .profile-lp-career strong {
        font-size: 22px;
    }
}

.player-profile-page .player-result-lp-heading,
.player-result-lp-heading {
    text-align: center;
}

.results-table .player-result-lp-cell {
    text-align: center;
    white-space: nowrap;
}

.player-result-lp {
    font-size: 13px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
}

.player-result-lp.has-lp {
    color: var(--profile-accent);
}

.player-result-lp.no-lp {
    color: var(--profile-muted);
    opacity: 0.55;
    font-weight: 500;
}

@media screen and (max-width: 700px) {
    .results-table .player-result-lp {
        font-size: 10px;
        font-weight: 600;
    }

    .results-table .player-result-lp-cell {
        padding-left: 3px;
        padding-right: 3px;
    }
}

@media screen and (max-width: 400px) {
    .results-table .player-result-lp {
        font-size: 9px;
    }

    .results-table .player-result-lp-cell {
        padding-left: 2px;
        padding-right: 2px;
    }
}

.player-results-lp-total {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 14px 15px;
    margin-top: 8px;
    margin-bottom: 25px;
    background: var(--profile-panel);
    border: 1px solid var(--profile-border);
    border-radius: 6px;
}

.player-results-lp-total-label {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-size: 13px;
}

.player-results-lp-total-label > span {
    color: var(--profile-muted);
    font-size: 11px;
}

.player-results-lp-total-value {
    color: var(--profile-accent);
    font-size: 19px;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
}
.player-event-filter {
    background: var(--profile-panel);
    color: ${({ theme }) => theme.text};
    border: 1px solid var(--profile-border);
    border-radius: 6px;
    padding: 0 12px;
    height: 36px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    box-sizing: border-box;
}
@media screen and (max-width: 1115px) {
    .player-event-filter {
        font-size: 13px;
    }
}
@media screen and (max-width: 600px) {
    .player-event-filter {
        font-size: 11px;
    }
}
.player-event-filter:focus {
    outline: 1px solid #1290eb;
}
.player-event-filter option {
    background: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
}
`;
const getCountryName = (code) => {
    return countryNames[code] || 'Unknown';
};

const parseDate = (dateString) => {
    if (typeof dateString !== 'string' || !dateString.trim()) {
        return new Date(0);
    }

    const [datePart, year] = dateString.split(', ');
    const monthDay = datePart.split(' - ')[0];
    const parsedDate = new Date(`${monthDay}, ${year}`);

    return isNaN(parsedDate.getTime()) ? new Date(0) : parsedDate;
};

const getEventPriority = (result) => {
    const name = (result.eventName || '').toLowerCase();
    const logo = (result.eventLogo || '').toLowerCase();
    const id = (result.eventId || '').toLowerCase();

    // Retro events and Worlds side events
    if (
        name.includes('retro') ||
        logo.includes('retro') ||
        logo === 'worldsopen' ||
        name.includes('worlds open')
    ) {
        return 6;
    }

    // World Championships
    if (
        name.includes('world championship') ||
        logo.includes('worlds') ||
        id.endsWith('_worlds')
    ) {
        return 1;
    }

    // International Championships
    if (
        name.includes('international') ||
        logo.includes('internats') ||
        /_(naic|laic|euic|ocic)(_|$)/.test(id)
    ) {
        return 2;
    }

    // National Championships
    if (
        name.includes('national') ||
        logo.includes('nationals') ||
        logo === 'japanchampionships'
    ) {
        return 3;
    }

    // Regional Championships
    if (
        name.includes('regional') ||
        logo.includes('regional')
    ) {
        return 4;
    }

    // Special Events / Special Championships
    if (
        name.includes('special event') ||
        name.includes('special championship') ||
        /\bspe\b/.test(name) ||
        logo === 'speseries'
    ) {
        return 5;
    }

    // Everything else
    return 6;
};

const formatName = (name) => {
    const lowercaseWords = ['de', 'of', 'the', 'van', 'der'];
    const uppercaseWords = ['jw', 'aj', 'dj', 'bj', 'rj', 'cj', 'lj', 'jp', 'kc', 'mj', 'tj', 'cc', 'jj', 'jt', 'jz', 'pj', 'sj', 'pk', 'j.r.', 'ii', 'iii', 'iiii', 'o.s.', 'mk', 'jc'];

    const specialCases = {
        'de haes damien': 'De Haes Damien',
        'jamie depamphilis': 'Jamie DePamphilis',
        'der cherng lee': 'Der Cherng Lee',
    };

    const lowerCaseName = name.toLowerCase();
    if (specialCases[lowerCaseName]) {
        return specialCases[lowerCaseName];
    }

    return name
        .toLowerCase()
        .split(' ')
        .map(word =>
            word
                .split('-')
                .map(part =>
                    part
                        .split("'")
                        .map(subPart => {
                            if (lowercaseWords.includes(subPart.toLowerCase())) {
                                return subPart.toLowerCase();
                            } else if (uppercaseWords.includes(subPart.toLowerCase())) {
                                return subPart.toUpperCase();
                            } else if (subPart.startsWith('mc')) {
                                return subPart.charAt(0).toUpperCase() + 'c' + subPart.charAt(2).toUpperCase() + subPart.slice(3);
                            } else {
                                return subPart.charAt(0).toUpperCase() + subPart.slice(1);
                            }
                        })
                        .join("'")
                )
                .join("-")
        )
        .join(' ');
};

const formatDate = (dateString) => {
    if (typeof dateString !== 'string' || !dateString.trim()) {
        return 'Unknown';
    }

    const [datePart, year] = dateString.split(', ');
    const monthDay = datePart.split(' - ')[0];

    if (!year || isNaN(new Date(`${monthDay}, ${year}`).getTime())) {
        return 'Unknown';
    }

    return `${monthDay}, ${year}`;
};

const getPlacementSuffix = (placement) => {
    const j = placement % 10;
    const k = placement % 100;
    let suffix;
    if (j === 1 && k !== 11) {
        suffix = 'st';
    } else if (j === 2 && k !== 12) {
        suffix = 'nd';
    } else if (j === 3 && k !== 13) {
        suffix = 'rd';
    } else {
        suffix = 'th';
    }
    return (
        <span>
            {placement}
            <span className="small-suffix">{suffix}{' '}</span>
        </span>
    );
};

const PlayerProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { theme } = useTheme();
    const [player, setPlayer] = useState(null);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortCriteria, setSortCriteria] = useState('date');
    const decodedId = decodeURIComponent(id);
    const splitAt = decodedId.lastIndexOf('-');
    const rawName = decodedId.substring(0, splitAt);
    const playerFlag = decodedId.substring(splitAt + 1);
    const [showAllResults, setShowAllResults] = useState(false);
    const [accomplishmentDivision, setAccomplishmentDivision] = useState('all');
    const [rankingEra, setRankingEra] = useState('allTime');
    const [rankingDivision, setRankingDivision] = useState('masters');
    const [eventTypeFilter, setEventTypeFilter] = useState('all');
    const [accomplishmentFilter, setAccomplishmentFilter] = useState(null);
    const formattedName = rawName
        .split(/[-\s]+/)
        .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
        .join(' ');

    useEffect(() => {
        setError(null);
        setPlayer(null);
        setAccomplishmentFilter(null);
        setEventTypeFilter('all');

        const redirectedId = playerRedirects[id];

        if (redirectedId) {
            navigate(`/player/${redirectedId}`, { replace: true });
            return;
        }

        const controller = new AbortController();

        const fetchPlayerData = async () => {
            try {
                const response = await fetch(`/api/players/${id}`, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error('Player not found');
                }

                const data = await response.json();

                const mostRecentResult = [...(data.results || [])]
                    .filter(result =>
                        [
                            'masters',
                            'seniors',
                            'juniors',
                            'olderseniors',
                            'youngseniors'
                        ].includes(result.division?.toLowerCase())
                    )
                    .sort((a, b) =>
                        parseDate(b.eventDate) - parseDate(a.eventDate)
                    )[0];

                let defaultRankingDivision =
                    mostRecentResult?.division?.toLowerCase() || 'masters';

                if (
                    defaultRankingDivision === 'olderseniors' ||
                    defaultRankingDivision === 'youngseniors'
                ) {
                    defaultRankingDivision = 'seniors';
                }

                setRankingDivision(defaultRankingDivision);
                setRankingEra('allTime');

                setPlayer(data);
            } catch (error) {
                if (error.name !== 'AbortError') {
                    setError(error.message);
                }
            }
        };

        fetchPlayerData();

        return () => controller.abort();
    }, [id, navigate]);

    if (error) {
        return (
            <PlayerProfileContainer theme={theme} className="center-error">
                <h2>No Player Profile Found</h2>
                <br></br>
                <br></br>
                <p className='unknown-player-txt-wdth'>
                    Either <strong>{formattedName} ({playerFlag})</strong> has no Day 2 results in our database, or there's an error with the "player-flag" in the URL, if you believe this to be an error, please contact us at <a href='mailto:ptcglegends@gmail.com' style={{ color: '#1290eb' }}>ptcglegends@gmail.com</a>.
                    <br></br><br></br>
                    <br></br><br></br>
                    <span className='small-text-info'>(NOTE: Even though we've begun to have Day 1 results & decklists available for 2025 events, those players are not integrated into our database if they've not yet had a seperate Day 2 performance, as that would be waaay too much data...)</span>
                </p>
            </PlayerProfileContainer>
        );
    }

    if (!player) {
        return;
    }

    console.log(
        'Events missing dates:',
        player.results.filter(result => !result.eventDate)
    );

    const getResultLP = result =>
        typeof result.legendsPoints === 'number' &&
            Number.isFinite(result.legendsPoints)
            ? result.legendsPoints
            : 0;

    const sortedResults = [...player.results].sort((a, b) => {
        if (sortCriteria === 'lp') {
            return (
                getResultLP(b) - getResultLP(a) ||
                parseDate(b.eventDate) - parseDate(a.eventDate)
            );
        }
        if (sortCriteria === 'date') {
            return parseDate(b.eventDate) - parseDate(a.eventDate);
        }

        if (sortCriteria === 'placement') {
            // Primary: Best placement first
            const placementDiff = a.placement - b.placement;

            if (placementDiff !== 0) {
                return placementDiff;
            }

            // Secondary: Most prestigious event first
            const priorityDiff = getEventPriority(a) - getEventPriority(b);

            if (priorityDiff !== 0) {
                return priorityDiff;
            }

            // Tertiary: Most recent event first
            return parseDate(b.eventDate) - parseDate(a.eventDate);
        }

        return 0;
    });

    const getEventCategory = (result) => {
        const name = result.eventName?.toLowerCase() || '';
        const logo = result.eventLogo || '';

        if (name.includes('retro') || logo.includes('retro')) {
            return 'other';
        }

        if (name.includes('world championship') || logo === ('worlds')) {
            return 'worlds';
        }

        if (name.includes('international') || name.includes('naic') || name.includes('laic') || name.includes('euic') || name.includes('ocic') || logo.includes('internats')) {
            return 'internationals';
        }

        if (
            name.includes('regional') ||
            name.includes('special event') ||
            name.includes('spe') ||
            name.includes('special championship') ||
            name.includes('special championships') ||
            logo.includes('regionals') ||
            logo.includes('speSeries')
        ) {
            return 'regionals';
        }

        return 'other';
    };

    const accomplishmentRows = [
        { label: '1st Place', filter: r => r.placement === 1 },
        { label: '2nd Place', filter: r => r.placement === 2 },
        { label: 'Top 4', filter: r => r.placement >= 3 && r.placement <= 4 },
        { label: 'Top 8', filter: r => r.placement >= 5 && r.placement <= 8 },
        { label: 'Top 16', filter: r => r.placement >= 9 && r.placement <= 16 },
        { label: 'Top 32', filter: r => r.placement >= 17 && r.placement <= 32 },
        { label: 'Top 64+', filter: r => r.placement > 32 },
    ];

    const accomplishmentColumns = [
        { key: 'worlds', label: 'Worlds' },
        { key: 'internationals', label: 'Internationals' },
        { key: 'regionals', label: 'Regionals / SPEs' },
        { key: 'other', label: 'Other Events' },
    ];

    const matchesSelectedDivision = (result) => {
        if (accomplishmentDivision === 'all') return true;

        const division = result.division?.toLowerCase();

        if (accomplishmentDivision === 'seniors') {
            return [
                'seniors',
                'olderseniors',
                'youngseniors'
            ].includes(division);
        }

        return division === accomplishmentDivision;
    };

    const divisionFilteredResults = player.results.filter(
        matchesSelectedDivision
    );

    const playerRankings =
        player.legendsPoints?.[rankingEra]?.[rankingDivision];

    const careerRanking = playerRankings?.career;

    const peakRankings = [
        { key: 'best3', label: 'Best 3' },
        { key: 'best10', label: 'Best 10' },
        { key: 'best20', label: 'Best 20' }
    ];

    const rankingEraLabel = {
        allTime: 'All-Time',
        modern: 'Modern',
        legacy: 'Legacy'
    }[rankingEra];

    const formatLP = points =>
        Number(points ?? 0).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });

    const formatRank = rank =>
        rank > 0
            ? `#${Number(rank).toLocaleString('en-US')}`
            : 'Unranked';

    const accomplishmentSummary = accomplishmentRows.map(row => ({
        ...row,
        counts: accomplishmentColumns.reduce((acc, col) => {
            acc[col.key] = divisionFilteredResults.filter(result =>
                row.filter(result) && getEventCategory(result) === col.key
            ).length;
            return acc;
        }, {})
    }));

    const getEventLink = (eventId) => {
        return `/tournaments/${eventId}`;
    };

    const filteredResults = sortedResults.filter(result => {
        if (!matchesSelectedDivision(result)) {
            return false;
        }

        if (
            eventTypeFilter !== 'all' &&
            getEventPriority(result) !== Number(eventTypeFilter)
        ) {
            return false;
        }

        if (accomplishmentFilter) {
            const selectedRow = accomplishmentRows.find(
                row => row.label === accomplishmentFilter.finish
            );

            return (
                selectedRow?.filter(result) &&
                getEventCategory(result) === accomplishmentFilter.category
            );
        }

        return result.eventId.toLowerCase().includes(searchTerm.toLowerCase());
    });

    const visibleResults = showAllResults || accomplishmentFilter || eventTypeFilter !== 'all'
        ? filteredResults
        : filteredResults.slice(0, 10);

    const filteredTotalLP = filteredResults.reduce(
        (total, result) =>
            total + Math.round(getResultLP(result) * 100),
        0
    ) / 100;

    const visibleTotalLP = visibleResults.reduce(
        (total, result) =>
            total + Math.round(getResultLP(result) * 100),
        0
    ) / 100;

    const handleAccomplishmentClick = (row, col) => {
        setEventTypeFilter('all');
        setAccomplishmentFilter(prev => {
            if (
                prev?.finish === row.label &&
                prev?.category === col.key
            ) {
                return null;
            }

            return {
                finish: row.label,
                category: col.key,
                categoryLabel: col.label
            };
        });
    };

    const clearAccomplishmentFilter = () => {
        setAccomplishmentFilter(null);
        setSearchTerm('');
    };

    const getDivisionAbbreviation = (division) => {
        switch (division.toLowerCase()) {
            case 'masters':
                return '(Ma)';
            case 'seniors':
                return '(Sr)';
            case 'juniors':
                return '(Jr)';
            case 'professors':
                return '(Ma)';
            case 'olderseniors':
                return '(Sr)';
            case 'youngseniors':
                return '(Sr)';
            case 'all':
                return '';
            default:
                return division;
        }
    };

    const isSpecialEvent = (name, flag, eventId) => {
        const specialCases = [
            { name: 'igor costa', flag: 'US', events: ['2012_WORLDS', '2014_WORLDS', '2015_WORLDS'], newFlag: 'PT' },
            { name: 'james cox', flag: 'NL', events: ['2019_WORLDS', '2020_LAIC', '2022_WORLDS'], newFlag: 'AU' }
        ];

        for (const specialCase of specialCases) {
            if (name.toLowerCase() === specialCase.name && flag === specialCase.flag && specialCase.events.includes(eventId)) {
                return specialCase.newFlag;
            }
        }

        return flag;
    };

    return (
        <PlayerProfileContainer theme={theme} className='player-profile-page'>
            <Helmet>
                <title>{formatName(player.name)}</title>
                <meta
                    name='description'
                    content={`All of ${formatName(player.name)}'s documented major results on PTCG Legends.`}
                />
                <meta property='og:title' content="Player Profile" />
                <meta
                    property='og:description'
                    content={`All of ${formatName(player.name)}'s documented major results on PTCG Legends.`}
                />
                {/* <meta property='og:image' content={eventData.thumbnail} /> */}
                {/* <meta
                    property='og:url'
                    content={`https://www.ptcglegends.com/player/${normalizeName(result.playerName)}-${result.playerFlag}`}
                /> */}
                <meta property='og:type' content='website' />
                <meta name='author' content='PTCG Legends' />
                <meta name='twitter:card' content='summary_large_image' />
                <meta name='twitter:title' content="Player Profile" />
                <meta
                    name='twitter:description'
                    content={`All of ${formatName(player.name)}'s documented major results on PTCG Legends.`}
                />
                {/* <meta name='twitter:image' content={eventData.thumbnail} /> */}
            </Helmet>
            <div className='player-results-container meep'>
                {/* <div className='search-input'>
                    <span className="material-symbols-outlined">search</span>
                    <input
                        type="text"
                        className='searcheventsfield'
                        placeholder="Search results..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div> */}
                {/* <div className='completed-n-upcoming'>
                    <div className='bts-in'>
                        <div className="flag-container">
                            <img
                                className='flag-size'
                                src={flags[player.flag]}
                                alt="flag"
                            />
                            <div className="flag-tooltip">
                                {getCountryName(player.flag)}
                            </div>
                        </div>
                        <h1>{formatName(player.name)}</h1>
                    </div>
                </div> */}
                <div className="accomplishments-card">
                    <div className="accomplishments-header">
                        <div className='player-profile-identity'>
                            <div className="flag-container">
                                <img
                                    className='flag-size'
                                    src={flags[player.flag]}
                                    alt="flag"
                                />
                                <div className="flag-tooltip">
                                    {getCountryName(player.flag)}
                                </div>
                            </div>
                            <h1>{formatName(player.name)}</h1>
                        </div>
                        {/* <p>Accomplishment count by event type</p> */}
                        <hr className='show-700-only-acc'></hr>
                        <div className="division-filter">
                            <span>Division</span>
                            <div className="division-filter-buttons">
                                {[
                                    { key: 'all', label: 'All' },
                                    { key: 'masters', label: 'Masters' },
                                    { key: 'seniors', label: 'Seniors' },
                                    { key: 'juniors', label: 'Juniors' },
                                ].map(option => (
                                    <button
                                        key={option.key}
                                        className={accomplishmentDivision === option.key ? 'active' : ''}
                                        onClick={() => {
                                            setAccomplishmentDivision(option.key);
                                            setAccomplishmentFilter(null);
                                        }}
                                    >
                                        {option.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <table className="accomplishments-table">
                        <thead>
                            <tr>
                                <th>Finish</th>
                                {accomplishmentColumns.map(col => (
                                    <th key={col.key}>{col.label}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {accomplishmentSummary.map(row => (
                                <tr key={row.label}>
                                    <td>{row.label}</td>
                                    {accomplishmentColumns.map(col => {
                                        const count = row.counts[col.key];

                                        const isSelected =
                                            accomplishmentFilter?.finish === row.label &&
                                            accomplishmentFilter?.category === col.key;

                                        return (
                                            <td key={col.key}>
                                                {count > 0 ? (
                                                    <button
                                                        type="button"
                                                        className={`accomplishment-count has-count accomplishment-clickable ${isSelected ? 'selected-accomplishment' : ''
                                                            }`}
                                                        onClick={() => handleAccomplishmentClick(row, col)}
                                                        aria-pressed={isSelected}
                                                        title={`View ${row.label} ${col.label} results`}
                                                    >
                                                        {count}
                                                    </button>
                                                ) : (
                                                    <span className="accomplishment-count">
                                                        {count}
                                                    </span>
                                                )}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="profile-lp-card">
                    <div className="profile-lp-header">
                        <h2>
                            <span className="material-symbols-outlined">leaderboard</span>
                            Legends Rankings
                        </h2>
                        <Link to="/players" className="profile-lp-link">
                            <span id='viewrankingstext'>Rankings Homepage</span>
                            <span className="material-symbols-outlined">
                                arrow_forward
                            </span>
                        </Link>
                    </div>

                    <div className="profile-lp-controls">
                        <div className="profile-lp-filter-group">
                            <span className="profile-lp-filter-label">
                                Division
                            </span>

                            <div className="division-filter-buttons">
                                {[
                                    ['all', 'All'],
                                    ['masters', 'Masters'],
                                    ['seniors', 'Seniors'],
                                    ['juniors', 'Juniors']
                                ].map(([key, label]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        className={rankingDivision === key ? 'active' : ''}
                                        onClick={() => setRankingDivision(key)}
                                        aria-pressed={rankingDivision === key}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="profile-lp-filter-group">
                            <span className="profile-lp-filter-label">
                                Era
                            </span>

                            <div className="division-filter-buttons">
                                {[
                                    ['allTime', 'All-Time'],
                                    ['modern', 'Modern'],
                                    ['legacy', 'Legacy']
                                ].map(([key, label]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        className={rankingEra === key ? 'active' : ''}
                                        onClick={() => setRankingEra(key)}
                                        aria-pressed={rankingEra === key}
                                    >
                                        {label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {careerRanking?.rank > 0 ? (
                        <>
                            <div className="profile-lp-career">
                                <div>
                                    <span className="profile-lp-label">
                                        Career Legend Points
                                    </span>

                                    <strong className="profile-lp-points">
                                        {formatLP(careerRanking.points)}
                                    </strong>
                                </div>

                                <div className="profile-lp-career-rank">
                                    <span className="profile-lp-label">
                                        {rankingEraLabel} World Rank
                                    </span>

                                    <strong>
                                        {formatRank(careerRanking.rank)}
                                    </strong>
                                </div>
                            </div>

                            <div className="profile-lp-peak-heading">
                                Peak Performance Rankings
                            </div>

                            <div className="profile-lp-peak-grid">
                                {peakRankings.map(({ key, label }) => {
                                    const ranking = playerRankings?.[key];

                                    return (
                                        <div
                                            key={key}
                                            className="profile-lp-peak-item"
                                        >
                                            <span className="profile-lp-label">
                                                {label}
                                            </span>

                                            <strong>
                                                {formatRank(ranking?.rank)}
                                            </strong>

                                            <span className="profile-lp-peak-points">
                                                {formatLP(ranking?.points)} LP
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    ) : (
                        <div className="profile-lp-unranked">
                            No ranked accomplishments.
                        </div>
                    )}
                </div>
                <div className="player-results-heading">
                    <h2>Tournament Results</h2>
                    <span>
                        {filteredResults.length} recorded results
                    </span>
                </div>
                <div className='sort-buttons player-sort-events-by-btns'>
                    <button
                        className={`chart-button day2btn ${sortCriteria === 'date' ? 'active' : ''}`}
                        onClick={() => setSortCriteria('date')}
                    >
                        Sort by Date
                    </button>
                    <button
                        className={`chart-button day1btn ${sortCriteria === 'placement' ? 'active' : ''}`}
                        onClick={() => setSortCriteria('placement')}
                    >
                        Sort by Placement
                    </button>
                    <button
                        className={`chart-button ${sortCriteria === 'lp' ? 'active' : ''}`}
                        onClick={() => setSortCriteria('lp')}
                    >
                        Sort by LP
                    </button>
                    <select
                        className="player-event-filter"
                        value={eventTypeFilter}
                        onChange={e => {
                            setEventTypeFilter(e.target.value);
                            setAccomplishmentFilter(null);
                        }}
                        aria-label="Filter by Event"
                    >
                        <option value="all">All Events</option>
                        <option value="1">Worlds</option>
                        <option value="2">Internationals</option>
                        <option value="3">Nationals</option>
                        <option value="4">Regionals</option>
                        <option value="5">Special Events</option>
                        <option value="6">Other Events</option>
                    </select>
                </div>
                {accomplishmentFilter && (
                    <div className="active-accomplishment-filter">
                        <div className="accomplishment-filter-description">
                            <strong>
                                {accomplishmentFilter.finish} — {accomplishmentFilter.categoryLabel}
                            </strong>

                            <span>
                                Showing {filteredResults.length} {filteredResults.length === 1 ? 'result' : 'results'}
                            </span>
                        </div>

                        <button
                            type="button"
                            className="clear-accomplishment-filter"
                            onClick={clearAccomplishmentFilter}
                        >
                            <span className="material-symbols-outlined">
                                close
                            </span>
                            Reset
                        </button>
                    </div>
                )}
                <table className='results-table'>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Event</th>
                            <th>Placement</th>
                            <th className="player-result-lp-heading" title="Legend Points">LP</th>
                            <th>Deck</th>
                        </tr>
                    </thead>
                    <tbody>
                        {visibleResults.map((result, index) => (
                            <tr key={index}>
                                <td>{formatDate(result.eventDate)}</td>
                                <td>
                                    <div className='center-content'>
                                        <img src={logos[result.eventLogo]} className='event-type-logo3' alt="Event type" />
                                        <Link className='white-link' to={`${getEventLink(result.eventId, result.eventName)}/${result.division}`}>
                                            <span className="player-event-name-full">
                                                {result.eventName}
                                            </span>
                                            <span className="player-event-name-mobile">
                                                {result.eventName?.replace(/World Championships/gi, 'Worlds')}
                                            </span>
                                        </Link>
                                    </div>
                                </td>
                                <td>
                                    {result.finalBoss ? (
                                        <span
                                            style={{
                                                color: theme.themeName === 'dark'
                                                    ? '#f2ce70'
                                                    : '#957018',
                                                fontWeight: 700,
                                                fontSize: '11px'
                                            }}
                                            title="Final Boss — 2004 World Champion"
                                        >
                                            Final Boss
                                        </span>
                                    ) : (
                                        <span className="player-placement-number">
                                            {getPlacementSuffix(result.placement)}
                                        </span>
                                    )}
                                    <span
                                        className="placement-division-label"
                                        title={{
                                            masters: 'Masters',
                                            seniors: 'Seniors',
                                            juniors: 'Juniors',
                                            professors: 'Professors',
                                            olderSeniors: 'Older Seniors',
                                            youngSeniors: 'Younger Seniors',
                                            all: 'All Divisions'
                                        }[result.division] || result.division}
                                    >
                                        {getDivisionAbbreviation(result.division)
                                            .replace(/[()]/g, '')
                                            .trim()
                                            .toUpperCase()}
                                    </span>
                                </td>
                                <td className="player-result-lp-cell">
                                    <span
                                        className={`player-result-lp ${getResultLP(result) > 0
                                            ? 'has-lp'
                                            : 'no-lp'
                                            }`}
                                        title={
                                            getResultLP(result) > 0
                                                ? `${formatLP(getResultLP(result))} Legend Points earned`
                                                : typeof result.legendsPoints === 'number'
                                                    ? 'No Legend Points awarded'
                                                    : 'Legend Points unavailable'
                                        }
                                    >
                                        {typeof result.legendsPoints === 'number'
                                            ? formatLP(getResultLP(result))
                                            : '—'}
                                    </span>
                                </td>
                                <td>
                                    <div className='player-deck-icons center-content player-profile-sprites'>
                                        {(() => {
                                            const sprite1 = result.sprite1 === 'blank' ? '' : result.sprite1;
                                            const sprite2 = result.sprite2 || '';
                                            const deckLabel = getCustomLabel(
                                                result.eventId,
                                                result.sprite1,
                                                result.sprite2,
                                                result.decklist
                                            );

                                            const isUnknownDeck =
                                                deckLabel === 'blank-hyphen' ||
                                                deckLabel === 'Unknown';

                                            const deckUrl =
                                                deckLabel && result.eventFormat && !isUnknownDeck
                                                    ? `/deck/${encodeURIComponent(deckLabel)}?format=${encodeURIComponent(result.eventFormat)}`
                                                    : null;

                                            const SpriteContent = (
                                                <>
                                                    {sprite1 && (
                                                        <img
                                                            className="sprite"
                                                            src={`/assets/sprites/${sprite1}.png`}
                                                            alt="sprite"
                                                        />
                                                    )}

                                                    {sprite2 && sprite2 !== sprite1 && (
                                                        <img
                                                            className={sprite1 ? 'sprite second-sprite' : 'sprite'}
                                                            src={`/assets/sprites/${sprite2}.png`}
                                                            alt="sprite"
                                                        />
                                                    )}

                                                    {deckLabel && !isUnknownDeck && (
                                                        <div className="deck-tooltip">
                                                            {deckLabel}
                                                        </div>
                                                    )}
                                                </>
                                            );
                                            if (isUnknownDeck) {
                                                return (
                                                    <a className="deck-tooltip-container">
                                                        {SpriteContent}
                                                    </a>
                                                );
                                            }

                                            return deckUrl ? (
                                                <Link to={deckUrl} className="deck-tooltip-container">
                                                    {SpriteContent}
                                                </Link>
                                            ) : (
                                                <div className="deck-tooltip-container">
                                                    {SpriteContent}
                                                </div>
                                            );
                                        })()}
                                        <Link
                                            to={`/tournaments/${result.eventId}/${result.division}/${encodeURIComponent(player.name)}-${isSpecialEvent(player.name, player.flag, result.eventId)}`}
                                            className={result.hasDecklist ? '' : 'no-decklist'}
                                        >
                                            <span className={`material-symbols-outlined ${result.hasDecklist ? '' : 'no-decklist'}`}>format_list_bulleted</span>
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {!accomplishmentFilter &&
                    eventTypeFilter === 'all' &&
                    filteredResults.length > 10 && (
                        <button
                            className="show-results-btn"
                            onClick={() => setShowAllResults(prev => !prev)}
                        >
                            {showAllResults ? 'Show Less Results' : 'Show All Results'}
                        </button>
                    )}

                <div className="player-results-lp-total">
                    <div className="player-results-lp-total-label">
                        <strong>Total Legend Points</strong>

                        <span>
                            {filteredResults.length} matching results
                        </span>

                        {visibleResults.length < filteredResults.length && (
                            <span>
                                {formatLP(visibleTotalLP)} LP from displayed results
                            </span>
                        )}
                    </div>

                    <strong className="player-results-lp-total-value">
                        {formatLP(filteredTotalLP)} LP
                    </strong>
                </div>
            </div>
            <p className="center-me italic playermayhavemore">
                Some official Junior and Senior Division results
                use abbreviated surnames. As such, additional player results may
                be listed separately in our{' '}
                <Link to="/players" style={{ color: 'var(--profile-accent)' }}>
                    player database
                </Link>.
            </p>
        </PlayerProfileContainer>
    );
};

export default PlayerProfile;
