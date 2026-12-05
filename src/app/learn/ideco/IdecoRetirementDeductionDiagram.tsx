export default function IdecoRetirementDeductionDiagram() {
    return (
        <figure
            aria-labelledby="ideco-retirement-deduction-heading"
            className="my-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800 sm:p-7"
        >
            <h2 id="ideco-retirement-deduction-heading" className="text-xl font-bold text-gray-900 dark:text-white">
                iDeCoの積立期間と退職所得控除
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                iDeCoを一時金で受け取る場合、掛金を拠出した期間をもとに控除額を計算します。
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                <div className="rounded-xl bg-sky-50 p-4 text-center dark:bg-sky-950/40">
                    <p className="font-bold text-sky-900 dark:text-sky-200">掛金を拠出した月数</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">積立期間</p>
                </div>
                <p aria-hidden="true" className="text-center text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    →
                </p>
                <div className="rounded-xl bg-emerald-50 p-4 text-center dark:bg-emerald-950/40">
                    <p className="font-bold text-emerald-900 dark:text-emerald-200">年数に換算</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">1年未満は切り上げ</p>
                </div>
                <p aria-hidden="true" className="text-center text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    →
                </p>
                <div className="rounded-xl bg-amber-50 p-4 text-center dark:bg-amber-950/40">
                    <p className="font-bold text-amber-900 dark:text-amber-200">退職所得控除額</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">年数に応じて計算</p>
                </div>
            </div>

            <div className="mt-6 rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
                <h3 className="font-bold text-gray-900 dark:text-white">積立期間ごとの計算例</h3>
                <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                    <li className="rounded-lg bg-white p-4 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">10年</p>
                        <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">400万円</p>
                        <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">40万円 × 10年</p>
                        <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                            <div className="h-full w-[27%] rounded-full bg-sky-500"/>
                        </div>
                    </li>
                    <li className="rounded-lg bg-white p-4 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">20年</p>
                        <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">800万円</p>
                        <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">40万円 × 20年</p>
                        <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                            <div className="h-full w-[53%] rounded-full bg-emerald-500"/>
                        </div>
                    </li>
                    <li className="rounded-lg bg-white p-4 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">30年</p>
                        <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">1,500万円</p>
                        <p className="mt-1 text-xs text-gray-600 dark:text-gray-300">800万円 + 70万円 × 10年</p>
                        <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                            <div className="h-full w-full rounded-full bg-amber-500"/>
                        </div>
                    </li>
                </ul>
            </div>

            <figcaption className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
                20年以下は「40万円 × 年数」（最低80万円）、20年を超える部分は「800万円 + 70万円 × 超過年数」で計算します。
                会社の退職金などがある場合は、受取時期や期間の重なりによって控除額が調整されることがあります。
                これは控除額の計算例で、税額や将来の受取額を示すものではありません。
            </figcaption>
        </figure>
    );
}
