const targetAmount = 20_000_000;
const investmentStartAge = 30;
const savingsStartAge = 50;
const retirementAge = 65;
const annualRate = 0.05;
const investmentYears = retirementAge - investmentStartAge;
const savingsYears = retirementAge - savingsStartAge;
const initialInvestment = targetAmount / (1 + annualRate) ** investmentYears;
const monthlySavings = targetAmount / (savingsYears * 12);
const roundedMonthlySavings = Math.round(monthlySavings / 100) * 100;
const monthlySavingsLabel = `${Math.floor(roundedMonthlySavings / 10_000)}万${(roundedMonthlySavings % 10_000)
    .toLocaleString('ja-JP')}円`;
const plot = {left: 86, right: 690, top: 28, bottom: 304};

function xForAge(age: number) {
    return plot.left + ((age - investmentStartAge) / investmentYears) * (plot.right - plot.left);
}

function yForBalance(balance: number) {
    return plot.bottom - (balance / (targetAmount * 1.1)) * (plot.bottom - plot.top);
}

function formatManYen(amount: number) {
    return `${Math.round(amount / 10_000).toLocaleString('ja-JP')}万円`;
}

export default function CompoundInterestCatchUpChart() {
    const compoundPoints = Array.from({length: investmentYears + 1}, (_, year) => {
        const balance = initialInvestment * (1 + annualRate) ** year;
        return `${xForAge(investmentStartAge + year)},${yForBalance(balance)}`;
    }).join(' ');
    const saverPoints = Array.from({length: investmentYears + 1}, (_, year) => {
        const age = investmentStartAge + year;
        const balance = age <= savingsStartAge
            ? 0
            : targetAmount * ((age - savingsStartAge) / savingsYears);
        return `${xForAge(age)},${yForBalance(balance)}`;
    }).join(' ');
    const yTicks = [0, 5_000_000, 10_000_000, 15_000_000, 20_000_000];
    const xTicks = [30, 35, 40, 45, 50, 55, 60, 65];

    return (
        <figure className="my-8 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 sm:p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                65歳で2,000万円を目指す2つの道
            </h3>
            <svg
                viewBox="0 0 720 380"
                role="img"
                aria-label="30歳で一括投資して年率5%で運用する場合と、50歳から運用せず積み立てる場合の残高推移"
                className="mt-4 w-full"
            >
                <text
                    x="12"
                    y="170"
                    transform="rotate(-90 12 170)"
                    textAnchor="middle"
                    className="fill-gray-600 text-xs dark:fill-gray-300"
                >
                    残高（万円）
                </text>
                {yTicks.map((tick) => {
                    const y = yForBalance(tick);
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
                {xTicks.map((tick) => {
                    const x = xForAge(tick);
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
                    points={compoundPoints}
                    fill="none"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-blue-600 dark:stroke-blue-400"
                />
                <polyline
                    points={saverPoints}
                    fill="none"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-emerald-600 dark:stroke-emerald-400"
                />
                <circle
                    cx={xForAge(retirementAge)}
                    cy={yForBalance(targetAmount)}
                    r="5"
                    className="fill-gray-900 dark:fill-white"
                />
                <text
                    x={plot.right - 8}
                    y={yForBalance(targetAmount) - 12}
                    textAnchor="end"
                    className="fill-gray-900 text-sm font-semibold dark:fill-white"
                >
                    2,000万円
                </text>
            </svg>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="h-1 w-5 rounded bg-blue-600 dark:bg-blue-400"/>
                    <span>30歳で約363万円を一括投資・年率5%で運用</span>
                </span>
                <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="h-1 w-5 rounded bg-emerald-600 dark:bg-emerald-400"/>
                    <span>50歳から毎月約{monthlySavingsLabel}を運用せず積立</span>
                </span>
            </div>
            <figcaption className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                どちらも65歳時点で2,000万円を目指す単純な試算です。税金・手数料・物価上昇は考慮せず、年率5%は35年間一定と仮定しています。実際の運用成果を保証するものではありません。
            </figcaption>
        </figure>
    );
}
