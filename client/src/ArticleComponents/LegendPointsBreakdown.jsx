import React, { useState } from 'react';
import styled from 'styled-components';

const placementPercentages = [
    100, 85, 70, 55, 45,
    25, 12.5, 5, 2, 0.5
];

const calculatePoints = championLP =>
    placementPercentages.map(
        percentage =>
            Math.round(championLP * percentage) / 100
    );

const worlds = calculatePoints(200);
const regional = calculatePoints(60);

const categories = [
    {
        name: 'World Championships',
        points: worlds,
        legacy: 128,
        modern: 256,
        note: 'Fixed placement values, independent of attendance.'
    },
    {
        name: 'International Championships',
        points: calculatePoints(100),
        legacy: null,
        modern: 512,
        note: 'Maximum base value at 1,600+ players. Top 512 standard scoring depth at 2,048+ players.'
    },
    {
        name: 'National Championships',
        points: calculatePoints(80),
        legacy: 128,
        modern: 128,
        note: 'Maximum standard attendance tier: 512+ players.'
    },
    {
        name: 'Players Cups',
        points: calculatePoints(80),
        legacy: null,
        modern: 16,
        note: 'Fixed placement values for Players Cups I–IV. Only global finals placements are eligible.'
    },
    {
        name: 'Regional Championships',
        points: regional,
        legacy: 64,
        modern: 512,
        note: 'Maximum standard attendance tier: 1,600+ players.'
    },
    {
        name: 'Special Championships / Events',
        points: regional,
        legacy: 64,
        modern: 512,
        note: 'Uses the Regional Championship scoring structure.'
    },
    {
        name: 'Worlds Opens',
        points: regional,
        legacy: 64,
        modern: 512,
        note: 'Uses the Regional Championship scoring structure.'
    },
    {
        name: 'Super Trainer Showdowns',
        points: calculatePoints(50),
        legacy: 64,
        modern: null,
        note: 'Maximum standard attendance tier: 1,600+ players.'
    },
    {
        name: 'Stadium Challenges',
        points: calculatePoints(40),
        legacy: 64,
        modern: null,
        note: 'Maximum standard attendance tier: 1,024+ players.'
    },
    {
        name: 'Tropical Mega Battle',
        points: calculatePoints(50),
        legacy: 8,
        modern: null,
        note: 'Fixed placement values equal to 25% of standard World Championship values.'
    },
    {
        name: '2002 World Championships',
        points: calculatePoints(100),
        legacy: 128,
        modern: null,
        note: '50% historical weighting. Includes the Professor Challenge as a Masters Division exception.'
    }
];

const placements = [
    '1st',
    '2nd',
    '3rd–4th',
    '5th–8th',
    '9th–16th',
    '17th–32nd',
    '33rd–64th',
    '65th–128th',
    '129th–256th',
    '257th–512th'
];

const limits = [
    1, 2, 4, 8, 16,
    32, 64, 128, 256, 512
];

