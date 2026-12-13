import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import DisplayPokemonSprites from '../Tournaments/pokemon-sprites';
import { getCustomLabel } from '../Tournaments/pokemon-labels';
import '../css/card.css';
import { isGLCLegal, isExpandedLegal, isStandardLegal, isBannedInGLC } from '../Tools/CardLegality';
import tcgplayerIcon from '../assets/social-media-icons/tcgplayer-logo.png'

const CardViewTheme = styled.div`
    background: ${({ theme }) => theme.body};
    color: ${({ theme }) => theme.text};
    .card-info,
    .card-and-setinfo div {
        background: ${({ theme }) => theme.cardInfoBg};
    }
    .other-versions tr:nth-child(odd) {
        background: ${({ theme }) => theme.otherVers};
    }
    .player-deck-icons a {
        color: ${({ theme }) => theme.text};
    }
    .player-deck-icons a:hover {
        color: #1290eb;
    }
    .spinner {
        border-left-color: ${({ theme }) => theme.spinner};
    }
    .link-to-playerprofile,
    .white-link {
        color: ${({ theme }) => theme.text};
    }
    .link-to-playerprofile:hover,
    .white-link:hover {
        color: #1290eb;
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
`;

const energyIcons = {
    Colorless: '/assets/energy-symbols/colorless.png',
    Grass: '/assets/energy-symbols/grass.png',
    Fire: '/assets/energy-symbols/fire.png',
    Water: '/assets/energy-symbols/water.png',
    Lightning: '/assets/energy-symbols/lightning.png',
    Psychic: '/assets/energy-symbols/psychic.png',
    Fighting: '/assets/energy-symbols/fighting.png',
    Darkness: '/assets/energy-symbols/dark.png',
    Metal: '/assets/energy-symbols/metal.png',
    Fairy: '/assets/energy-symbols/fairy.png',
    Dragon: '/assets/energy-symbols/dragon.png',
    NoCost: '/assets/energy-symbols/deselect-all.png'
};

const normalizeString = (str) => {
    return str?.normalize('NFD').replace(/[\u0300-\u036f]/g, "").toLowerCase();
};

const parseEventDate = (dateStr) => {
    if (!dateStr || typeof dateStr !== 'string') return NaN;

    const monthMap = {
        jan: 0,
        feb: 1,
        mar: 2,
        apr: 3,
        may: 4,
        jun: 5,
        jul: 6,
        aug: 7,
        sep: 8,
        oct: 9,
        nov: 10,
        dec: 11
    };

    const match = dateStr.trim().match(
        /^([a-z]+)\s+(\d{1,2})(?:\s*[-–—]\s*(?:([a-z]+)\s+)?(\d{1,2}))?,\s*(\d{4})$/i
    );

    if (match) {
        const [, startMonthName, startDay, endMonthName, endDay, yearStr] = match;

        const startMonth = monthMap[startMonthName.slice(0, 3).toLowerCase()];
        const endMonth = endMonthName
            ? monthMap[endMonthName.slice(0, 3).toLowerCase()]
            : startMonth;

        let year = Number(yearStr);

        // Account for events spanning two calendar years
        if (endMonth < startMonth) {
            year -= 1;
        }

        return new Date(year, startMonth, Number(startDay)).getTime();
    }

    // Fallback for other date formats
    return new Date(dateStr).getTime();
};

const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    const date = new Date(dateString.replace(/-/g, '/'));
    return date.toLocaleDateString('en-US', options);
};

const normalizeName = (name) => {
    return name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-')
        .replace(/(^-|-$)/g, '');
};

