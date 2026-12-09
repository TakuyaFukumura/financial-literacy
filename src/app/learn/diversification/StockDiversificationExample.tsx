const units = Array.from({length: 10}, (_, index) => index);

export default function StockDiversificationExample() {
    return (
        <figure className="mt-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                    <h4 className="font-bold text-gray-900 dark:text-white">1社に集中</h4>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">1社に10単位を投資</p>
                    <div
                        role="img"
                        aria-label="投資先1社の価値が0になり、10単位すべてを失った状態"
                        className="mt-3 grid grid-cols-5 gap-1"
                    >
                        {units.map((unit) => (
                            <span
                                key={unit}
                                aria-hidden="true"
                                className="flex aspect-square items-center justify-center rounded-sm bg-amber-500 text-white dark:bg-amber-400 dark:text-gray-950"
                            >
                                ×
                            </span>
                        ))}
                    </div>
                    <p className="mt-3 font-semibold text-amber-800 dark:text-amber-300">
                        1社が倒産し株式価値が0になると、10単位の損失（全額）
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                    <h4 className="font-bold text-gray-900 dark:text-white">10社に分散</h4>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">10社に1単位ずつ投資</p>
                    <div
                        role="img"
                        aria-label="10社のうち1社の価値が0になり、9単位が残った状態"
                        className="mt-3 grid grid-cols-5 gap-1"
                    >
                        {units.map((unit) => (
                            <span
                                key={unit}
                                aria-hidden="true"
                                className={`flex aspect-square items-center justify-center rounded-sm text-white dark:text-gray-950 ${
                                    unit === 0
                                        ? 'bg-amber-500 dark:bg-amber-400'
                                        : 'bg-blue-700 dark:bg-blue-400'
                                }`}
                            >
                                {unit === 0 ? '×' : ''}
                            </span>
                        ))}
                    </div>
                    <p className="mt-3 font-semibold text-blue-800 dark:text-blue-300">
                        1社が倒産し株式価値が0になると、1単位の損失（10%）
                    </p>
                </div>
            </div>
            <figcaption className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                単純化した例です。投資額を10単位とし、10社に均等配分、倒産した1社以外の株式価値は変わらないと仮定しています。市場全体や複数社の下落では、損失は10%に限られません。
            </figcaption>
        </figure>
    );
}
