import React, { useEffect, useState } from 'react';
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

const Players = () => {
    const { theme } = useTheme();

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

    // Load the lightweight static leaderboard.
    useEffect(() => {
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
    }, []);

    // Only query MongoDB when searching or selecting a country.
    useEffect(() => {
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
                <title>Players | PTCG Legends</title>

                <meta
                    name="description"
                    content="Explore competitive Pokémon TCG players, tournament results and career accomplishments from across all eras."
                />

                <meta
                    property="og:title"
                    content="Players | PTCG Legends"
                />

                <meta
                    property="og:description"
                    content="Search competitive Pokémon TCG players and explore their tournament histories."
                />

                <meta
                    property="og:url"
                    content="https://www.ptcglegends.com/players"
                />

                <meta
                    property="og:type"
                    content="website"
                />

                <meta
                    name="author"
                    content="PTCG Legends"
                />

                <meta
                    name="twitter:card"
                    content="summary_large_image"
                />

                <meta
                    name="twitter:title"
                    content="Players | PTCG Legends"
                />
            </Helmet>

            <main className="pd-container">

                {/* Search section */}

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

                    {/* Mobile filter reveal */}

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

                    {/* Compact filters */}

                    <div
                        id="pd-filters"
                        className={`pd-filters ${
                            filtersOpen ? 'pd-filters-open' : ''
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

                {/* Player results */}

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
                            {/* Featured top three */}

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

                            {/* Player table */}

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

                    {/* Search pagination */}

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

            </main>
        </PlayerListContainer>
    );
};

export default Players;