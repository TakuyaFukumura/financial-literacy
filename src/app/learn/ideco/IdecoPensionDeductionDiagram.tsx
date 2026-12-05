export default function IdecoPensionDeductionDiagram() {
    return (
        <figure
            aria-labelledby="ideco-pension-deduction-heading"
            className="my-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800 sm:p-7"
        >
            <h2 id="ideco-pension-deduction-heading" className="text-xl font-bold text-gray-900 dark:text-white">
                年金形式では公的年金とiDeCo年金を合算
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                65歳以上、その他の所得が1,000万円以下のモデルケース
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                <div className="rounded-xl bg-sky-50 p-4 text-center dark:bg-sky-950/40">
                    <p className="font-bold text-sky-900 dark:text-sky-200">公的年金</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">年180万円</p>
                </div>
                <p aria-hidden="true" className="text-center text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    ＋
                </p>
                <div className="rounded-xl bg-amber-50 p-4 text-center dark:bg-amber-950/40">
                    <p className="font-bold text-amber-900 dark:text-amber-200">iDeCoの年金</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">年60万円</p>
                </div>
                <p aria-hidden="true" className="text-center text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    →
                </p>
                <div className="rounded-xl bg-gray-50 p-4 text-center dark:bg-gray-700/50">
                    <p className="font-bold text-gray-900 dark:text-white">公的年金等の収入</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">合計240万円</p>
                </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                <div className="rounded-xl bg-emerald-50 p-4 text-center dark:bg-emerald-950/40">
                    <p className="font-bold text-emerald-900 dark:text-emerald-200">公的年金等控除</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">110万円</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">65歳以上・収入330万円以下</p>
                </div>
                <p aria-hidden="true" className="text-center text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    →
                </p>
                <div className="rounded-xl bg-gray-50 p-4 text-center dark:bg-gray-700/50">
                    <p className="font-bold text-gray-900 dark:text-white">公的年金等に係る雑所得</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">130万円</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">240万円 − 110万円</p>
                </div>
            </div>

            <figcaption className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
                iDeCoを年金形式で受け取ると公的年金等に含まれ、公的年金と合算して控除を一度適用します。
                公的年金は、中央値そのものは公表されていないため、受給権者の階級別データを参考にした目安です。
                130万円は公的年金等に係る雑所得で、基礎控除などを差し引く前の金額です。
                年金額は説明用の仮定であり、実際の控除額や税額は年齢、他の所得、受取額などで異なります。
            </figcaption>
        </figure>
    );
}
