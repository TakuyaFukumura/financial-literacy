export default function IdecoIncomeDeductionDiagram() {
    return (
        <figure
            aria-labelledby="ideco-income-deduction-heading"
            className="my-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800 sm:p-7"
        >
            <h2 id="ideco-income-deduction-heading" className="text-xl font-bold text-gray-900 dark:text-white">
                iDeCoの所得控除で税負担はどう変わる？
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                会社員・扶養なし、企業年金なし、年収350万円、掛金は月2万円のモデルケース（2026年分の所得税で試算）
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                <div className="rounded-xl bg-sky-50 p-4 text-center dark:bg-sky-950/40">
                    <p className="font-bold text-sky-900 dark:text-sky-200">給与収入</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">350万円</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">給与所得控除113万円を差し引く</p>
                </div>
                <p aria-hidden="true" className="text-center text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    →
                </p>
                <div className="rounded-xl bg-gray-50 p-4 text-center dark:bg-gray-700/50">
                    <p className="font-bold text-gray-900 dark:text-white">給与所得</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">237万円</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">基礎控除62万円・社会保険料53万円を想定</p>
                </div>
                <p aria-hidden="true" className="text-center text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    →
                </p>
                <div className="rounded-xl bg-amber-50 p-4 text-center dark:bg-amber-950/40">
                    <p className="font-bold text-amber-900 dark:text-amber-200">iDeCo掛金を控除</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">年24万円</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">月2万円 × 12か月</p>
                </div>
            </div>

            <div className="mt-5 rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
                <h3 className="font-bold text-gray-900 dark:text-white">税額を計算する所得が24万円減る</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                    <div className="rounded-lg bg-white p-4 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">iDeCo控除前の課税所得</p>
                        <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">約122万円</p>
                        <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                            <div className="h-full w-full rounded-full bg-sky-500"/>
                        </div>
                    </div>
                    <p aria-hidden="true" className="text-center font-bold text-emerald-700 dark:text-emerald-300">
                        − 約24万円
                    </p>
                    <div className="rounded-lg bg-white p-4 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">iDeCo控除後の課税所得</p>
                        <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">約98万円</p>
                        <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                            <div className="h-full w-[80%] rounded-full bg-emerald-500"/>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/40">
                <p className="text-center font-bold text-emerald-900 dark:text-emerald-200">年間の税負担軽減額（概算）</p>
                <div className="mt-3 grid gap-3 text-center sm:grid-cols-3">
                    <div className="rounded-lg bg-white p-3 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">所得税など</p>
                        <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">約1.2万円</p>
                    </div>
                    <div className="rounded-lg bg-white p-3 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">住民税（翌年度）</p>
                        <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">約2.4万円</p>
                    </div>
                    <div className="rounded-lg bg-white p-3 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">合計</p>
                        <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">約3.6万円</p>
                    </div>
                </div>
            </div>

            <figcaption className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
                国税庁の調査では中央値が公表されていないため、2025年調査で最も多い給与階級（300万〜400万円）の中間値をモデルにしています。
                所得税率5％・復興特別所得税、住民税率10％として概算。給与所得控除、基礎控除、社会保険料以外の控除は含めていません。
                実際の軽減額は年齢、勤務先の制度、保険料、他の控除などで異なり、住民税への反映は翌年度です。
                所得控除額24万円がそのまま税金から引かれるわけではありません。
            </figcaption>
        </figure>
    );
}
