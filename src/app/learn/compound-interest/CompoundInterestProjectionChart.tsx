'use client';

import {useState} from 'react';

const durationYears = 70;
const plot = {left: 86, right: 690, top: 28, bottom: 304};

function xForYear(year: number) {
    return plot.left + (year / durationYears) * (plot.right - plot.left);
}

function yForBalance(balance: number, maxBalance: number) {
    return plot.bottom - (balance / maxBalance) * (plot.bottom - plot.top);
}

function svgCoordinate(value: number) {
    return Number(value.toFixed(2));
}

function formatYen(balance: number) {
    if (balance === 0) {
        return '0円';
    }

    if (balance >= 100_000_000) {
        return `${(balance / 100_000_000).toLocaleString('ja-JP', {maximumFractionDigits: 1})}億円`;
    }

    if (balance >= 10_000) {
        return `${Math.round(balance / 10_000).toLocaleString('ja-JP')}万円`;
    }

    return `${Math.round(balance).toLocaleString('ja-JP')}円`;
}

export default function CompoundInterestProjectionChart() {
    const [principalInput, setPrincipalInput] = useState('100');
    const [annualRateInput, setAnnualRateInput] = useState('4');
    const principalInManYen = Number(principalInput);
    const principal = principalInManYen * 10_000;
    const annualRatePercent = Number(annualRateInput);
    const hasValidInputs = principalInput.trim() !== ''
        && Number.isSafeInteger(principalInManYen)
        && principal > 0
        && Number.isSafeInteger(principal)
        && annualRateInput.trim() !== ''
        && Number.isFinite(annualRatePercent)
        && annualRatePercent >= -100;
    const annualRate = annualRatePercent / 100;
    const balanceAtRetirement = hasValidInputs
        ? principal * (1 + annualRate) ** durationYears
        : 0;
    const maxBalance = hasValidInputs
        ? Math.max(principal, balanceAtRetirement) * 1.1
        : 1;
    const isValid = hasValidInputs
        && Number.isFinite(balanceAtRetirement)
        && Number.isFinite(maxBalance);
    const points = isValid
        ? Array.from({length: durationYears + 1}, (_, year) => {
            const balance = principal * (1 + annualRate) ** year;
            return `${svgCoordinate(xForYear(year))},${svgCoordinate(yForBalance(balance, maxBalance))}`;
        }).join(' ')
        : '';
    const yTicks = Array.from({length: 5}, (_, tick) => (maxBalance * tick) / 4);
    const xTicks = [0, 10, 20, 30, 40, 50, 60, 70];

    return (
        <div className="my-8">
            <div className="grid gap-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30 sm:grid-cols-2 sm:p-6">
                <div>
                    <label
                        htmlFor="compound-interest-principal"
                        className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >
                        投資元本（万円）
                    </label>
                    <input
                        id="compound-interest-principal"
                        type="number"
                        min="1"
                        step="1"
                        inputMode="numeric"
                        value={principalInput}
                        onChange={(event) => setPrincipalInput(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus-visible:outline-emerald-400"
                    />
                </div>
                <div>
                    <label
                        htmlFor="compound-interest-annual-rate"
                        className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >
                        利回り（年率、%）
                    </label>
                    <input
                        id="compound-interest-annual-rate"
                        type="number"
                        min="-100"
                        step="0.1"
                        inputMode="decimal"
                        value={annualRateInput}
                        onChange={(event) => setAnnualRateInput(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus-visible:outline-emerald-400"
                    />
                </div>
            </div>
            {isValid ? (
                <>
                    <p
                        role="status"
                        aria-live="polite"
                        className="mt-4 rounded-lg bg-white p-4 font-semibold text-gray-900 dark:bg-gray-800 dark:text-white"
                    >
                        70歳時点の残高（試算）：約{formatYen(balanceAtRetirement)}
                    </p>
                    <figure className="mt-6 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 sm:p-6">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            年率{annualRateInput}%で70年間運用した場合
                        </h3>
                        <svg
                            viewBox="0 0 720 380"
                            role="img"
                            aria-label={`元本${formatYen(principal)}、年率${annualRateInput}%で70年間運用した場合の残高推移`}
                            className="mt-4 w-full"
                        >
                            <text
                                x="18"
                                y="170"
                                transform="rotate(-90 18 170)"
                                textAnchor="middle"
                                className="fill-gray-600 text-xs dark:fill-gray-300"
                            >
                                残高（円）
                            </text>
                            {yTicks.map((tick) => {
                                const y = svgCoordinate(yForBalance(tick, maxBalance));
                                return (
                                    <g key={tick}>
                                        <line
                                            x1={plot.left}
                                            y1={y}
                                            x2={plot.right}
                                            y2={y}
                                            className="stroke-gray-200 dark:stroke-gray-600"
                                            strokeDasharray="4 4"
                                        />
                                        <text
                                            x={plot.left - 10}
                                            y={y + 4}
                                            textAnchor="end"
                                            className="fill-gray-600 text-xs dark:fill-gray-300"
                                        >
                                            {formatYen(tick)}
                                        </text>
                                    </g>
                                );
                            })}
                            {xTicks.map((tick) => {
                                const x = svgCoordinate(xForYear(tick));
                                return (
                                    <g key={tick}>
                                        <line
                                            x1={x}
                                            y1={plot.top}
                                            x2={x}
                                            y2={plot.bottom}
                                            className="stroke-gray-100 dark:stroke-gray-700"
                                        />
                                        <text
                                            x={x}
                                            y={plot.bottom + 22}
                                            textAnchor="middle"
                                            className="fill-gray-600 text-xs dark:fill-gray-300"
                                        >
                                            {tick}
                                        </text>
                                    </g>
                                );
                            })}
                            <text
                                x={(plot.left + plot.right) / 2}
                                y="368"
                                textAnchor="middle"
                                className="fill-gray-600 text-xs dark:fill-gray-300"
                            >
                                年齢（歳）
                            </text>
                            <polyline
                                points={points}
                                fill="none"
                                strokeWidth="4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="stroke-blue-600 dark:stroke-blue-400"
                            />
                            <circle
                                cx={svgCoordinate(xForYear(durationYears))}
                                cy={svgCoordinate(yForBalance(balanceAtRetirement, maxBalance))}
                                r="5"
                                className="fill-blue-600 dark:fill-blue-400"
                            />
                            <text
                                x={plot.right - 8}
                                y={svgCoordinate(Math.max(
                                    plot.top + 16,
                                    Math.min(plot.bottom - 8, yForBalance(balanceAtRetirement, maxBalance) - 12)
                                ))}
                                textAnchor="end"
                                className="fill-blue-700 text-sm font-semibold dark:fill-blue-300"
                            >
                                約{formatYen(balanceAtRetirement)}
                            </text>
                            <text
                                x={plot.left + 8}
                                y={svgCoordinate(yForBalance(principal, maxBalance) - 10)}
                                className="fill-blue-700 text-sm font-semibold dark:fill-blue-300"
                            >
                                {formatYen(principal)}
                            </text>
                        </svg>
                        <figcaption className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                            元本{formatYen(principal)}を年率{annualRateInput}%で70年間運用し、毎年同じ利回りが続くと仮定した試算です。税金・手数料・物価上昇は考慮していません。
                        </figcaption>
                    </figure>
                </>
            ) : (
                <p
                    role="status"
                    aria-live="polite"
                    className="mt-4 rounded-lg bg-white p-4 text-gray-700 dark:bg-gray-800 dark:text-gray-300"
                >
                    元本は1万円以上の整数、利回りは年率-100%以上の計算可能な値で入力してください。
                </p>
            )}
        </div>
    );
}
