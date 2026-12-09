const units = Array.from({length: 100}, (_, index) => index);

export default function StockDiversificationExample() {
    return (
        <figure className="mt-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                    <h4 className="font-bold text-gray-900 dark:text-white">1社に集中</h4>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">1社に100単位を投資</p>
                    <div
                        role="img"
                        aria-label="投資先1社の価値が0になり、100単位すべてを失った状態"
                        className="mt-3 grid grid-cols-10 gap-1"
                    >
                        {units.map((unit) => (
                            <span
                                key={unit}
                                aria-hidden="true"
                                className="aspect-square rounded-sm bg-rose-600 dark:bg-rose-400"
                            />
                        ))}
                    </div>
                    <p className="mt-3 font-semibold text-rose-700 dark:text-rose-300">
                        1社が倒産し株式価値が0になると、100単位の損失（全額）
                    </p>
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                    <h4 className="font-bold text-gray-900 dark:text-white">100社に分散</h4>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">100社に1単位ずつ投資</p>
                    <div
                        role="img"
                        aria-label="100社のうち1社の価値が0になり、99単位が残った状態"
                        className="mt-3 grid grid-cols-10 gap-1"
                    >
                        {units.map((unit) => (
                            <span
                                key={unit}
                                aria-hidden="true"
                                className={`aspect-square rounded-sm ${
                                    unit === 0
                                        ? 'bg-rose-600 dark:bg-rose-400'
                                        : 'bg-emerald-600 dark:bg-emerald-400'
                                }`}
                            />
                        ))}
                    </div>
                    <p className="mt-3 font-semibold text-emerald-700 dark:text-emerald-300">
                        1社が倒産し株式価値が0になると、1単位の損失（約1%）
                    </p>
                </div>
            </div>
            <figcaption className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                単純化した例です。投資額を100単位とし、100社に均等配分、倒産した1社以外の株式価値は変わらないと仮定しています。市場全体や複数社の下落では、損失は約1%に限られません。
            </figcaption>
        </figure>
    );
}