const Panel = styled.section`
    --lp-accent: #168fdb;
    --lp-border: #80808055;

    margin: 26px 0;
    padding: 22px;
    border: 1px solid var(--lp-border);
    border-radius: 10px;
    color: inherit;
    min-width: 0;
    box-sizing: border-box;

    .lp-eyebrow {
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1.2px;
        color: var(--lp-accent);
        margin-bottom: 14px;
    }

    .lp-navigation {
        display: grid;
        grid-template-columns: 42px minmax(0, 1fr) 42px;
        align-items: stretch;
        gap: 8px;
    }

    .lp-navigation button,
    .lp-navigation select,
    .lp-era-selector button {
        font-family: inherit;
        color: inherit;
        border: 1px solid var(--lp-border);
        border-radius: 6px;
        background: transparent;
        min-height: 42px;
        cursor: pointer;
        box-sizing: border-box;
    }

    .lp-navigation button {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 26px;
        padding: 0;
    }

    .lp-navigation button:hover {
        border-color: var(--lp-accent);
        color: var(--lp-accent);
        background: #168fdb0d;
    }

    .lp-navigation select {
        width: 100%;
        min-width: 0;
        padding: 8px 12px;
        font-size: 15px;
        font-weight: 600;
        color-scheme: ${({ theme }) =>
        ['#fff', '#ffffff', 'white'].includes(
            theme?.text?.toLowerCase()
        ) ? 'dark' : 'light'
    };
    }

    .lp-navigation select option {
        color: #222;
        background: #fff;
    }

    .lp-page-count {
        text-align: center;
        font-size: 11px;
        opacity: 0.65;
        margin-top: 8px;
    }

    .lp-era-selector {
        display: flex;
        gap: 5px;
        margin: 18px 0 0;
        padding: 4px;
        background: #80808015;
        border-radius: 7px;
    }

    .lp-era-selector button {
        flex: 1;
        border-color: transparent;
        min-height: 34px;
        font-size: 13px;
        font-weight: 600;
    }

    .lp-era-selector button[aria-pressed='true'] {
        color: #fff;
        background: #0969ad;
        border-color: #0969ad;
    }

    .lp-historical-label {
        font-size: 12px;
        text-align: center;
        margin-top: 15px;
        opacity: 0.75;
    }

    .lp-statistics {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
        margin: 20px 0 12px;
    }

    .lp-stat {
        border: 1px solid var(--lp-border);
        border-radius: 7px;
        padding: 14px;
        background: #80808008;
    }

    .lp-stat-label {
        display: block;
        font-size: 11px;
        font-weight: 500;
        opacity: 0.75;
        margin-bottom: 5px;
    }

    .lp-stat-value {
        display: block;
        font-size: 28px;
        font-weight: 700;
        line-height: 1.2;
        font-variant-numeric: tabular-nums;
    }

    .lp-stat:first-child .lp-stat-value {
        color: var(--lp-accent);
    }

    .lp-description {
        font-size: 12px;
        line-height: 1.6;
        opacity: 0.8;
        margin: 12px 0 20px;
    }

    .lp-row {
        display: grid;
        grid-template-columns: 100px minmax(0, 1fr) 75px;
        align-items: center;
        gap: 16px;
        padding: 12px 0;
        border-bottom: 1px solid #80808033;
        font-size: 14px;
    }

    .lp-table-heading {
        border-bottom: 2px solid var(--lp-accent);
        font-size: 12px;
        font-weight: 600;
    }

    .lp-row > :last-child {
        text-align: right;
        font-variant-numeric: tabular-nums;
    }

    .lp-row.lp-champion {
        font-weight: 700;
    }

    .lp-row.lp-non-scoring {
        opacity: 0.4;
    }

    .lp-track {
        height: 9px;
        border-radius: 5px;
        background: #80808022;
        overflow: hidden;
    }

    .lp-fill {
        height: 100%;
        border-radius: 5px;
        background: var(--lp-accent);
        transition: width 220ms ease;
    }

    .lp-footer {
        font-size: 11px;
        line-height: 1.6;
        opacity: 0.7;
        margin-top: 16px;
    }

    button:focus-visible,
    select:focus-visible {
        outline: 2px solid var(--lp-accent);
        outline-offset: 2px;
    }

    @media (max-width: 550px) {
        padding: 12px;

        .lp-navigation {
            grid-template-columns: 32px minmax(0, 1fr) 32px;
            gap: 5px;
        }

        .lp-navigation select {
            font-size: 12px;
            padding: 5px;
        }

        .lp-statistics {
            gap: 7px;
        }

        .lp-stat {
            padding: 10px;
        }

        .lp-stat-value {
            font-size: 22px;
        }

        .lp-stat-label {
            font-size: 10px;
        }

        .lp-row {
            grid-template-columns: 78px minmax(0, 1fr) 56px;
            gap: 8px;
            font-size: 12px;
            padding: 10px 0;
        }

        .lp-track {
            height: 7px;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .lp-fill {
            transition: none;
        }
    }
`;

