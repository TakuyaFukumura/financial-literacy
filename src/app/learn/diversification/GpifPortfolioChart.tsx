const assets = [
    {label: '国内債券', color: 'bg-sky-600 dark:bg-sky-400', fill: 'fill-sky-600 dark:fill-sky-400', path: 'M100 100 L100 10 A90 90 0 0 1 190 100 Z', x: 140, y: 62},
    {label: '外国債券', color: 'bg-emerald-600 dark:bg-emerald-400', fill: 'fill-emerald-600 dark:fill-emerald-400', path: 'M100 100 L190 100 A90 90 0 0 1 100 190 Z', x: 140, y: 145},
    {label: '国内株式', color: 'bg-amber-600 dark:bg-amber-400', fill: 'fill-amber-600 dark:fill-amber-400', path: 'M100 100 L100 190 A90 90 0 0 1 10 100 Z', x: 60, y: 145},
    {label: '外国株式', color: 'bg-violet-600 dark:bg-violet-400', fill: 'fill-violet-600 dark:fill-violet-400', path: 'M100 100 L10 100 A90 90 0 0 1 100 10 Z', x: 60, y: 62},
] as const;

export default function GpifPortfolioChart() {
    return (
        <figure className="mt-4 grid items-center gap-4 sm:grid-cols-[220px_1fr]">
            <svg
                viewBox="0 0 200 200"
                role="img"
                aria-label="GPIFの基本ポートフォリオ。国内債券、外国債券、国内株式、外国株式がそれぞれ25パーセント"
                className="mx-auto w-full max-w-[220px]"
            >
                {assets.map((asset) => (
                    <path
                        key={asset.label}
                        d={asset.path}
                        className={`${asset.fill} stroke-white dark:stroke-gray-900`}
                        strokeWidth="2"
                    />
                ))}
                {assets.map((asset) => (
                    <text
                        key={asset.label}
                        x={asset.x}
                        y={asset.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-white text-[12px] font-bold"
                    >
                        25%
                    </text>
                ))}
            </svg>
            <ul aria-label="基本ポートフォリオの内訳" className="grid gap-2 sm:grid-cols-2">
                {assets.map((asset) => (
                    <li key={asset.label} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <span aria-hidden="true" className={`h-3 w-3 shrink-0 rounded-sm ${asset.color}`}/>
                        <span>{asset.label}</span>
                        <span className="ml-auto font-semibold">25%</span>
                    </li>
                ))}
            </ul>
        </figure>
    );
}
