'use client';

import {useState} from 'react';
import type {MouseEvent} from 'react';
import {
    calculateIdecoPensionDrawdown,
    calculateIdecoUsagePlanBalanceHistory,
} from './idecoUsagePlanCalculations';

const viewBox = {width: 720, height: 345};
const plot = {left: 88, right: 680, top: 50, bottom: 285};
const maxAmount = 25_000_000;
const ticks = [0, 5_000_000, 10_000_000, 15_000_000, 20_000_000, maxAmount];
const contributionYearsToShow = [0, 5, 10, 15, 20, 25, 30];
const retirementYearsToShow = new Set([5, 10, 15, 20]);
const manYenFormatter = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 1});
const integerYenFormatter = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 0});

type ChartPoint = {
    age: number;
    balance: number;
    x: number;
    y: number;
};

function xForAge(age: number) {
    return plot.left + ((age - 30) / 50) * (plot.right - plot.left);
}

function yForAmount(amount: number) {
    return plot.bottom - (amount / maxAmount) * (plot.bottom - plot.top);
}

function formatManYen(amount: number) {
    return `${manYenFormatter.format(amount / 10_000)}万円`;
}

function formatTruncatedManYen(amount: number) {
    return `${integerYenFormatter.format(Math.floor(amount / 10_000))}万円`;
}

function formatTruncatedManYenNumber(amount: number) {
    return integerYenFormatter.format(Math.floor(amount / 10_000));
}

function findNearestLinePoint(points: ChartPoint[], x: number, y: number) {
    let nearestPoint: ChartPoint | null = null;
    let nearestDistance = Infinity;

    for (let index = 1; index < points.length; index += 1) {
        const start = points[index - 1];
        const end = points[index];
        const deltaX = end.x - start.x;
        const deltaY = end.y - start.y;
        const lengthSquared = deltaX * deltaX + deltaY * deltaY;
        const projection = lengthSquared === 0
            ? 0
            : Math.max(0, Math.min(1, ((x - start.x) * deltaX + (y - start.y) * deltaY) / lengthSquared));
        const closestX = start.x + projection * deltaX;
        const closestY = start.y + projection * deltaY;
        const distance = (x - closestX) ** 2 + (y - closestY) ** 2;

        if (distance < nearestDistance) {
            nearestDistance = distance;
            nearestPoint = {
                age: start.age + projection * (end.age - start.age),
                balance: start.balance + projection * (end.balance - start.balance),
                x: closestX,
                y: closestY,
            };
        }
    }

    return nearestDistance <= 18 ** 2 ? nearestPoint : null;
}