export default function LegendPointsBreakdown() {
    const [index, setIndex] = useState(0);
    const [era, setEra] = useState('modern');

    const category = categories[index];

    const activeEra =
        category.legacy === null
            ? 'modern'
            : category.modern === null
                ? 'legacy'
                : era;

    const cutoff = category[activeEra];

    const supportsBothEras =
        category.legacy !== null &&
        category.modern !== null;

    function previousCategory() {
        setIndex(current =>
            (current + categories.length - 1) %
            categories.length
        );
    }

    function nextCategory() {
        setIndex(current =>
            (current + 1) % categories.length
        );
    }

    return (
        <Panel aria-label="Maximum Legend Points by tournament category">

            <div className="lp-eyebrow">
                LEGEND POINTS · SCORING REFERENCE
            </div>

            <div className="lp-navigation">

                <button
                    type="button"
                    aria-label="Previous tournament category"
                    onClick={previousCategory}
                >
                    ‹
                </button>

                <select
                    aria-label="Tournament category"
                    value={index}
                    onChange={event =>
                        setIndex(Number(event.target.value))
                    }
                >
                    {categories.map((item, i) => (
                        <option
                            key={item.name}
                            value={i}
                        >
                            {item.name}
                        </option>
                    ))}
                </select>

                <button
                    type="button"
                    aria-label="Next tournament category"
                    onClick={nextCategory}
                >
                    ›
                </button>

            </div>

            <div className="lp-page-count">
                {index + 1} of {categories.length} tournament categories
            </div>

            {supportsBothEras ? (
                <div className="lp-era-selector">

                    <button
                        type="button"
                        aria-pressed={era === 'modern'}
                        onClick={() => setEra('modern')}
                    >
                        Modern
                    </button>

                    <button
                        type="button"
                        aria-pressed={era === 'legacy'}
                        onClick={() => setEra('legacy')}
                    >
                        Legacy
                    </button>

                </div>
            ) : (
                <div className="lp-historical-label">
                    {activeEra === 'legacy'
                        ? 'Historical Tournament · Legacy Era'
                        : 'Modern Era'}
                </div>
            )}

            <div aria-live="polite">

                <div className="lp-statistics">

                    <div className="lp-stat">
                        <span className="lp-stat-label">
                            Maximum Champion LP
                        </span>

                        <strong className="lp-stat-value">
                            {category.points[0].toFixed(2)}
                        </strong>
                    </div>

                    <div className="lp-stat">
                        <span className="lp-stat-label">
                            Maximum Scoring Depth
                        </span>

                        <strong className="lp-stat-value">
                            Top {cutoff}
                        </strong>
                    </div>

                </div>

                <div className="lp-description">
                    {category.note}
                </div>

                <div
                    role="table"
                    aria-label={`${category.name} maximum Legend Points`}
                >

                    <div
                        className="lp-row lp-table-heading"
                        role="row"
                    >
                        <span role="columnheader">
                            Placement
                        </span>

                        <span
                            role="columnheader"
                            aria-label="Relative point value"
                        />

                        <span role="columnheader">
                            Max LP
                        </span>
                    </div>

                    {placements.map((placement, i) => {

                        const lp =
                            limits[i] <= cutoff
                                ? category.points[i]
                                : 0;

                        const percentage =
                            (lp / category.points[0]) * 100;

                        return (
                            <div
                                key={placement}
                                role="row"
                                className={[
                                    'lp-row',
                                    i === 0
                                        ? 'lp-champion'
                                        : '',
                                    lp === 0
                                        ? 'lp-non-scoring'
                                        : ''
                                ].filter(Boolean).join(' ')}
                            >

                                <span role="cell">
                                    {placement}
                                </span>

                                <div role="cell">
                                    <div
                                        className="lp-track"
                                        aria-hidden="true"
                                    >
                                        <div
                                            className="lp-fill"
                                            style={{
                                                width: `${percentage}%`
                                            }}
                                        />
                                    </div>
                                </div>

                                <span role="cell">
                                    {lp > 0
                                        ? lp.toFixed(2)
                                        : '—'}
                                </span>

                            </div>
                        );
                    })}

                </div>

            </div>

            <div className="lp-footer">
                Maximum theoretical values. Actual awards depend
                on attendance, documented standings, and applicable
                historical restrictions. A dash indicates a
                non-scoring placement.
            </div>

        </Panel>
    );
}