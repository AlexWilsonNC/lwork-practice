import React, { useEffect, useState, useMemo, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import '../css/player-directory.css';
import {
    flags,
    countryNames,
    regions,
    playerCountryDropdown
} from '../Tools/flags';

const PlayerListContainer = styled.div`
    background: var(--players-body);
    color: var(--players-text);

    --players-body: ${({ theme }) =>
        theme.themeName === 'dark' ? theme.body : '#f7f8fa'};

    --players-text: ${({ theme }) =>
        theme.themeName === 'dark' ? theme.text : '#24282e'};

    --players-panel: ${({ theme }) =>
        theme.themeName === 'dark' ? '#303741' : '#e5eaf0'};

    --players-card: ${({ theme }) =>
        theme.themeName === 'dark' ? '#303741' : '#ffffff'};

    --players-border: ${({ theme }) =>
        theme.themeName === 'dark' ? '#414b58' : '#d3dce5'};

    --players-input: ${({ theme }) =>
        theme.themeName === 'dark' ? '#343b45' : '#ffffff'};

    --players-input-border: ${({ theme }) =>
        theme.themeName === 'dark' ? '#596777' : '#b9c8d6'};

    --players-accent: ${({ theme }) =>
        theme.themeName === 'dark' ? '#79c5ff' : '#1679c5'};

    --players-muted: ${({ theme }) =>
        theme.themeName === 'dark' ? '#b6c4d3' : '#586777'};

    --players-row: ${({ theme }) =>
        theme.themeName === 'dark' ? '#303741' : '#e5eaf0'};

    --players-hover: ${({ theme }) =>
        theme.themeName === 'dark' ? '#394e63' : '#d7e8f7'};

    --players-shadow: ${({ theme }) =>
        theme.themeName === 'dark'
            ? 'rgba(0, 0, 0, 0.15)'
            : 'rgba(30, 55, 80, 0.07)'};

    color-scheme: ${({ theme }) =>
        theme.themeName === 'dark' ? 'dark' : 'light'};
`;

const getCountryName = (code) => {
    return countryNames[code] || 'Unknown';
};

const formatName = (name) => {
    const lowercaseWords = [
        'de', 'of', 'the', 'van', 'der'
    ];

    const uppercaseWords = [
        'jw', 'aj', 'dj', 'bj', 'rj', 'cj',
        'lj', 'jp', 'kc', 'mj', 'tt', 'tj',
        'cc', 'jj', 'jt', 'jz', 'pj', 'sj',
        'pk', 'j.r.', 'ii', 'iii', 'iiii',
        'o.s.', 'mk', 'jc'
    ];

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
                            if (
                                lowercaseWords.includes(
                                    subPart.toLowerCase()
                                )
                            ) {
                                return subPart.toLowerCase();
                            }

                            if (
                                uppercaseWords.includes(
                                    subPart.toLowerCase()
                                )
                            ) {
                                return subPart.toUpperCase();
                            }

                            if (subPart.startsWith('mc')) {
                                return (
                                    subPart.charAt(0).toUpperCase() +
                                    'c' +
                                    subPart.charAt(2).toUpperCase() +
                                    subPart.slice(3)
                                );
                            }

                            return (
                                subPart.charAt(0).toUpperCase() +
                                subPart.slice(1)
                            );
                        })
                        .join("'")
                )
                .join('-')
        )
        .join(' ');
};

const getResultsCount = (player) =>
    player.resultsCount ?? player.results?.length ?? 0;

const PlayerFlag = ({ flag }) => {
    if (!flags[flag]) return null;

    return (
        <span className="pd-flag-container">
            <img
                className="pd-flag"
                src={flags[flag]}
                alt={getCountryName(flag)}
            />

            <span className="pd-flag-tooltip">
                {getCountryName(flag)}
            </span>
        </span>
    );
};


const rankingsCache = new Map();
const LP_PAGE_SIZE = 100;
const LP_FILTERS_STORAGE_KEY = 'ptcg-legends-ranking-filters';

const defaultRankingFilters = {
    era: 'allTime',
    season: 'all',
    division: 'masters',
    method: 'career',
    region: '',
    country: '',
    search: '',
    page: 1
};

const getSavedRankingFilters = () => {
    try {
        const saved = sessionStorage.getItem(
            LP_FILTERS_STORAGE_KEY
        );

        return {
            ...defaultRankingFilters,
            ...(saved ? JSON.parse(saved) : {})
        };
    } catch {
        return { ...defaultRankingFilters };
    }
};

const formatLP = points =>
    Number(points).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

const normalizePlayerSearch = value =>
    String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();