const formatName = (name) => {
    const lowercaseWords = ['de', 'of', 'the', 'van', 'der'];
    const uppercaseWords = ['jw', 'aj', 'dj', 'bj', 'rj', 'cj', 'lj', 'jp', 'kc', 'mj', 'tj', 'cc', 'jj', 'jt', 'jz', 'pj', 'sj', 'pk', 'j.r.', 'ii', 'iii', 'iiii', 'o.s.', 'mk', 'jc'];

    // Define the special case with capital "De"
    const specialCases = {
        'de haes damien': 'De Haes Damien',
        'jamie depamphilis': 'Jamie DePamphilis',
        'der cherng lee': 'Der Cherng Lee',
    };

    // Check for special case match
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

const CardView = () => {
    const { theme } = useTheme();
    const { set, number } = useParams();
    const [cardInfo, setCardInfo] = useState(null);
    const [eventResults, setEventResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isBasicEnergy, setIsBasicEnergy] = useState(false);
    const [showAllVersions, setShowAllVersions] = useState(false);
    const [otherVersions, setOtherVersions] = useState([]);
    const [eventsScanned, setEventsScanned] = useState(false);
    const [cardData, setCardData] = useState({ cardMap: {}, cardNameMap: {} });
    const [viewportWidth, setViewportWidth] = useState(window.innerWidth);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [isStandardLegalAny, setIsStandardLegalAny] = useState(false);
    const [isExpandedLegalAny, setIsExpandedLegalAny] = useState(false);
    const [isGLCLegalAny, setIsGLCLegalAny] = useState(false);
    const [expandedEvents, setExpandedEvents] = useState(new Set());
    const [isRotated, setIsRotated] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setViewportWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const fetchCardData = async () => {
            setLoading(true);
            try {
                const response = await fetch(`/api/cards/${set}/${number}`);
                if (response.ok) {
                    const card = await response.json();
                    setCardInfo(card);
                } else {
                    console.error('Failed to fetch card data');
                }
            } catch (error) {
                console.error('Error fetching card data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCardData();
    }, [set, number]);

    useEffect(() => {
        if (!cardInfo) return;

        const fetchOtherVersions = async () => {
            try {
                const response = await fetch(`/api/cards/searchbyname/${encodeURIComponent(cardInfo.name)}`);
                if (response.ok) {
                    const data = await response.json();

                    const isMatch = (p) => {
                        if (cardInfo.supertype === 'Pokémon') {
                            const typesMatch = arraysEqual(p.types, cardInfo.types);
                            const attacksMatch = compareAttacks(p.attacks, cardInfo.attacks);
                            const weaknessesMatch = compareWeaknesses(p.weaknesses, cardInfo.weaknesses);
                            const resistancesMatch = compareWeaknesses(p.resistances, cardInfo.resistances);
                            const retreatCostMatch = compareRetreatCost(p, cardInfo);
                            const abilitiesMatch = (p.abilities || []).length === (cardInfo.abilities || []).length &&
                                (p.abilities || []).every((ability, index) => {
                                    const otherAbility = (cardInfo.abilities || [])[index];
                                    return (
                                        ability.name === otherAbility.name &&
                                        ability.type === otherAbility.type &&
                                        ability.text === otherAbility.text
                                    );
                                });

                            const ancientTraitMatch = p.ancientTrait?.name === cardInfo.ancientTrait?.name &&
                                p.ancientTrait?.text === cardInfo.ancientTrait?.text;

                            return (
                                p.hp === cardInfo.hp &&
                                typesMatch &&
                                attacksMatch &&
                                weaknessesMatch &&
                                resistancesMatch &&
                                retreatCostMatch &&
                                abilitiesMatch &&
                                ancientTraitMatch &&
                                p.name === cardInfo.name
                            );
                        } else {
                            return (
                                p.name.trim().toLowerCase() === cardInfo.name.trim().toLowerCase() &&
                                p.supertype === cardInfo.supertype
                            );
                        }
                    };

                    const compareRetreatCost = (card1, card2) => {
                        const toVal = (c) => {
                            if (Array.isArray(c?.retreatCost)) return c.retreatCost.length;
                            if (typeof c?.convertedRetreatCost === 'number') return c.convertedRetreatCost;
                            if (typeof c?.retreatCost === 'number') return c.retreatCost;
                            return 0;
                        };
                        return toVal(card1) === toVal(card2);
                    };

                    const compareWeaknesses = (weaknesses1 = [], weaknesses2 = []) => {
                        if (weaknesses1.length !== weaknesses2.length) return false;
                        return weaknesses1.every((weakness, index) => {
                            const otherWeakness = weaknesses2[index];
                            return weakness.type === otherWeakness.type;
                        });
                    };

                    const compareAttacks = (attacks1 = [], attacks2 = []) => {
                        if (attacks1.length !== attacks2.length) return false;
                        return attacks1.every((attack, index) => {
                            const other = attacks2[index];

                            const normCost = c => {
                                if (!c || c.length === 0) return [];
                                if (c.length === 1 && String(c[0]).toLowerCase() === 'free') return [];
                                return c;
                            };

                            const cost1 = normCost(attack.cost);
                            const cost2 = normCost(other.cost);

                            return (
                                attack.name === other.name &&
                                JSON.stringify(cost1) === JSON.stringify(cost2) &&
                                attack.damage === other.damage &&
                                attack.text === other.text
                            );
                        });
                    };

                    const arraysEqual = (arr1 = [], arr2 = []) => {
                        if (!Array.isArray(arr1) || !Array.isArray(arr2)) return false;
                        if (arr1.length !== arr2.length) return false;
                        return arr1.every((val, index) => val === arr2[index]);
                    };

                    const matchingCards = data.filter(isMatch);

                    setOtherVersions(matchingCards);

                    const stdAny =
                        isStandardLegal(cardInfo) ||
                        matchingCards.some(c => isStandardLegal(c));

                    const expAny =
                        isExpandedLegal(cardInfo, { otherVersions: matchingCards }) ||
                        matchingCards.some(c => isExpandedLegal(c, { otherVersions: matchingCards }));

                    const glcAny =
                        isGLCLegal(cardInfo) ||
                        matchingCards.some(c => isGLCLegal(c));

                    setIsStandardLegalAny(stdAny);
                    setIsExpandedLegalAny(expAny);
                    setIsGLCLegalAny(glcAny);

                } else {
                    console.error('Failed to fetch other versions data:', await response.json());
                }
            } catch (error) {
                console.error('Error fetching other versions:', error);
            }
        };

        fetchOtherVersions();
    }, [cardInfo]);

    useEffect(() => {
        const hasOtherArtseses = () => {
        };
        hasOtherArtseses();
    }, [otherVersions]);

    useEffect(() => {
        if (!cardInfo) return;

        // // Skip for Basic Energy
        // if (cardInfo.supertype === "Energy" && cardInfo.subtypes?.includes("Basic")) {
        //     setIsBasicEnergy(true);
        //     setLoading(false);
        //     setEventsScanned(true);
        //     return;
        // }

        setLoading(true);
        setEventsScanned(false);

        const prints = [{ set, number }];

        // 2) Add every other version of the same card
        otherVersions
            .filter(v => v.setAbbrev !== set || v.number !== number)
            .forEach(v => {
                prints.push({ set: v.setAbbrev, number: v.number });
            });

        // 3) Fetch all in parallel, flatten, sort by date, and set
        Promise.all(
            prints.map(({ set, number }) =>
                fetch(`/api/cardDecklists?set=${set}&number=${number}`)
                    .then(r => r.json())
                    .then(json => json.occurrences || [])
                    .catch(() => [])
            )
        )
            .then(arraysOfOcc => {
                const allOcc = arraysOfOcc.flat()

                // ═══════ dedupe by event+division+player+decklist ═══════
                const seen = new Set()
                const uniqueOcc = allOcc.filter(o => {
                    // if you have a decklist.label field in o, include it here
                    const key = [
                        o.eventId,
                        o.division,
                        o.playerName,
                        o.flag,
                        o.decklist?.label || ''
                    ].join('||')
                    if (seen.has(key)) return false
                    seen.add(key)
                    return true
                })
                uniqueOcc.sort(
                    (a, b) =>
                        (parseEventDate(b.eventDate) || 0) -
                        (parseEventDate(a.eventDate) || 0)
                );
                setEventResults(uniqueOcc)
            })
            .catch(err => console.error("Error fetching card decklists:", err))
            .finally(() => {
                setLoading(false)
                setEventsScanned(true)
            })
    }, [cardInfo, set, number, otherVersions]);  // ← include otherVersions

    const toggleEventExpansion = (eventId) => {
        setExpandedEvents(prev => ({
            ...prev,
            [eventId]: !prev[eventId],
        }));
    };

    const otherVersionsToShow = otherVersions.filter(otherCard =>
        otherCard.setAbbrev !== cardInfo.setAbbrev || otherCard.number !== cardInfo.number
    );
    const showOtherVersions = otherVersionsToShow.length > 0 && (cardInfo.supertype === 'Pokémon' || cardInfo.supertype === 'Trainer' || cardInfo.supertype === 'Energy');
    const displayedOtherVersions = showAllVersions
        ? otherVersionsToShow.sort((a, b) => new Date(b.set.releaseDate) - new Date(a.set.releaseDate))
        : otherVersionsToShow.sort((a, b) => new Date(b.set.releaseDate) - new Date(a.set.releaseDate)).slice(0, 5);

    if (!cardInfo) {
        // return <div>Card not found</div>;
        return <div></div>;
    }

    const isPromoSet = cardInfo.set.name.toLowerCase().includes('promo');

    // const skipNumberTypes = [
    //     'Grass','Fire','Water','Lightning',
    //     'Psychic','Fighting','Darkness','Metal','Fairy'
    // ];

    const renderEnergyIcons = (cost) => {
        if (!cost || cost.length === 0 || cost.some(c => String(c).toLowerCase() === 'free')) {
            return <img src={energyIcons.NoCost} alt="No Cost" className="energy-icon" />;
        }
        return cost.map((type, index) => (
            <img key={index} src={energyIcons[type]} alt={type} className="energy-icon" />
        ));
    };

    const getPlacementSuffix = (number) => {
        const j = number % 10;
        const k = number % 100;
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
            <>
                {number}
                <sup className='sup'>{suffix}</sup>
            </>
        );
    };

    const handleImageClick = () => {
        if (viewportWidth >= 600) {
            setIsFullScreen(!isFullScreen);
        }
    };

    const getEventLink = (eventId) => {
        return `/tournaments/${eventId}`;
    };

    const isBasicEnergyCard =
        cardInfo.supertype === 'Energy' &&
        Array.isArray(cardInfo.subtypes) &&
        cardInfo.subtypes.includes('Basic');

    // const displayedEventResults = showAllResults ? eventResults : eventResults.slice(0, 5);
    const eventClusters = Object.entries(
        eventResults.reduce((acc, r) => {
            acc[r.eventId] = acc[r.eventId] || [];
            acc[r.eventId].push(r);
            return acc;
        }, {})
    )
        // 2) sort clusters by date
        .sort((a, b) =>
            (parseEventDate(b[1][0].eventDate) || 0) -
            (parseEventDate(a[1][0].eventDate) || 0)
        );
    // 3) pick how many clusters to show
    const displayedClusters = eventClusters

    const TCGPLAYER_AFFILIATE_BASE = 'https://partner.tcgplayer.com/PTCG_Legends';

    function buildTcgplayerCardSearchUrl(card) {
        const query = [
            card?.name,
            card?.set?.name || card?.setName,
            card?.number
        ]
            .filter(Boolean)
            .join(' ')
            .trim();

        const landingUrl = new URL('https://www.tcgplayer.com/search/all/product');
        landingUrl.searchParams.set('q', query);
        landingUrl.searchParams.set('view', 'grid');

        const affiliateBase = TCGPLAYER_AFFILIATE_BASE.startsWith('http')
            ? TCGPLAYER_AFFILIATE_BASE
            : `https://${TCGPLAYER_AFFILIATE_BASE}`;

        const affiliateUrl = new URL(affiliateBase);
        affiliateUrl.searchParams.set('u', landingUrl.toString());

        return affiliateUrl.toString();
    }

    return (
        <CardViewTheme className='center column-align justcardviewonly' theme={theme}>
            <Helmet>
                <title>{`${cardInfo.name} ${cardInfo.setAbbrev} ${cardInfo.number}`}</title>
                <meta name="description" content={`Pokémon card info on ${cardInfo.name} from ${cardInfo.set.name}, including every deck the card's been played in and more.`} />
                <meta property="og:title" content="PTCG Legends" />
                <meta property="og:description" content={`Pokémon card info on ${cardInfo.name} from ${cardInfo.set.name}, including every deck the card's been played in and more.`} />
                <meta property='og:image' content={cardInfo.images.small} />
                <meta property="og:url" content={`https://www.ptcglegends.com/card/${cardInfo.setAbbrev}/${cardInfo.number}`} />
                <meta property="og:type" content="website" />
                <meta name="author" content="PTCG Legends" />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="PTCG Legends" />
                <meta name="twitter:description" content={`Pokémon card info on ${cardInfo.name} from ${cardInfo.set.name}, including every deck the card's been played in and more.`} />
                <meta name="twitter:image" content={cardInfo.images.small} />
            </Helmet>
            <div className='card-view' style={{ position: 'relative' }}>
                {cardInfo.images.large && (
                    <div
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            backgroundImage: viewportWidth > 600 ? `url(${cardInfo.images.large})` : 'none',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'center 17%',
                            backgroundSize: '120%',
                            borderRadius: '10px',
                            opacity: 0.3,
                            zIndex: 0,
                            filter: 'blur(5px)',
                        }}
                    ></div>
                )}
                <div className='card-data-all'>
                    <div className='card-and-setinfo'>
                        <img
                            className={`the-card-img${isFullScreen ? ' full-screen' : ''}${isRotated ? ' rotated' : ''}`}
                            src={cardInfo.images.large}
                            alt={cardInfo.name}
                            onClick={handleImageClick}
                            style={{ cursor: viewportWidth >= 600 ? 'zoom-in' : 'auto' }}
                        />
                        {['BREAK', 'LEGEND'].some(st => cardInfo.subtypes?.includes(st)) && (
                            <button
                                type="button"
                                className="rotate-button"
                                onClick={e => {
                                    e.stopPropagation();
                                    setIsRotated(prev => !prev);
                                }}
                            >
                                Rotate&nbsp;<span className="material-symbols-outlined">forward_media</span>
                            </button>
                        )}
                        {cardInfo.set && (
                            <div>
                                <img className='cardview-setlogo' src={cardInfo.set.images.logo} alt={`${cardInfo.set.name} logo`} />
                                <p className='show-ninefifty'>
                                    <Link to={`/cards/${cardInfo.setAbbrev}`}>{cardInfo.set.name}</Link>
                                    <span className='align-center'>
                                        {cardInfo.set && cardInfo.set.images && cardInfo.set.images.symbol && (
                                            <img
                                                className='cardview-setsymbol'
                                                src={cardInfo.set.images.symbol}
                                                alt={`${cardInfo.set.images.symbol} logo`}
                                            />
                                        )}
                                        &nbsp;
                                        <span className='italic'>{cardInfo.number}/{cardInfo.set.printedTotal}</span>
                                    </span>
                                    {!isPromoSet && cardInfo.set.releaseDate && (
                                        <span><span style={{ fontWeight: 600 }}>Release:</span> {formatDate(cardInfo.set.releaseDate)}</span>
                                    )}
                                </p>
                            </div>
                        )}
                        <div className='card-view-tcgp-db-btn-row'>
                            <Link
                                to={`/deckbuilder#deck=${encodeURIComponent(
                                    JSON.stringify([
                                        {
                                            set: cardInfo.setAbbrev,
                                            number: cardInfo.number,
                                            count: 1
                                        }
                                    ])
                                )}`}
                                className="open-in-deckbuilder-btn cardview-db-open-btn-only"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Open in Deck Builder
                            </Link>
                            <a
                                href={buildTcgplayerCardSearchUrl(cardInfo)}
                                target="_blank"
                                rel="noopener noreferrer sponsored"
                                className="cardvi-only-tcp"
                            >
                                <img
                                    src={tcgplayerIcon}
                                    alt="TCGplayer"
                                    className="cardvi-only-tcp-icon"
                                />
                                &nbsp;Buy on TCGplayer
                            </a>
                        </div>
                    </div>
                    <div className='card-info'>
                        <p className="card-name-view">
                            <strong>
                                {cardInfo.name.replace('★', '').trim()}
                                {cardInfo.name.includes('★') && (
                                    <img
                                        src="/assets/energy-symbols/gold-star.png"
                                        alt="★"
                                        className="star-icon"
                                    />
                                )}
                            </strong>
                        </p>
                        <hr className='blue-hr'></hr>
                        {cardInfo.supertype && (
                            <p className='marginthree'>
                                {cardInfo.supertype}
                                {cardInfo.subtypes && cardInfo.subtypes.length > 0 && (
                                    ` • ${cardInfo.subtypes
                                        .map(st => st === 'Star' ? 'Gold Star' : st)
                                        .join(' • ')
                                    }`
                                )}
                            </p>
                        )}
                        <div className='one-row marginthree'>
                            {cardInfo.types && <p>{cardInfo.types.join(', ')}</p>}
                            {cardInfo.hp && <p>&nbsp;•&nbsp;{cardInfo.hp}<span className='shrink'> HP</span></p>}
                        </div>
                        {cardInfo.evolvesFrom && (
                            <p className='marginthree'>
                                {cardInfo.subtypes && cardInfo.subtypes.includes('Level-Up') ? 'Levels up from' : 'Evolves from'} {cardInfo.evolvesFrom}
                            </p>
                        )}
                        {!
                            (cardInfo.supertype === 'Energy' &&
                                Array.isArray(cardInfo.subtypes) &&
                                cardInfo.subtypes.includes('Basic')
                            ) && <hr className='small-grey-hr' />
                        }
                        {cardInfo.ancientTrait && (
                            <div className='attack-ability'>
                                <ul>
                                    <strong>{cardInfo.ancientTrait.name}:</strong> {cardInfo.ancientTrait.text}
                                </ul>
                            </div>
                        )}
                        {cardInfo.abilities && (
                            <div className='attack-ability'>
                                <ul>
                                    {cardInfo.abilities.map((ability, index) => (
                                        <li key={index}>
                                            <strong>
                                                <span className={ability.type === 'Poké-Body' ? 'green' : 'red'}>
                                                    {ability.type}:
                                                </span>
                                                &nbsp;{ability.name}
                                            </strong>
                                            <br />
                                            {ability.text}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {cardInfo.attacks && (
                            <div className='attack-ability'>
                                <ul>
                                    {cardInfo.attacks.map((attack, index) => (
                                        <li key={index}>
                                            {renderEnergyIcons(attack.cost)}
                                            <strong>&nbsp;{attack.name}</strong>&nbsp;&nbsp;&nbsp;{attack.damage}
                                            <br />
                                            {attack.text}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {cardInfo.supertype === 'Pokémon' && (
                            <>
                                {cardInfo.rules && (
                                    <div className='attack-ability rules-text'>
                                        <hr className='small-grey-hr' />
                                        <ul>
                                            {cardInfo.rules.map((rule, index) => (
                                                <li key={index}>{rule}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </>
                        )}
                        {cardInfo.supertype === 'Trainer' && (
                            <div className='trainer-details'>
                                <ul>
                                    {cardInfo.rules && cardInfo.rules.map((rule, index) => (
                                        <li key={index}>{rule}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {cardInfo.supertype === 'Energy' && (
                            <div className='trainer-details'>
                                <ul>
                                    {cardInfo.rules && cardInfo.rules.map((rule, index) => (
                                        <li key={index}>{rule}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {cardInfo.supertype === 'Pokémon' && (
                            <hr className='blue-hr'></hr>
                        )}
                        {cardInfo.supertype === 'Pokémon' && (
                            <div className='weakness-row'>
                                <p>Weakness:&nbsp;</p>
                                <ul>
                                    {cardInfo.weaknesses && cardInfo.weaknesses.length > 0 ? (
                                        cardInfo.weaknesses.map((weakness, index) => (
                                            <li key={index}>&nbsp;{weakness.type} {weakness.value}</li>
                                        ))
                                    ) : (
                                        <li className='grey'>--</li>
                                    )}
                                </ul>
                            </div>
                        )}
                        {cardInfo.supertype === 'Pokémon' && (
                            <div className='weakness-row'>
                                <p>Resistance:&nbsp;</p>
                                <ul>
                                    {cardInfo.resistances && cardInfo.resistances.length > 0 ? (
                                        cardInfo.resistances.map((resistance, index) => (
                                            <li key={index}>&nbsp;{resistance.type} {resistance.value}</li>
                                        ))
                                    ) : (
                                        <li className='grey'>--</li>
                                    )}
                                </ul>
                            </div>
                        )}
                        {cardInfo.supertype === 'Pokémon' && (
                            <p>Retreat Cost: &nbsp;{cardInfo.convertedRetreatCost || 0}</p>
                        )}
                        {!
                            (cardInfo.supertype === 'Energy' &&
                                Array.isArray(cardInfo.subtypes) &&
                                cardInfo.subtypes.includes('Basic')
                            ) && <hr className='small-grey-hr' />
                        }
                        {cardInfo.rarity && <p className='marginthree'>Rarity: {cardInfo.rarity}</p>}
                        {cardInfo.artist && <p>Illustrator: <span className='italic'>{cardInfo.artist}</span></p>}
                        <hr className='blue-hr'></hr>
                        {!isBasicEnergy && (
                            <>
                                <p className='marginthree'>Modern Legality:</p>
                                {cardInfo.regulationMark && (
                                    <p className='marginthree smaller-than-others'>Regulation Mark: {cardInfo.regulationMark}</p>
                                )}
                                <div className='legality-checks'>
                                    <p>
                                        Standard: {
                                            isBasicEnergyCard
                                                ? <span className="material-symbols-outlined legality-mark" style={{ color: 'rgb(110, 207, 110)' }}>check</span>
                                                : (isStandardLegal(cardInfo) || isStandardLegalAny)
                                                    ? <span className="material-symbols-outlined legality-mark" style={{ color: 'rgb(110, 207, 110)' }}>check</span>
                                                    : <span className="material-symbols-outlined" style={{ color: 'rgb(237, 91, 91)' }}>close</span>
                                        }
                                    </p>
                                    <p>
                                        Expanded: {
                                            isBasicEnergyCard
                                                ? <span className="material-symbols-outlined legality-mark" style={{ color: 'rgb(110, 207, 110)' }}>check</span>
                                                : (isExpandedLegal(cardInfo) || isExpandedLegalAny)
                                                    ? <span className="material-symbols-outlined legality-mark" style={{ color: 'rgb(110, 207, 110)' }}>check</span>
                                                    : <span className="material-symbols-outlined" style={{ color: 'rgb(237, 91, 91)' }}>close</span>
                                        }
                                    </p>
                                    <p>
                                        GLC:{' '}
                                        {isBannedInGLC(cardInfo) ? (
                                            <>
                                                <span className="material-symbols-outlined" style={{ color: 'rgb(237, 91, 91)' }}>
                                                    close
                                                </span>
                                                <span style={{ color: 'rgb(237, 91, 91)' }}>
                                                    <p>(Banned)</p>
                                                </span>
                                            </>
                                        ) : isBasicEnergyCard ? (
                                            <span className="material-symbols-outlined legality-mark" style={{ color: 'rgb(110, 207, 110)' }}>
                                                check
                                            </span>
                                        ) : (isGLCLegal(cardInfo) || isGLCLegalAny) ? (
                                            <span className="material-symbols-outlined legality-mark" style={{ color: 'rgb(110, 207, 110)' }}>
                                                check
                                            </span>
                                        ) : (
                                            <span className="material-symbols-outlined" style={{ color: 'rgb(237, 91, 91)' }}>
                                                close
                                            </span>
                                        )}
                                    </p>
                                </div>
                                <div className='show-cardinfo-on-small'>
                                    <hr className='small-grey-hr'></hr>
                                    <div>
                                        <img className='cardview-setlogo' src={cardInfo.set.images.logo} alt={`${cardInfo.set.name} logo`} />
                                        <p className='show-ninefifty'>
                                            <Link to={`/cards/${cardInfo.setAbbrev}`}>{cardInfo.set.name}</Link>
                                            <span className='align-center'>
                                                <img className='cardview-setsymbol' src={cardInfo.set.images.symbol} alt={`${cardInfo.set.images.symbol} logo`} />
                                                &nbsp;
                                                <span className='italic'>{cardInfo.number}/{cardInfo.set.printedTotal}</span>
                                            </span>
                                            Released {cardInfo.set && formatDate(cardInfo.set.releaseDate)}
                                        </p>
                                    </div>
                                </div>
                                <hr className='blue-hr'></hr>
                                {showOtherVersions && (
                                    <div>
                                        <p>Other Prints:</p>
                                        <table className='other-versions'>
                                            <tbody>
                                                {displayedOtherVersions.map((otherCard, index) => (
                                                    <tr key={index}>
                                                        <td className='card-art-td'>
                                                            <Link to={`/card/${otherCard.setAbbrev}/${otherCard.number}`}>
                                                                <img
                                                                    src={otherCard.images.small}
                                                                    alt={otherCard.name}
                                                                    className={
                                                                        otherCard.supertype === 'Energy'
                                                                            ? 'cropped-energycard-art-td'
                                                                            : 'cropped-imagecard-art-td'
                                                                    }
                                                                />
                                                            </Link>
                                                        </td>
                                                        <td className='linktoother'>
                                                            <Link to={`/card/${otherCard.setAbbrev}/${otherCard.number}`}>
                                                                {otherCard.set.name}
                                                            </Link>
                                                        </td>
                                                        <td>#{otherCard.number}</td>
                                                        <td>{otherCard.set && formatDate(otherCard.set.releaseDate)}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                        {otherVersionsToShow.length > 5 && (
                                            <button onClick={() => setShowAllVersions(!showAllVersions)} className='showmoreversions-diffprints'>
                                                {showAllVersions ? (
                                                    <>
                                                        See Less <span className="material-symbols-outlined">keyboard_arrow_up</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        See More <span className="material-symbols-outlined">keyboard_arrow_down</span>
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                    <div className='card-view-tcgp-db-btn-row-mobile-only'>
                        <Link
                            to={`/deckbuilder#deck=${encodeURIComponent(
                                JSON.stringify([
                                    {
                                        set: cardInfo.setAbbrev,
                                        number: cardInfo.number,
                                        count: 1
                                    }
                                ])
                            )}`}
                            className="open-in-deckbuilder-btn cardview-db-open-btn-only"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Open in Deck Builder
                        </Link>
                        <a
                            href={buildTcgplayerCardSearchUrl(cardInfo)}
                            target="_blank"
                            rel="noopener noreferrer sponsored"
                            className="cardvi-only-tcp"
                        >
                            <img
                                src={tcgplayerIcon}
                                alt="TCGplayer"
                                className="cardvi-only-tcp-icon"
                            />
                            &nbsp;Buy on TCGplayer
                        </a>
                    </div>
                </div>
            </div>
            <div className="event-results-cardview marginbottom">
                {loading && !eventsScanned ? (
                    <div className="spinner margintop"></div>
                ) : eventResults.length > 0 ? (
                    <>
                        <p className="decks-that-contain">
                            Decklists that feature <span style={{ color: '#1290eb' }}>{cardInfo.name}</span>
                        </p>
                        <p className="ordered-by-most-recent">
                            (Ordered by most recent event appearance - Day 1 decklists from modern events are not integrated into our database.)
                        </p>
                        <table className="cards-specific-results">
                            <thead>
                                <tr>
                                    <th style={{ width: '1%' }}>Place</th>
                                    <th style={{ width: '1%' }}>Player</th>
                                    <th style={{ width: '1%' }}>Division</th>
                                    <th style={{ width: '1%' }}></th>
                                    <th style={{ width: '1%' }}>Decklist</th>
                                </tr>
                            </thead>
                            {displayedClusters.map(([eventId, results]) => {
                                const sortedResults = results.sort((a, b) => {
                                    const order = { masters: 0, seniors: 1, juniors: 2, all: 3 };
                                    const d = order[a.division] - order[b.division];
                                    return d !== 0 ? d : a.placement - b.placement;
                                });

                                const isExpanded = !!expandedEvents[eventId];
                                const rowsToShow = isExpanded
                                    ? sortedResults
                                    : sortedResults.slice(0, 5);

                                const { eventName, eventDate, eventFormat } = sortedResults[0];

                                return (
                                    <tbody key={eventId} className="event-cluster-body">
                                        <tr className="event-separator">
                                            <td colSpan="5">
                                                <Link
                                                    className="event-separator-content"
                                                    to={`/tournaments/${eventId}${eventId === '2002_WORLDS' || /* … */ false
                                                        ? '/seniors'
                                                        : eventId.toLowerCase().includes('retro')
                                                            ? '/all'
                                                            : ''
                                                        }`}
                                                >
                                                    <strong>
                                                        {eventName}</strong><span style={{ opacity: 0.5 }}>
                                                        &nbsp;-&nbsp;
                                                        {new Date(parseEventDate(eventDate)).toLocaleDateString('en-US', {
                                                            month: 'short',
                                                            day: 'numeric',
                                                            year: 'numeric'
                                                        })}
                                                        &nbsp;
                                                        ({eventFormat})
                                                    </span>
                                                </Link>
                                            </td>
                                        </tr>

                                        {rowsToShow.map((result, idx) => (
                                            <tr key={idx}>
                                                {result.division !== 'decksbyera' ? (
                                                    <>
                                                        <td>{getPlacementSuffix(result.placement)}</td>
                                                        <td>
                                                            <Link
                                                                className="link-to-playerprofile"
                                                                to={`/player/${normalizeName(
                                                                    result.playerName
                                                                )}-${result.flag}`}
                                                            >
                                                                {formatName(result.playerName)}
                                                            </Link>
                                                        </td>
                                                        <td>
                                                            <span style={{ opacity: 0.4 }}>{formatName(result.division)}</span>
                                                        </td>
                                                        <td></td>
                                                    </>
                                                ) : (
                                                    <>
                                                        <td></td>
                                                        <td>{result.playerLabel}</td>
                                                        <td></td>
                                                        <td></td>
                                                    </>
                                                )}
                                                <td className="player-deck-icons pushright">
                                                    {(() => {
                                                        const sprite1 = result.sprite1 === 'blank' ? '' : result.sprite1;
                                                        const sprite2 = result.sprite2 === 'hyphen' ? '' : result.sprite2;
                                                        const deckLabel = getCustomLabel(eventId, result.sprite1, result.sprite2);
                                                        const deckUrl =
                                                            deckLabel && eventFormat
                                                                ? `/deck/${encodeURIComponent(deckLabel)}?format=${encodeURIComponent(eventFormat)}`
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
                                                                {deckLabel && (
                                                                    <div className="deck-tooltip">
                                                                        {deckLabel}
                                                                    </div>
                                                                )}
                                                            </>
                                                        );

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
                                                        to={
                                                            eventId.includes('FEATURED')
                                                                ? `/tournaments/${eventId}/decksbyera/${encodeURIComponent(
                                                                    result.decklist.label
                                                                )}`
                                                                : `/tournaments/${eventId}/${result.division}/${encodeURIComponent(
                                                                    result.playerName
                                                                )}-${encodeURIComponent(result.flag)}`
                                                        }
                                                    >
                                                        <span className="material-symbols-outlined">
                                                            format_list_bulleted
                                                        </span>
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}

                                        {sortedResults.length > 5 && (
                                            <td colSpan="5" style={{ textAlign: 'center' }}>
                                                <a
                                                    className="showmoreversions"
                                                    onClick={() => toggleEventExpansion(eventId)}
                                                >
                                                    {isExpanded ? (
                                                        <>
                                                            See less{' '}
                                                            <span className="material-symbols-outlined">
                                                                keyboard_arrow_up
                                                            </span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            Expand {sortedResults.length} more results from this event{' '}
                                                            <span className="material-symbols-outlined expand-more-results">
                                                                keyboard_arrow_down
                                                            </span>
                                                        </>
                                                    )}
                                                </a>
                                            </td>
                                        )}
                                    </tbody>
                                );
                            })}
                        </table>
                    </>
                ) : cardInfo.name.toLowerCase().includes('magikarp') ? (
                    <p className="margintop" style={{ textAlign: 'center' }}>
                        <br />
                        Looks like the Pokédex was right, this Pokémon is utterly useless.
                        It's not in a single deck in our database...
                    </p>
                ) : (
                    <p className="margintop" style={{ textAlign: 'center' }}>
                        Looks like this card isn't featured in any of our documented decks, yet.
                        <br />
                        <br />
                        <span className='italic' style={{ fontSize: '10px' }}>(Day 1 decklists from modern events are not integrated into our database.)</span>
                    </p>
                )}
                <br />
                <p className='margintop smaller-txt' style={{ textAlign: 'center' }}>Have a list featuring {cardInfo.name} that we should know about? Send it in to <a style={{ color: '#1290eb' }} href="mailto:ptcglegends@gmail.com">ptcglegends@gmail.com</a> for review.</p>
            </div>
            {isFullScreen && viewportWidth >= 600 && (
                <div className="fullscreen-overlay" onClick={handleImageClick}>
                    <img
                        className={
                            `fullscreen-image` +
                            (cardInfo.subtypes?.includes('BREAK') ? ' rotated' : '')
                        }
                        src={cardInfo.images.large}
                        alt={cardInfo.name}
                    />
                </div>
            )}
        </CardViewTheme>
    );
};

export default CardView;