export default function IdecoPensionDrawdownChart() {
    const result = calculateIdecoPensionDrawdown();
    const contributionBalances = calculateIdecoUsagePlanBalanceHistory();
    const graphPoints = contributionBalances
        .map((balance, month) => ({
            age: 30 + month / 12,
            balance: Math.round(balance),
        }))
        .concat(
            {age: 60, balance: result.initialPensionBalance},
            ...result.balances.slice(1).map(({yearsAfterRetirement, balance}) => ({
                age: 60 + yearsAfterRetirement,
                balance,
            }))
        )
        .map(({age, balance}) => ({
            age,
            balance,
            x: xForAge(age),
            y: yForAmount(balance),
        }));
    const points = graphPoints.map(({x, y}) => `${x},${y}`).join(' ');
    const [hoveredPoint, setHoveredPoint] = useState<ChartPoint | null>(null);
    const contributionMilestones = contributionYearsToShow.map((years) => ({
        label: years === 30 ? '60歳（受取前）' : `${30 + years}歳`,
        balance: Math.round(contributionBalances[years * 12]),
    }));
    const retirementMilestones = result.balances
        .filter(({yearsAfterRetirement}) => retirementYearsToShow.has(yearsAfterRetirement))
        .map(({yearsAfterRetirement, balance}) => ({
            label: `${60 + yearsAfterRetirement}歳`,
            balance,
        }));
    const milestoneBalances = [
        ...contributionMilestones,
        {label: '60歳（受取後）', balance: result.initialPensionBalance},
        ...retirementMilestones,
    ];
    const chartDescription = milestoneBalances
        .map(({label, balance}) => `${label}${formatManYen(balance)}`)
        .join('、');
    const handleMouseMove = (event: MouseEvent<SVGSVGElement>) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        if (bounds.width === 0 || bounds.height === 0) {
            setHoveredPoint(null);
            return;
        }

        const x = ((event.clientX - bounds.left) / bounds.width) * viewBox.width;
        const y = ((event.clientY - bounds.top) / bounds.height) * viewBox.height;
        setHoveredPoint(findNearestLinePoint(graphPoints, x, y));
    };

    return (
        <figure
            aria-labelledby="ideco-pension-drawdown-heading"
            className="my-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800 sm:p-7"
        >
            <h3
                id="ideco-pension-drawdown-heading"
                className="text-lg font-bold text-gray-900 dark:text-white"
            >
                30歳からの積立・年金受取時の資産額推移
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                30歳から掛金を積み立てながら年率4%で運用し、60歳時点の見込資産額{formatManYen(result.initialBalance)}から、
                退職所得控除額相当の{formatManYen(result.lumpSum)}を一時金で受け取り、
                残額{formatManYen(result.initialPensionBalance)}を年率4%で運用しながら20年間、年末に均等に受け取るモデルです。
                年金受取額は年{formatManYen(result.annualPensionPayment)}です。
            </p>
            <svg
                viewBox={`0 0 ${viewBox.width} ${viewBox.height}`}
                role="img"
                aria-label={`30歳からの積立・年金受取時の資産残高推移。${chartDescription}`}
                className="mt-4 w-full"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setHoveredPoint(null)}
            >
                <text
                    x="20"
                    y="168"
                    transform="rotate(-90 20 168)"
                    textAnchor="middle"
                    className="fill-gray-600 text-xs dark:fill-gray-300"
                >
                    資産残高
                </text>
                {ticks.map((tick) => {
                    const y = yForAmount(tick);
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
                                {formatTruncatedManYen(tick)}
                            </text>
                        </g>
                    );
                })}
                <polyline
                    points={points}
                    fill="none"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-blue-600 dark:stroke-blue-400"
                />
                {[30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80].map((age) => (
                    <text
                        key={age}
                        x={xForAge(age)}
                        y={plot.bottom + 22}
                        textAnchor="middle"
                        className="fill-gray-700 text-sm dark:fill-gray-300"
                    >
                        {age}歳
                    </text>
                ))}
                <text
                    x={(plot.left + plot.right) / 2}
                    y="335"
                    textAnchor="middle"
                    className="fill-gray-600 text-xs dark:fill-gray-300"
                >
                    年齢
                </text>
                {hoveredPoint && (
                    <g pointerEvents="none" aria-hidden="true">
                        <circle
                            cx={hoveredPoint.x}
                            cy={hoveredPoint.y}
                            r="5"
                            className="fill-blue-600 stroke-white dark:fill-blue-400 dark:stroke-gray-900"
                            strokeWidth="2"
                        />
                        <rect
                            x={Math.max(4, Math.min(636, hoveredPoint.x - 40))}
                            y={Math.max(4, hoveredPoint.y - 36)}
                            width="80"
                            height="28"
                            rx="4"
                            className="fill-gray-900 dark:fill-gray-100"
                        />
                        <text
                            x={Math.max(4, Math.min(636, hoveredPoint.x - 40)) + 40}
                            y={Math.max(4, hoveredPoint.y - 36) + 18}
                            textAnchor="middle"
                            className="fill-white text-[10px] dark:fill-gray-900"
                        >
                            {formatTruncatedManYenNumber(hoveredPoint.balance)}
                        </text>
                    </g>
                )}
            </svg>
            <section aria-label="投資元本と総受取額">
                <dl className="mt-4 grid gap-3 rounded-xl bg-gray-50 p-4 text-sm dark:bg-gray-700/50 sm:grid-cols-2">
                    <div>
                        <dt className="inline text-gray-700 dark:text-gray-300">
                            投資元本合計（掛金の累計）：
                        </dt>
                        <dd className="ml-1 inline text-gray-700 dark:text-gray-300">
                            <strong className="text-gray-900 dark:text-white">
                                {formatManYen(result.totalContributions)}
                            </strong>
                        </dd>
                    </div>
                    <div>
                        <dt className="inline text-gray-700 dark:text-gray-300">
                            総受取額（一時金＋20年間の年金、税・手数料控除前）：
                        </dt>
                        <dd className="ml-1 inline text-gray-700 dark:text-gray-300">
                            <strong className="text-gray-900 dark:text-white">
                                {formatManYen(result.lumpSum + result.annualPensionPayment * result.payoutYears)}
                            </strong>
                        </dd>
                    </div>
                </dl>
            </section>
            <figcaption className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
                30歳から60歳までは月5,000円を10年間、その後は月62,000円を20年間拠出します。
                60歳の折れ下がりは退職所得控除額相当を一時金で受け取った分を示します。
                60歳以降は年末に均等額を受け取り、年率4%で運用できると仮定した概算です。税金・手数料・物価変動は含みません。
                実際の受取方法や併給の可否は金融機関によって異なり、運用成果も保証されません。
            </figcaption>
        </figure>
    );
}
