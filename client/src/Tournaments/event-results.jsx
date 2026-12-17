import React from 'react';
import { Link } from 'react-router-dom';
import DisplayPokemonSprites from './pokemon-sprites';
import styled from 'styled-components';

import { flags, countryNames } from '../Tools/flags';
import { getCustomLabel } from './pokemon-labels';

const OlResults = styled.ol`
    .player-deck-icons a {
        color: ${({ theme }) => theme.text};
    }
    .player-deck-icons a:hover {
        color: #1290eb;
    }
    .link-to-playerprofile {
        color: ${({ theme }) => theme.text};
    }
    .link-to-playerprofile:hover {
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
        left: 35%;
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
.final-boss-result {
    margin-bottom: 35px;
}
`;

const getCountryName = (code) => {
    return countryNames[code] || 'Unknown';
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

export const displayResults = (players, eventId, division, customPlacement, eventFormat) => {

    const explicitPlacementEvents = [
        '2022_LONDON_OPEN',
        '2019_DC_OPEN',
        '2021_PLAYERS_CUP_IV',
        '2021_PLAYERS_CUP_III',
        '2021_PLAYERS_CUP_II',
        '2021_PLAYERS_CUP_I',
        '2020_PLAYERS_CUP_INVITATIONAL'
    ];
    const usesExplicitPlacement = explicitPlacementEvents.includes(eventId);
    const finalBossPlayers = players.filter(
        player => player.finalBoss === true
    );

    const regularPlayers = players.filter(
        player => player.finalBoss !== true
    );

    const sortedPlayers = usesExplicitPlacement
        ? [...regularPlayers].sort((a, b) => {
            const aPlacement = a.placement ?? a.placing ?? 9999;
            const bPlacement = b.placement ?? b.placing ?? 9999;

            if (aPlacement !== bPlacement) {
                return aPlacement - bPlacement;
            }

            const podOrder = {
                yellow: 0,
                blue: 1
            };

            return (
                (podOrder[a.pod?.toLowerCase()] ?? 99) -
                (podOrder[b.pod?.toLowerCase()] ?? 99)
            );
        })
        : regularPlayers;

    const displayPlayers = [
        ...finalBossPlayers,
        ...sortedPlayers
    ];

    return (
        <>
            {finalBossPlayers.length > 0 && (
                <h3 className="final-boss-heading">
                    Final Boss
                </h3>
            )}

            <OlResults className='result-list-ol'>
                {displayPlayers.map((player, displayIndex) => {
                    const isFinalBoss = player.finalBoss === true;
                    const index = displayIndex - finalBossPlayers.length;

                    const placement = usesExplicitPlacement
                        ? (player.placement ?? player.placing ?? index + 1)
                        : (
                            Number.isInteger(customPlacement)
                                ? customPlacement + index
                                : (
                                    player.placing != null
                                        ? player.placing
                                        : index + 1
                                )
                        );

                    const displayPlacement =
                        isFinalBoss || placement === 9999
                            ? ''
                            : placement;

                    let code = player.flag;

                    if (code && !flags[code]) {
                        console.warn(
                            `Unknown flag code "${code}" for player "${player.name}" (placing ${player.placing ?? player.placement})`
                        );
                    }

                    const imgSrc = code
                        ? (flags[code] || '')
                        : flags.unknown;

                    const deckLabel = getCustomLabel(
                        eventId,
                        player.sprite1,
                        player.sprite2,
                        player.decklist
                    );

                    const isUnknownDeck =
                        deckLabel === 'blank-hyphen' ||
                        deckLabel === 'Unknown';

                    const deckUrl =
                        deckLabel && eventFormat && !isUnknownDeck
                            ? `/deck/${encodeURIComponent(deckLabel)}?format=${encodeURIComponent(eventFormat)}`
                            : null;

                    const pod = player.pod?.toLowerCase();

                    const podColor =
                        pod === 'yellow' || pod === 'flight 1'
                            ? 'yellow'
                            : pod === 'blue' || pod === 'flight 2'
                                ? 'blue'
                                : '';

                    return (
                        <li
                            key={`${player.name}-${player.flag}-${pod || index}`}
                            className={`
                                player-list-hover
                                ${podColor ? `pod-${podColor}` : ''}
                                ${isFinalBoss ? 'final-boss-result' : ''}
                            `}
                        >
                            <div className='results-list-item'>
                                <div className='name-n-flag'>
                                    <div className='player-placement'>
                                        {displayPlacement !== '' && `${displayPlacement}.`}
                                    </div>
                                    <div className="flag-container">
                                        <img
                                            className='flag-size'
                                            src={imgSrc}
                                            alt="flag"
                                        />
                                        <div className="flag-tooltip">
                                            {getCountryName(player.flag)}
                                        </div>
                                    </div>
                                    <Link
                                        className={`link-to-playerprofile ${player.dq ? 'dq-player' : ''}`}
                                        to={`/player/${normalizeName(player.name)}-${player.flag}`}
                                    >
                                        {formatName(player.name)}
                                    </Link>

                                    {pod && (
                                        <span className={`pod-badge ${podColor}`}>
                                            {player.pod}
                                        </span>
                                    )}

                                </div>

                                <div className="player-deck-icons">

                                    {deckUrl ? (
                                        <Link
                                            to={deckUrl}
                                            className="deck-tooltip-container"
                                        >
                                            <DisplayPokemonSprites
                                                decklist={player.decklist}
                                                sprite1={player.sprite1}
                                                sprite2={player.sprite2}
                                            />

                                            {deckLabel && !isUnknownDeck && (
                                                <div className="deck-tooltip">
                                                    {deckLabel}
                                                </div>
                                            )}
                                        </Link>
                                    ) : (
                                        <div className="deck-tooltip-container">

                                            <DisplayPokemonSprites
                                                decklist={player.decklist}
                                                sprite1={player.sprite1}
                                                sprite2={player.sprite2}
                                            />

                                            {deckLabel && !isUnknownDeck && (
                                                <div className="deck-tooltip">
                                                    {deckLabel}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <a
                                        href={`/tournaments/${eventId}/${division}/${encodeURIComponent(player.name)}-${encodeURIComponent(player.flag)}`}
                                        style={{
                                            opacity: player.decklist ? 1 : 0,
                                            pointerEvents: player.decklist
                                                ? 'auto'
                                                : 'none'
                                        }}
                                    >
                                        <span className="material-symbols-outlined">
                                            format_list_bulleted
                                        </span>
                                    </a>

                                </div>
                            </div>
                        </li>
                    );
                })}
            </OlResults>
        </>
    );
};