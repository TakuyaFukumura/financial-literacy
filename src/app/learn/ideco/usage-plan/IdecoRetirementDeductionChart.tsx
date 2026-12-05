import {
    calculateIdecoUsagePlan,
    calculateRetirementIncomeDeduction,
    IDECO_USAGE_PENSION_PLAN,
} from './idecoUsagePlanCalculations';

const plot = {left: 88, right: 680, top: 50, bottom: 305};
const periods = [5, 10, 15, 20, 25, 30].map((years) => {
    const contributionMonths = years * 12;

    return {
        years,
        age: years + 30,
        deduction: calculateRetirementIncomeDeduction(contributionMonths),
        projectedAssets: calculateIdecoUsagePlan(
            IDECO_USAGE_PENSION_PLAN.annualReturn,
            contributionMonths
        ).balanceAtEnd,
    };
});
const ticks = [0, 5_000_000, 10_000_000, 15_000_000, 20_000_000, 25_000_000];
const maxAmount = ticks[ticks.length - 1];
const barWidth = 40;
const barGap = 6;
const yenInManYenFormatter = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 1});
const integerYenInManYenFormatter = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 0});

function yForAmount(amount: number) {
    return plot.bottom - (amount / maxAmount) * (plot.bottom - plot.top);
}

function formatManYen(amount: number) {
    return `${yenInManYenFormatter.format(amount / 10_000)}万円`;
}

function formatTruncatedManYen(amount: number) {
    return `${integerYenInManYenFormatter.format(Math.floor(amount / 10_000))}万円`;
}

export default function IdecoRetirementDeductionChart() {
    const chartDescription = periods
        .map((period) => (
            `${period.years}年（${period.age}歳）:控除額${formatManYen(period.deduction)}、` +
            `年率4%運用の見込資産額${formatManYen(period.projectedAssets)}`
        ))
        .join('。');

    return (
        <section aria-labelledby="ideco-retirement-deduction-chart-heading" className="mt-8">
            <h3
                id="ideco-retirement-deduction-chart-heading"
                className="text-lg font-bold text-gray-900 dark:text-white"
            >
                5年ごとの控除額と見込資産額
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
                    const groupWidth = (plot.right - plot.left) / periods.length;
                    const barGroupCenter = plot.left + groupWidth * (index + 0.5);
                    const bars = [
                        {
                            value: period.deduction,
                            color: 'blue',
                            label: '退職所得控除額',
                        },
                        {
                            value: period.projectedAssets,
                            color: 'orange',
                            label: '見込資産額（年率4%）',
                        },
                    ];

                    return (
                        <g key={period.years}>
                            {bars.map((bar, barIndex) => {
                                const center = barGroupCenter + (barIndex === 0 ? -xOffset : xOffset);
                                const y = yForAmount(bar.value);
                                const tooltipText = integerYenInManYenFormatter.format(
                                    Math.floor(bar.value / 10_000)
                                );
                                const accessibleLabel = `${period.years}年: ${bar.label} ${formatManYen(bar.value)}`;
                                const tooltipWidth = 80;
                                const tooltipX = Math.max(4, Math.min(636, center - tooltipWidth / 2));
                                const tooltipY = 8;

                                return (
                                    <g
                                        key={bar.color}
                                        className="group"
                                        tabIndex={0}
                                        aria-label={accessibleLabel}
                                    >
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
                                        <g className="pointer-events-none opacity-0 transition-opacity group-hover:opacity-100 group-focus:opacity-100">
                                            <rect
                                                x={tooltipX}
                                                y={tooltipY}
                                                width={tooltipWidth}
                                                height="28"
                                                rx="4"
                                                className="fill-gray-900 dark:fill-gray-100"
                                            />
                                            <text
                                                x={tooltipX + tooltipWidth / 2}
                                                y={tooltipY + 18}
                                                textAnchor="middle"
                                                className="fill-white text-[10px] dark:fill-gray-900"
                                            >
                                                {tooltipText}
                                            </text>
                                        </g>
                                    </g>
                                );
                            })}
                            <text
                                x={barGroupCenter}
                                y={plot.bottom + 22}
                                textAnchor="middle"
                                className="fill-gray-700 text-sm dark:fill-gray-300"
                            >
                                {period.years}年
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
                    拠出開始からの期間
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
            <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                    <caption className="mb-2 text-left font-semibold text-gray-900 dark:text-white">
                        5年ごとの金額
                    </caption>
                    <thead>
                        <tr className="border-b border-gray-300 dark:border-gray-600">
                            <th scope="col" className="px-3 py-2 font-semibold text-gray-900 dark:text-white">年齢・期間</th>
                            <th scope="col" className="px-3 py-2 font-semibold text-gray-900 dark:text-white">
                                退職所得控除額
                            </th>
                            <th scope="col" className="px-3 py-2 font-semibold text-gray-900 dark:text-white">
                                見込資産額（年率4%）
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {periods.map((period) => (
                            <tr key={period.years} className="border-b border-gray-200 dark:border-gray-700">
                                <th scope="row" className="px-3 py-2 font-semibold text-gray-900 dark:text-white">
                                    {period.age}歳（{period.years}年）
                                </th>
                                <td className="px-3 py-2 text-gray-700 dark:text-gray-300">
                                    {formatTruncatedManYen(period.deduction)}
                                </td>
                                <td className="px-3 py-2 text-gray-700 dark:text-gray-300">
                                    {formatTruncatedManYen(period.projectedAssets)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
