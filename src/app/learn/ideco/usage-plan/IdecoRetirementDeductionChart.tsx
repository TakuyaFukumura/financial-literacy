import {
    calculateIdecoUsagePlan,
    calculateRetirementIncomeDeduction,
} from './idecoUsagePlanCalculations';

const plot = {left: 88, right: 680, top: 50, bottom: 305};
const periods = [10, 20, 30].map((years) => {
    const contributionMonths = years * 12;

    return {
        years,
        age: years + 30,
        deduction: calculateRetirementIncomeDeduction(contributionMonths),
        projectedAssets: calculateIdecoUsagePlan(0.04, contributionMonths).balanceAtEnd,
    };
});
const ticks = [0, 5_000_000, 10_000_000, 15_000_000, 20_000_000, 25_000_000];
const maxAmount = ticks[ticks.length - 1];
const barCenters = [190, 384, 578];
const barWidth = 54;
const barGap = 8;
const yenInManYenFormatter = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 0});

function yForAmount(amount: number) {
    return plot.bottom - (amount / maxAmount) * (plot.bottom - plot.top);
}

function formatManYen(amount: number) {
    return `${yenInManYenFormatter.format(amount / 10_000)}万円`;
}

export default function IdecoRetirementDeductionChart() {
    const chartDescription = periods
        .map((period) => (
            `${period.years}年:控除額${formatManYen(period.deduction)}、` +
            `年率4%運用の見込資産額${formatManYen(period.projectedAssets)}`
        ))
        .join('。');

    return (
        <section aria-labelledby="ideco-retirement-deduction-chart-heading" className="mt-8">
            <h3
                id="ideco-retirement-deduction-chart-heading"
                className="text-lg font-bold text-gray-900 dark:text-white"
            >
                拠出期間ごとの控除額と見込資産額
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                30歳から拠出を始めた場合の目安です。控除額は掛金の大小ではなく、掛金を拠出した期間をもとに計算します。
                青は退職所得控除額、オレンジは年率4%で運用した見込資産額です。
            </p>
            <svg
                viewBox="0 0 720 375"
                role="img"
                aria-label={chartDescription}
                className="mt-4 w-full"
            >
                <text
                    x="20"
                    y="177"
                    transform="rotate(-90 20 177)"
                    textAnchor="middle"
                    className="fill-gray-600 text-xs dark:fill-gray-300"
                >
                    金額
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
                                {formatManYen(tick)}
                            </text>
                        </g>
                    );
                })}
                {periods.map((period, index) => {
                    const xOffset = (barWidth + barGap) / 2;
                    const bars = [
                        {value: period.deduction, color: 'blue'},
                        {value: period.projectedAssets, color: 'orange'},
                    ];

                    return (
                        <g key={period.years}>
                            {bars.map((bar, barIndex) => {
                                const center = barCenters[index] + (barIndex === 0 ? -xOffset : xOffset);
                                const y = yForAmount(bar.value);

                                return (
                                    <g key={bar.color}>
                                        <rect
                                            x={center - barWidth / 2}
                                            y={y}
                                            width={barWidth}
                                            height={plot.bottom - y}
                                            rx="5"
                                            className={bar.color === 'blue'
                                                ? 'fill-blue-600 dark:fill-blue-400'
                                                : 'fill-orange-500 dark:fill-orange-400'}
                                        />
                                        <text
                                            x={center}
                                            y={y - 7}
                                            textAnchor="middle"
                                            className={bar.color === 'blue'
                                                ? 'fill-blue-800 text-xs font-semibold dark:fill-blue-200'
                                                : 'fill-orange-800 text-xs font-semibold dark:fill-orange-200'}
                                        >
                                            {formatManYen(bar.value)}
                                        </text>
                                    </g>
                                );
                            })}
                            <text
                                x={barCenters[index]}
                                y={plot.bottom + 22}
                                textAnchor="middle"
                                className="fill-gray-700 text-sm dark:fill-gray-300"
                            >
                                {period.age}歳（{period.years}年）
                            </text>
                        </g>
                    );
                })}
                <text
                    x={(plot.left + plot.right) / 2}
                    y="360"
                    textAnchor="middle"
                    className="fill-gray-600 text-xs dark:fill-gray-300"
                >
                    掛金拠出期間
                </text>
            </svg>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-blue-600 dark:bg-blue-400"/>
                    <span>退職所得控除額</span>
                </span>
                <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="h-3 w-3 rounded-sm bg-orange-500 dark:bg-orange-400"/>
                    <span>見込資産額（年率4%）</span>
                </span>
            </div>
        </section>
    );
}
