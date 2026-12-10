const purchases = [
    {label: '1回目', price: 1_000, quantity: 10},
    {label: '2回目', price: 500, quantity: 20},
    {label: '3回目', price: 2_000, quantity: 5},
    {label: '4回目', price: 1_000, quantity: 10},
    {label: '5回目', price: 500, quantity: 20},
] as const;

const plot = {left: 112, right: 612, top: 52, bottom: 184};
const priceTicks = [0, 500, 1_000, 1_500, 2_000];

function xForPurchase(index: number) {
    return plot.left + (index / (purchases.length - 1)) * (plot.right - plot.left);
}

function yForPrice(price: number) {
    return plot.bottom - (price / 2_000) * (plot.bottom - plot.top);
}

export default function DollarCostAveragingChart() {
    const points = purchases
        .map(({price}, index) => `${xForPurchase(index)},${yForPrice(price)}`)
        .join(' ');

    return (
        <figure className="my-6 rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 sm:p-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                価格変動と購入タイミングのイメージ
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                毎回1万円ずつ購入する例です。価格の動きと購入量の変化を見てみましょう。
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-700 dark:text-gray-300">
                <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="h-0.5 w-5 bg-sky-600 dark:bg-sky-400"/>
                    <span>価格の動き</span>
                </span>
                <span className="inline-flex items-center gap-2">
                    <span aria-hidden="true" className="h-3 w-3 rounded-full bg-emerald-600 dark:bg-emerald-400"/>
                    <span>購入タイミング</span>
                </span>
            </div>
            <svg
                viewBox="0 0 680 300"
                role="img"
                aria-label="価格が上下する中で、等間隔に同じ金額を購入するイメージ"
                className="mt-3 w-full"
            >
                <text x="20" y="24" className="fill-gray-600 text-xs dark:fill-gray-300">
                    価格（円／口）
                </text>
                {priceTicks.map((tick) => {
                    const y = yForPrice(tick);
                    return (
                        <g key={tick}>
                            <line
                                x1={plot.left - 10}
                                y1={y}
                                x2={plot.right + 10}
                                y2={y}
                                className="stroke-gray-200 dark:stroke-gray-600"
                                strokeDasharray="4 4"
                            />
                            <text
                                x={plot.left - 18}
                                y={y + 4}
                                textAnchor="end"
                                className="fill-gray-600 text-xs dark:fill-gray-300"
                            >
                                {tick.toLocaleString('ja-JP')}
                            </text>
                        </g>
                    );
                })}
                {purchases.map(({label, price}, index) => {
                    const x = xForPurchase(index);
                    const y = yForPrice(price);
                    return (
                        <g key={label}>
                            <line
                                x1={x}
                                y1={y}
                                x2={x}
                                y2={plot.bottom}
                                className="stroke-emerald-500 dark:stroke-emerald-400"
                                strokeDasharray="3 4"
                            />
                        </g>
                    );
                })}
                <polyline
                    points={points}
                    fill="none"
                    className="stroke-sky-600 dark:stroke-sky-400"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                />
                {purchases.map(({label, price, quantity}, index) => {
                    const x = xForPurchase(index);
                    const y = yForPrice(price);
                    return (
                        <g key={label}>
                            <text
                                x={x}
                                y={y - 10}
                                textAnchor="middle"
                                className="fill-gray-700 text-xs font-semibold dark:fill-gray-200"
                            >
                                {price.toLocaleString('ja-JP')}円
                            </text>
                            <text
                                x={x}
                                y="207"
                                textAnchor="middle"
                                className="fill-gray-600 text-xs dark:fill-gray-300"
                            >
                                {label}
                            </text>
                            <text
                                x={x}
                                y="245"
                                textAnchor="middle"
                                className="fill-gray-700 text-xs dark:fill-gray-200"
                            >
                                1万円
                            </text>
                            <text
                                x={x}
                                y="275"
                                textAnchor="middle"
                                className="fill-emerald-700 text-sm font-bold dark:fill-emerald-300"
                            >
                                {quantity}口
                            </text>
                            <circle
                                cx={x}
                                cy={y}
                                r="5"
                                className="fill-emerald-600 stroke-white dark:fill-emerald-400 dark:stroke-gray-800"
                                strokeWidth="2"
                            />
                        </g>
                    );
                })}
                <text x="88" y="245" textAnchor="end" className="fill-gray-600 text-xs dark:fill-gray-300">
                    購入金額
                </text>
                <text x="88" y="275" textAnchor="end" className="fill-gray-600 text-xs dark:fill-gray-300">
                    購入量
                </text>
            </svg>
            <figcaption className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                価格が下がると多く、上がると少なく購入する例です。図中の価格は仕組みを示すための仮の数値です。
            </figcaption>
        </figure>
    );
}
