import {calculateRetirementIncomeDeduction} from './idecoUsagePlanCalculations';

const plot = {left: 88, right: 680, top: 50, bottom: 305};
const periods = [10, 20, 30].map((years) => ({
    years,
    age: years + 30,
    deduction: calculateRetirementIncomeDeduction(years * 12),
}));
const ticks = [0, 5_000_000, 10_000_000, 15_000_000];
const maxDeduction = ticks[ticks.length - 1];
const barCenters = [190, 384, 578];
const barWidth = 100;

function yForAmount(amount: number) {
    return plot.bottom - (amount / maxDeduction) * (plot.bottom - plot.top);
}

function formatManYen(amount: number) {
    return `${new Intl.NumberFormat('ja-JP').format(amount / 10_000)}万円`;
}

export default function IdecoRetirementDeductionChart() {
    const chartDescription = '掛金拠出期間10年で400万円、20年で800万円、30年で1,500万円';

    return (
        <section aria-labelledby="ideco-retirement-deduction-chart-heading" className="mt-8">
            <h3
                id="ideco-retirement-deduction-chart-heading"
                className="text-lg font-bold text-gray-900 dark:text-white"
            >
                積立期間と退職所得控除額の変化
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                30歳から拠出を始めた場合の目安です。控除額は掛金の大小ではなく、掛金を拠出した期間をもとに計算します。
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
                    退職所得控除額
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
                    const x = barCenters[index] - barWidth / 2;
                    const y = yForAmount(period.deduction);
                    const height = plot.bottom - y;

                    return (
                        <g key={period.years}>
                            <rect
                                x={x}
                                y={y}
                                width={barWidth}
                                height={height}
                                rx="6"
                                className="fill-blue-600 dark:fill-blue-400"
                            />
                            <text
                                x={barCenters[index]}
                                y={y - 8}
                                textAnchor="middle"
                                className="fill-blue-800 text-sm font-semibold dark:fill-blue-200"
                            >
                                {formatManYen(period.deduction)}
                            </text>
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
        </section>
    );
}