const LegendsRankings = () => {

    const [savedFilters] = useState(getSavedRankingFilters);

    const [era, setEra] = useState(savedFilters.era);
    const [season, setSeason] = useState(savedFilters.season);
    const [division, setDivision] = useState(savedFilters.division);
    const [method, setMethod] = useState(savedFilters.method);

    const [region, setRegion] = useState(savedFilters.region);
    const [country, setCountry] = useState(savedFilters.country);
    const [search, setSearch] = useState(savedFilters.search);

    const [page, setPage] = useState(savedFilters.page);

    const [rankings, setRankings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [retry, setRetry] = useState(0);

    const resultsRef = useRef(null);

    const datasetKey = `${season === 'all' ? era : season}-${division}`;

    useEffect(() => {
        try {
            sessionStorage.setItem(
                LP_FILTERS_STORAGE_KEY,
                JSON.stringify({
                    era,
                    season,
                    division,
                    method,
                    region,
                    country,
                    search,
                    page
                })
            );
        } catch {
            // Rankings remain functional if storage is unavailable.
        }
    }, [
        era,
        season,
        division,
        method,
        region,
        country,
        search,
        page
    ]);

    const seasonOptions = Array.from(
        { length: 2027 - 2000 + 1 },
        (_, index) => String(2027 - index)
    );

    const eraOptions = [
        ['allTime', 'All-Time'],
        ['modern', 'Modern'],
        ['legacy', 'Legacy']
    ];

    const divisionOptions = [
        ['all', 'All Divisions'],
        ['masters', 'Masters'],
        ['seniors', 'Seniors'],
        ['juniors', 'Juniors']
    ];

    const divisionDescriptions = {
        all: 'Rankings based on combined accomplishments across all divisions throughout a player’s competitive career.',
        masters: 'Rankings based exclusively on accomplishments earned in the Masters Division.',
        seniors: 'Rankings based exclusively on accomplishments earned in the Seniors Division.',
        juniors: 'Rankings based exclusively on accomplishments earned in the Juniors Division.'
    };

    useEffect(() => {

        const controller = new AbortController();

        setError('');

        if (rankingsCache.has(datasetKey)) {
            setRankings(
                rankingsCache.get(datasetKey)
            );

            setLoading(false);
            return;
        }

        setRankings([]);
        setLoading(true);

        const loadRankings = async () => {
            try {
                const response = await fetch(
                    `/legends-rankings/${datasetKey}.json`,
                    {
                        signal: controller.signal
                    }
                );

                if (!response.ok) {
                    throw new Error(
                        'Unable to load rankings'
                    );
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error(
                        'Invalid ranking data'
                    );
                }

                if (!controller.signal.aborted) {
                    if (rankingsCache.size >= 6) {
                        const oldestKey =
                            rankingsCache.keys().next().value;

                        rankingsCache.delete(oldestKey);
                    }

                    rankingsCache.set(
                        datasetKey,
                        data
                    );

                    setRankings(data);
                }

            } catch (error) {

                if (!controller.signal.aborted) {
                    console.error(error);

                    setError(
                        'The Legends Player Rankings are currently unavailable.'
                    );
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        };

        loadRankings();

        return () => controller.abort();

    }, [datasetKey, retry]);

    const sortedRankings = useMemo(() => {
        return rankings
            .filter(player =>
                player.rankings?.[method]?.rank > 0
            )
            .map(player => ({
                id: player.id,
                name: player.name,
                flag: player.flag,

                ...player.rankings[method],

                searchName:
                    normalizePlayerSearch(player.name)
            }))
            .sort((a, b) =>
                a.rank - b.rank ||
                a.name.localeCompare(b.name) ||
                a.id.localeCompare(b.id)
            );
    }, [rankings, method]);

    const filteredRankings = useMemo(() => {
        const query = normalizePlayerSearch(search);
        return sortedRankings.filter(player => {

            if (
                region &&
                !regions[region]?.includes(player.flag)
            ) {
                return false;
            }

            if (
                country &&
                player.flag !== country
            ) {
                return false;
            }

            if (
                query &&
                !player.searchName.includes(query)
            ) {
                return false;
            }

            return true;
        });

    }, [
        sortedRankings,
        region,
        country,
        search
    ]);

    const countryCodes = useMemo(() => {
        const representedCountries = new Set(
            sortedRankings
                .map(player => player.flag)
                .filter(code =>
                    code &&
                    Object.prototype.hasOwnProperty.call(
                        playerCountryDropdown,
                        code
                    )
                )
        );

        return Array.from(representedCountries)
            .filter(code =>
                !region ||
                regions[region]?.includes(code)
            )
            .sort((a, b) =>
                playerCountryDropdown[a].localeCompare(
                    playerCountryDropdown[b]
                )
            );

    }, [sortedRankings, region]);

    useEffect(() => {
        if (
            loading ||
            error ||
            rankingsCache.get(datasetKey) !== rankings
        ) {
            return;
        }

        if (country && !countryCodes.includes(country)) {
            setCountry('');
            setPage(1);
        }
    }, [
        country,
        countryCodes,
        loading,
        error,
        rankings,
        datasetKey
    ]);

    const totalPlayers = filteredRankings.length;

    const totalPages = Math.max(
        1,
        Math.ceil(totalPlayers / LP_PAGE_SIZE)
    );

    const currentPage = Math.min(
        page,
        totalPages
    );

    const startIndex =
        (currentPage - 1) * LP_PAGE_SIZE;

    const pagePlayers = filteredRankings.slice(
        startIndex,
        startIndex + LP_PAGE_SIZE
    );

    const showFeatured =
        currentPage === 1 &&
        !search.trim() &&
        !region &&
        !country;

    const featuredPlayers = showFeatured
        ? pagePlayers.slice(0, 3)
        : [];

    const tablePlayers = showFeatured
        ? pagePlayers.slice(3)
        : pagePlayers;

    const changeFilter = (setter, value) => {
        setter(value);
        setPage(1);
    };

    const changeSeason = value => {
        setSeason(value);

        if (value !== 'all') {
            setEra(
                Number(value) >= 2017
                    ? 'modern'
                    : 'legacy'
            );
        }

        setPage(1);
    };

    const changeEra = value => {
        setEra(value);
        setSeason('all');
        setPage(1);
    };

    const changeRegion = value => {

        setRegion(value);

        if (
            country &&
            value &&
            !regions[value]?.includes(country)
        ) {
            setCountry('');
        }

        setPage(1);
    };

    const changePage = nextPage => {

        if (
            nextPage < 1 ||
            nextPage > totalPages
        ) {
            return;
        }
        setPage(nextPage);
        resultsRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    };

    const resetFilters = () => {
        setEra('allTime');
        setSeason('all');
        setDivision('masters');
        setMethod('career');
        setRegion('');
        setCountry('');
        setSearch('');
        setPage(1);
    };

    const visiblePages = [
        ...new Set([
            1,
            ...Array.from(
                { length: 5 },
                (_, i) => currentPage + i - 2
            ).filter(number =>
                number >= 1 &&
                number <= totalPages
            ),
            totalPages
        ])
    ].sort((a, b) => a - b);

    const eraLabel =
        season !== 'all'
            ? season
            : eraOptions.find(
                option => option[0] === era
            )?.[1];

    const divisionLabel =
        divisionOptions.find(
            option => option[0] === division
        )?.[1];

    const methodLabel =
        method === 'career'
            ? season === 'all'
                ? 'Career Rankings'
                : 'Season Rankings'
            : `Best ${method.slice(4)} Rankings`;

    return (
        <div className="lp-rankings">
            <section className="pd-search-section">
                <div className="pd-eyebrow">
                    Pokémon Trading Card Game
                </div>
                <h1>Player Rankings</h1>
                <div className="lp-segmented">
                    {eraOptions.map(([value, label]) => (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={era === value}
                            className={
                                era === value ? 'active' : ''
                            }
                            onClick={() => changeEra(value)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
                <div className="lp-segmented lp-divisions">
                    {divisionOptions.map(([value, label]) => (
                        <button
                            key={value}
                            type="button"
                            aria-pressed={division === value}
                            className={
                                division === value
                                    ? 'active'
                                    : ''
                            }
                            onClick={() =>
                                changeFilter(
                                    setDivision,
                                    value
                                )
                            }
                        >
                            {label}
                        </button>
                    ))}
                </div>

                <p className="lp-division-description">
                    {divisionDescriptions[division]}
                </p>

                <div className="pd-search-box">
                    <span className="material-symbols-outlined">
                        search
                    </span>
                    <input
                        type="text"
                        aria-label="Search ranked players"
                        placeholder="Search ranked players..."
                        value={search}
                        onChange={e =>
                            changeFilter(
                                setSearch,
                                e.target.value
                            )
                        }
                    />

                    {search && (
                        <button
                            type="button"
                            className="pd-clear-search"
                            aria-label="Clear search"
                            onClick={() =>
                                changeFilter(setSearch, '')
                            }
                        >
                            <span className="material-symbols-outlined">
                                close
                            </span>
                        </button>
                    )}
                </div>

                <div className="lp-filters">
                    <select
                        aria-label="Ranking method"
                        value={method}
                        onChange={e =>
                            changeFilter(
                                setMethod,
                                e.target.value
                            )
                        }
                    >
                        <option value="career">
                            {season === 'all'
                                ? 'Career Points'
                                : 'Season Points'}
                        </option>

                        <option value="best3">
                            Peak Performance — Best 3
                        </option>

                        <option value="best10">
                            Peak Performance — Best 10
                        </option>

                        <option value="best20">
                            Peak Performance — Best 20
                        </option>
                    </select>

                    <select
                        aria-label="Filter rankings by competitive season"
                        value={season}
                        onChange={e => changeSeason(e.target.value)}
                    >
                        <option value="all">All Seasons</option>

                        {seasonOptions.map(year => (
                            <option key={year} value={year}>
                                {year} Season
                            </option>
                        ))}
                    </select>

                    <select
                        aria-label="Filter rankings by region"
                        value={region}
                        onChange={e =>
                            changeRegion(e.target.value)
                        }
                    >
                        <option value="">All Regions</option>
                        <option value="NA">North America</option>
                        <option value="LA">Latin America</option>
                        <option value="EU">Europe</option>
                        <option value="OC">Oceania</option>
                        <option value="AP">Asia-Pacific</option>
                        <option value="MS">
                            Middle East / South Africa
                        </option>
                    </select>

                    <select
                        aria-label="Filter rankings by country"
                        value={country}
                        onChange={e =>
                            changeFilter(
                                setCountry,
                                e.target.value
                            )
                        }
                    >
                        <option value="">All Countries</option>

                        {countryCodes.map(code => (
                            <option
                                key={code}
                                value={code}
                            >
                                {playerCountryDropdown[code]}
                            </option>
                        ))}
                    </select>

                    <button
                        type="button"
                        className="pd-reset-btn"
                        onClick={resetFilters}
                    >
                        <span className="material-symbols-outlined">
                            restart_alt
                        </span>

                        Reset
                    </button>

                </div>

            </section>

            <section
                className="pd-results-section lp-results"
                ref={resultsRef}
            >

                <div className="pd-results-heading">

                    <div>
                        <h2>
                            {eraLabel} {methodLabel}
                        </h2>

                        <p>
                            {divisionLabel}
                            {method === 'career'
                                ? ' '
                                : ` · Player's Best ${method.slice(4)} results`}
                        </p>
                    </div>

                    {!loading && !error && (
                        <div className="pd-result-count">
                            {totalPlayers.toLocaleString('en-US')}
                            {' '}ranked players
                        </div>
                    )}

                </div>

                <div className="lp-explanation">
                    <Link to="/articles/legend-points">
                        <span className='meepers'>How Legend Points work</span>
                        <span
                            className="material-symbols-outlined"
                            aria-hidden="true"
                        >
                            arrow_forward
                        </span>
                    </Link>
                </div>

                {loading ? (

                    <div className="pd-loading">
                        <div className="pd-spinner" />
                        <span>Loading Legends Rankings...</span>
                    </div>

                ) : error ? (

                    <div className="pd-empty-state">
                        <span className="material-symbols-outlined">
                            error_outline
                        </span>

                        <h3>Unable to load rankings</h3>

                        <p>{error}</p>

                        <button
                            type="button"
                            onClick={() =>
                                setRetry(value => value + 1)
                            }
                        >
                            Try again
                        </button>
                    </div>

                ) : totalPlayers === 0 ? (

                    <div className="pd-empty-state">
                        <span className="material-symbols-outlined">
                            person_search
                        </span>

                        <h3>No ranked players found</h3>

                        <p>
                            Try a different name or adjust
                            your ranking filters.
                        </p>

                        <button
                            type="button"
                            onClick={resetFilters}
                        >
                            Reset filters
                        </button>
                    </div>

                ) : (

                    <>
                        {featuredPlayers.length > 0 && (
                            <div className="pd-featured-grid">
                                {featuredPlayers.map((player, index) => (
                                    <Link
                                        key={player.id}
                                        to={`/player/${player.id}`}
                                        className={`pd-featured-card pd-rank-${index + 1}`}
                                    >

                                        <div className="pd-featured-top">

                                            <span className="pd-featured-rank">
                                                <span>#</span>
                                                {player.rank}
                                            </span>

                                            <PlayerFlag flag={player.flag} />

                                        </div>

                                        <div className="pd-featured-name">
                                            {formatName(player.name)}
                                        </div>

                                        <div className="pd-featured-country">
                                            {getCountryName(player.flag)}
                                        </div>

                                        <div className="pd-featured-bottom">

                                            <div className="pd-featured-stat">
                                                <strong>
                                                    {formatLP(player.points)}
                                                </strong>

                                                <span>Legend Points</span>
                                            </div>

                                            <span className="material-symbols-outlined pd-featured-arrow">
                                                arrow_forward
                                            </span>

                                        </div>

                                    </Link>

                                ))}

                            </div>

                        )}

                        <div className="lp-page-count">
                            Showing{' '}
                            {(startIndex + 1).toLocaleString('en-US')}
                            {' – '}
                            {(startIndex + pagePlayers.length)
                                .toLocaleString('en-US')}
                            {' of '}
                            {totalPlayers.toLocaleString('en-US')}
                            {' players'}
                        </div>

                        {tablePlayers.length > 0 && (

                            <table className="pd-player-table lp-table">

                                <thead>
                                    <tr>
                                        <th scope="col">#</th>
                                        <th scope="col">Player</th>

                                        <th
                                            scope="col"
                                            title="Points-earning results counted in this ranking"
                                        >
                                            Results
                                        </th>

                                        <th scope="col">
                                            LP
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {tablePlayers.map(player => (

                                        <tr key={player.id}>

                                            <td className="pd-table-rank">
                                                {player.rank.toLocaleString('en-US')}
                                            </td>

                                            <td>
                                                <Link
                                                    to={`/player/${player.id}`}
                                                    className="pd-player-link"
                                                >
                                                    <PlayerFlag
                                                        flag={player.flag}
                                                    />

                                                    <span>
                                                        {formatName(player.name)}
                                                    </span>
                                                </Link>
                                            </td>

                                            <td className="pd-table-count">
                                                {player.resultsCount
                                                    .toLocaleString('en-US')}
                                            </td>

                                            <td className="lp-points">
                                                {formatLP(player.points)}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        )}

                        {totalPages > 1 && (
                            <div className="lp-pagination">
                                <button
                                    type="button"
                                    disabled={currentPage === 1}
                                    onClick={() => changePage(1)}
                                >
                                    First
                                </button>
                                <button
                                    type="button"
                                    aria-label="Previous page"
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        changePage(currentPage - 1)
                                    }
                                >
                                    <span className="material-symbols-outlined">
                                        chevron_left
                                    </span>
                                </button>

                                {visiblePages.map((number, index) => (

                                    <React.Fragment key={number}>

                                        {index > 0 &&
                                            number - visiblePages[index - 1] > 1 && (
                                                <span>…</span>
                                            )}

                                        <button
                                            type="button"
                                            aria-current={
                                                number === currentPage
                                                    ? 'page'
                                                    : undefined
                                            }
                                            className={
                                                number === currentPage
                                                    ? 'active'
                                                    : ''
                                            }
                                            onClick={() =>
                                                changePage(number)
                                            }
                                        >
                                            {number}
                                        </button>

                                    </React.Fragment>

                                ))}

                                <button
                                    type="button"
                                    aria-label="Next page"
                                    disabled={currentPage === totalPages}
                                    onClick={() =>
                                        changePage(currentPage + 1)
                                    }
                                >
                                    <span className="material-symbols-outlined">
                                        chevron_right
                                    </span>
                                </button>

                                <button
                                    type="button"
                                    disabled={currentPage === totalPages}
                                    onClick={() =>
                                        changePage(totalPages)
                                    }
                                >
                                    Last
                                </button>

                                <div className="lp-pagination-info">
                                    Page {currentPage.toLocaleString('en-US')}
                                    {' of '}
                                    {totalPages.toLocaleString('en-US')}
                                </div>

                            </div>

                        )}

                    </>

                )}

            </section>

        </div>
    );
};

const Players = () => {
    const { theme } = useTheme();

    const [activeTab, setActiveTab] =
        useState('rankings');

    const [players, setPlayers] = useState([]);
    const [topPlayers, setTopPlayers] = useState([]);

    const [sortOrder, setSortOrder] = useState('desc');
    const [sortType, setSortType] = useState('results');

    const [regionFilter, setRegionFilter] = useState('');
    const [countryFilter, setCountryFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    const [loading, setLoading] = useState(false);
    const [topLoading, setTopLoading] = useState(true);

    const [searchError, setSearchError] = useState('');
    const [topError, setTopError] = useState('');

    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [filtersOpen, setFiltersOpen] = useState(false);

    const limit = 50;
    const trimmedSearch = searchTerm.trim();

    const hasSearch = Boolean(
        trimmedSearch || countryFilter
    );

    const isDefaultView =
        !hasSearch &&
        !regionFilter &&
        sortType === 'results' &&
        sortOrder === 'desc';

    const hasActiveFilters =
        Boolean(regionFilter || countryFilter) ||
        sortType !== 'results' ||
        sortOrder !== 'desc';

    useEffect(() => {

        if (activeTab !== 'directory') {
            return;
        }

        const controller = new AbortController();

        const fetchTopPlayers = async () => {
            try {
                setTopLoading(true);
                setTopError('');

                const response = await fetch(
                    '/top-players.json',
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error('Unable to load top players');
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error('Invalid leaderboard data');
                }

                if (!controller.signal.aborted) {
                    setTopPlayers(data);
                }
            } catch (error) {
                if (
                    error.name !== 'AbortError' &&
                    !controller.signal.aborted
                ) {
                    setTopError(
                        'The player leaderboard is currently unavailable.'
                    );

                    console.error(error);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setTopLoading(false);
                }
            }
        };

        fetchTopPlayers();

        return () => controller.abort();
    }, [activeTab]);

    useEffect(() => {
        if (activeTab !== 'directory') {
            return;
        }

        setSearchError('');

        if (!trimmedSearch && !countryFilter) {
            setPlayers([]);
            setTotalPages(1);
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        setLoading(true);

        const timeout = setTimeout(async () => {
            try {
                const params = new URLSearchParams({
                    page: String(page),
                    limit: String(limit),
                    sortType,
                    sortOrder,
                    q: trimmedSearch,
                    country: countryFilter || ''
                });

                const response = await fetch(
                    `/api/players?${params.toString()}`,
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error('Unable to search players');
                }

                const json = await response.json();

                if (!controller.signal.aborted) {
                    setPlayers(
                        (json.items || []).filter(player =>
                            player.name &&
                            player.name.trim() !== '--'
                        )
                    );

                    setTotalPages(json.totalPages || 1);
                }
            } catch (error) {
                if (
                    error.name !== 'AbortError' &&
                    !controller.signal.aborted
                ) {
                    setSearchError(
                        'Unable to load players. Please try again.'
                    );

                    setPlayers([]);
                    setTotalPages(1);

                    console.error(error);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, trimmedSearch ? 350 : 0);

        return () => {
            clearTimeout(timeout);
            controller.abort();
        };
    }, [
        activeTab,
        page,
        limit,
        sortType,
        sortOrder,
        trimmedSearch,
        countryFilter
    ]);

    const sortedCountryCodes = Object.keys(
        playerCountryDropdown
    )
        .filter(countryCode =>
            !regionFilter ||
            regions[regionFilter]?.includes(countryCode)
        )
        .sort((a, b) =>
            playerCountryDropdown[a].localeCompare(
                playerCountryDropdown[b]
            )
        );

    const displayedPlayers = hasSearch
        ? players
        : topPlayers;

    const filteredPlayers = displayedPlayers.filter(player => {
        const isRegionMatch = regionFilter
            ? regions[regionFilter]?.includes(player.flag)
            : true;

        const isCountryMatch = countryFilter
            ? player.flag === countryFilter
            : true;

        const isSearchMatch = trimmedSearch
            ? player.name
                .toLowerCase()
                .includes(trimmedSearch.toLowerCase())
            : true;

        return (
            isRegionMatch &&
            isCountryMatch &&
            isSearchMatch
        );
    });

    const sortedPlayers = [...filteredPlayers].sort((a, b) => {
        if (sortType === 'name') {
            return sortOrder === 'asc'
                ? a.name.localeCompare(b.name)
                : b.name.localeCompare(a.name);
        }

        const difference =
            getResultsCount(a) - getResultsCount(b);

        return (
            (sortOrder === 'asc' ? difference : -difference) ||
            a.name.localeCompare(b.name) ||
            a.id.localeCompare(b.id)
        );
    });

    const featuredPlayers = isDefaultView
        ? sortedPlayers.slice(0, 3)
        : [];

    const tablePlayers = isDefaultView
        ? sortedPlayers.slice(3)
        : sortedPlayers;

    const isLoading = hasSearch ? loading : topLoading;
    const currentError = hasSearch ? searchError : topError;

    const resetFilters = () => {
        setRegionFilter('');
        setCountryFilter('');
        setSortType('results');
        setSortOrder('desc');
        setSearchTerm('');
        setPage(1);
    };

    const changeRegion = (value) => {
        setRegionFilter(value);

        if (
            countryFilter &&
            value &&
            !regions[value]?.includes(countryFilter)
        ) {
            setCountryFilter('');
        }

        setPage(1);
    };

    const changeSort = (value) => {
        const [type, order] = value.split('-');

        setSortType(type);
        setSortOrder(order);
        setPage(1);
    };

    const changePage = (nextPage) => {
        if (nextPage < 1 || nextPage > totalPages) {
            return;
        }

        setPage(nextPage);
    };

    return (
        <PlayerListContainer
            theme={theme}
            className="player-directory"
        >
            <Helmet>
                <title>
                    {activeTab === 'rankings'
                        ? 'Legends Rankings – Pokémon TCG Player Rankings | PTCG Legends'
                        : 'Pokémon TCG Player Directory | PTCG Legends'}
                </title>

                <meta
                    name="description"
                    content={
                        activeTab === 'rankings'
                            ? 'Explore all-time Pokémon TCG player rankings across every era and age division. Discover the greatest players in history through Legend Points (LP).'
                            : 'Search competitive Pokémon TCG players from around the world. Explore tournament results, decklists, championship victories and career accomplishments.'
                    }
                />

                <link
                    rel="canonical"
                    href="https://www.ptcglegends.com/players"
                />

                <meta
                    property="og:title"
                    content="Legends Rankings – Pokémon TCG Player Rankings"
                />

                <meta
                    property="og:description"
                    content="Who are the greatest Pokémon TCG players of all time? Explore historical player rankings, career accomplishments and peak performances through Legend Points."
                />

                <meta
                    property="og:url"
                    content="https://www.ptcglegends.com/players"
                />

                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="PTCG Legends" />
                <meta property="og:locale" content="en_US" />

                <meta name="author" content="PTCG Legends" />
                <meta name="robots" content="index, follow" />

                <meta
                    name="twitter:card"
                    content="summary"
                />

                <meta
                    name="twitter:title"
                    content="Legends Rankings – Pokémon TCG Player Rankings"
                />

                <meta
                    name="twitter:description"
                    content="Discover the greatest Pokémon TCG players of all time through the Legends Player Rankings and Legend Points (LP)."
                />
            </Helmet>

            <main className="pd-container">

                <nav
                    className="lp-view-tabs"
                    aria-label="Players page views"
                >

                    <button
                        type="button"
                        aria-pressed={activeTab === 'rankings'}
                        className={
                            activeTab === 'rankings'
                                ? 'active'
                                : ''
                        }
                        onClick={() =>
                            setActiveTab('rankings')
                        }
                    >
                        <span className="material-symbols-outlined">
                            leaderboard
                        </span>

                        Player Rankings
                    </button>

                    <button
                        type="button"
                        aria-pressed={activeTab === 'directory'}
                        className={
                            activeTab === 'directory'
                                ? 'active'
                                : ''
                        }
                        onClick={() =>
                            setActiveTab('directory')
                        }
                    >
                        <span className="material-symbols-outlined">
                            group
                        </span>

                        Player Directory
                    </button>

                </nav>

                {activeTab === 'rankings' ? (

                    <LegendsRankings />

                ) : (

                    <>
                        <section className="pd-search-section">

                            <div className="pd-eyebrow">
                                Pokémon Trading Card Game
                            </div>

                            <h1>Find a Player</h1>

                            <p className="pd-description">
                                Explore competitive Pokémon TCG players,
                                tournament results and career accomplishments
                                from around the world.
                            </p>

                            <div className="pd-search-box">
                                <span
                                    className="material-symbols-outlined"
                                    aria-hidden="true"
                                >
                                    search
                                </span>

                                <input
                                    type="text"
                                    aria-label="Search players by name"
                                    placeholder="Search by player name..."
                                    value={searchTerm}
                                    onChange={e => {
                                        setSearchTerm(e.target.value);
                                        setPage(1);
                                    }}
                                />

                                {searchTerm && (
                                    <button
                                        type="button"
                                        className="pd-clear-search"
                                        aria-label="Clear search"
                                        onClick={() => {
                                            setSearchTerm('');
                                            setPage(1);
                                        }}
                                    >
                                        <span className="material-symbols-outlined">
                                            close
                                        </span>
                                    </button>
                                )}
                            </div>
                            <button
                                type="button"
                                className="pd-mobile-filters"
                                aria-expanded={filtersOpen}
                                aria-controls="pd-filters"
                                onClick={() =>
                                    setFiltersOpen(prev => !prev)
                                }
                            >
                                <span className="material-symbols-outlined">
                                    tune
                                </span>

                                Filters

                                {hasActiveFilters && (
                                    <span className="pd-filter-dot" />
                                )}

                                <span className="material-symbols-outlined pd-filter-chevron">
                                    {filtersOpen
                                        ? 'expand_less'
                                        : 'expand_more'}
                                </span>
                            </button>
                            <div
                                id="pd-filters"
                                className={`pd-filters ${filtersOpen ? 'pd-filters-open' : ''
                                    }`}
                            >
                                <select
                                    aria-label="Filter by region"
                                    value={regionFilter}
                                    onChange={e =>
                                        changeRegion(e.target.value)
                                    }
                                >
                                    <option value="">All Regions</option>
                                    <option value="NA">North America</option>
                                    <option value="LA">Latin America</option>
                                    <option value="EU">Europe</option>
                                    <option value="OC">Oceania</option>
                                    <option value="AP">Asia-Pacific</option>
                                    <option value="MS">
                                        Middle East / South Africa
                                    </option>
                                </select>

                                <select
                                    aria-label="Filter by country"
                                    value={countryFilter}
                                    onChange={e => {
                                        setCountryFilter(e.target.value);
                                        setPage(1);
                                    }}
                                >
                                    <option value="">All Countries</option>

                                    {sortedCountryCodes.map(countryCode => (
                                        <option
                                            key={countryCode}
                                            value={countryCode}
                                        >
                                            {playerCountryDropdown[countryCode]}
                                        </option>
                                    ))}
                                </select>

                                <select
                                    aria-label="Sort players"
                                    value={`${sortType}-${sortOrder}`}
                                    onChange={e =>
                                        changeSort(e.target.value)
                                    }
                                >
                                    <option value="results-desc">
                                        Most Results
                                    </option>

                                    <option value="results-asc">
                                        Fewest Results
                                    </option>

                                    <option value="name-asc">
                                        Name: A – Z
                                    </option>

                                    <option value="name-desc">
                                        Name: Z – A
                                    </option>
                                </select>

                                <button
                                    type="button"
                                    className="pd-reset-btn"
                                    onClick={resetFilters}
                                >
                                    <span className="material-symbols-outlined">
                                        restart_alt
                                    </span>

                                    Reset
                                </button>
                            </div>
                        </section>
                        <section className="pd-results-section">
                            <div className="pd-results-heading">
                                <div>
                                    <h2>
                                        {isDefaultView
                                            ? 'Most Recorded Results'
                                            : hasSearch
                                                ? 'Player Search Results'
                                                : 'Top Players'}
                                    </h2>
                                    <p>
                                        {isDefaultView
                                            ? 'Across all documented tournaments and eras.'
                                            : hasSearch
                                                ? 'Select a player to explore their tournament history.'
                                                : 'Showing players from the top 25 leaderboard.'}
                                    </p>
                                </div>

                                {!isLoading && !currentError && (
                                    <div className="pd-result-count">
                                        {isDefaultView
                                            ? `Top ${sortedPlayers.length} players`
                                            : `${sortedPlayers.length} players shown`}
                                    </div>
                                )}
                            </div>

                            {regionFilter && (
                                <p className="pd-filter-note">
                                    {hasSearch
                                        ? 'Region filtering applies to the current page of results.'
                                        : 'Region filtering applies to the top 25 leaderboard. Select a country to search the full database.'}
                                </p>
                            )}

                            {isLoading ? (
                                <div className="pd-loading">
                                    <div className="pd-spinner" />
                                    <span>Loading players...</span>
                                </div>
                            ) : currentError ? (
                                <div className="pd-empty-state">
                                    <span className="material-symbols-outlined">
                                        error_outline
                                    </span>

                                    <h3>Unable to load players</h3>

                                    <p>{currentError}</p>
                                </div>
                            ) : sortedPlayers.length === 0 ? (
                                <div className="pd-empty-state">
                                    <span className="material-symbols-outlined">
                                        person_search
                                    </span>

                                    <h3>No players found</h3>

                                    <p>
                                        Try a different name or adjust your filters.
                                    </p>

                                    <button
                                        type="button"
                                        onClick={resetFilters}
                                    >
                                        Reset filters
                                    </button>
                                </div>
                            ) : (
                                <>
                                    {featuredPlayers.length > 0 && (
                                        <div className="pd-featured-grid">
                                            {featuredPlayers.map((player, index) => (
                                                <Link
                                                    key={player.id}

                                                    to={`/player/${player.id}`}
                                                    className={`pd-featured-card pd-rank-${index + 1}`}
                                                >
                                                    <div className="pd-featured-top">
                                                        <span className="pd-featured-rank">
                                                            <span>#</span>
                                                            {index + 1}
                                                        </span>

                                                        <PlayerFlag flag={player.flag} />
                                                    </div>

                                                    <div className="pd-featured-name">
                                                        {formatName(player.name)}
                                                    </div>

                                                    <div className="pd-featured-country">
                                                        {getCountryName(player.flag)}
                                                    </div>

                                                    <div className="pd-featured-bottom">
                                                        <div className="pd-featured-stat">
                                                            <strong>
                                                                {getResultsCount(player)
                                                                    .toLocaleString('en-US')}
                                                            </strong>

                                                            <span>Recorded results</span>
                                                        </div>

                                                        <span className="material-symbols-outlined pd-featured-arrow">
                                                            arrow_forward
                                                        </span>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                    {tablePlayers.length > 0 && (
                                        <table className="pd-player-table">
                                            <thead>
                                                <tr>
                                                    <th scope="col">#</th>
                                                    <th scope="col">Player</th>
                                                    <th scope="col">Results</th>
                                                    <th
                                                        scope="col"
                                                        aria-label="View profile"
                                                    />
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {tablePlayers.map((player, index) => (
                                                    <tr key={player.id}>
                                                        <td className="pd-table-rank">
                                                            {isDefaultView
                                                                ? index + featuredPlayers.length + 1
                                                                : (hasSearch
                                                                    ? (page - 1) * limit
                                                                    : 0) + index + 1}
                                                        </td>

                                                        <td>
                                                            <Link
                                                                to={`/player/${player.id}`}
                                                                className="pd-player-link"
                                                            >
                                                                <PlayerFlag
                                                                    flag={player.flag}
                                                                />

                                                                <span>
                                                                    {formatName(player.name)}
                                                                </span>
                                                            </Link>
                                                        </td>

                                                        <td className="pd-table-count">
                                                            {getResultsCount(player)
                                                                .toLocaleString('en-US')}
                                                        </td>

                                                        <td>
                                                            <Link
                                                                to={`/player/${player.id}`}
                                                                className="pd-profile-link"
                                                                aria-label={`View ${formatName(player.name)}'s profile`}
                                                            >
                                                                <span className="material-symbols-outlined">
                                                                    chevron_right
                                                                </span>
                                                            </Link>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    )}
                                </>
                            )}
                            {hasSearch &&
                                !isLoading &&
                                !currentError &&
                                totalPages > 1 && (
                                    <div className="pd-pagination">
                                        <button
                                            type="button"
                                            disabled={page === 1}
                                            onClick={() =>
                                                changePage(page - 1)
                                            }
                                        >
                                            <span className="material-symbols-outlined">
                                                chevron_left
                                            </span>

                                            Previous
                                        </button>

                                        <span>
                                            Page {page} of {totalPages}
                                        </span>

                                        <button
                                            type="button"
                                            disabled={page >= totalPages}
                                            onClick={() =>
                                                changePage(page + 1)
                                            }
                                        >
                                            Next

                                            <span className="material-symbols-outlined">
                                                chevron_right
                                            </span>
                                        </button>
                                    </div>
                                )}
                        </section>
                    </>
                )}
            </main>
        </PlayerListContainer>
    );
};

export default Players;