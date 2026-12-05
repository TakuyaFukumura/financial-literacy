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
                会社員・扶養なし、企業年金なし、給与収入400万円、掛金は月6万2,000円のモデルケース
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                <div className="rounded-xl bg-sky-50 p-4 text-center dark:bg-sky-950/40">
                    <p className="font-bold text-sky-900 dark:text-sky-200">給与収入</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">400万円</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">給与所得控除124万円を差し引く</p>
                </div>
                <p aria-hidden="true" className="text-center text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    →
                </p>
                <div className="rounded-xl bg-gray-50 p-4 text-center dark:bg-gray-700/50">
                    <p className="font-bold text-gray-900 dark:text-white">給与所得</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">276万円</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">基礎控除62万円・社会保険料60万円を想定</p>
                </div>
                <p aria-hidden="true" className="text-center text-xl font-bold text-emerald-700 dark:text-emerald-300">
                    →
                </p>
                <div className="rounded-xl bg-amber-50 p-4 text-center dark:bg-amber-950/40">
                    <p className="font-bold text-amber-900 dark:text-amber-200">iDeCo掛金を控除</p>
                    <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">年74万4,000円</p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">月6万2,000円 × 12か月</p>
                </div>
            </div>

            <div className="mt-5 rounded-xl bg-gray-50 p-4 dark:bg-gray-700/50">
                <h3 className="font-bold text-gray-900 dark:text-white">税額を計算する所得が24万円減る</h3>
                <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                    <div className="rounded-lg bg-white p-4 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">iDeCo控除前の課税所得</p>
                        <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">約154万円</p>
                        <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                            <div className="h-full w-full rounded-full bg-sky-500"/>
                        </div>
                    </div>
                    <p aria-hidden="true" className="text-center font-bold text-emerald-700 dark:text-emerald-300">
                        − 約74万4,000円
                    </p>
                    <div className="rounded-lg bg-white p-4 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">iDeCo控除後の課税所得</p>
                        <p className="mt-1 text-xl font-bold text-gray-900 dark:text-white">約79万6,000円</p>
                        <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-gray-200 dark:bg-gray-700">
                            <div className="h-full w-[52%] rounded-full bg-emerald-500"/>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/40">
                <p className="text-center font-bold text-emerald-900 dark:text-emerald-200">年間の税負担軽減額（概算）</p>
                <div className="mt-3 grid gap-3 text-center sm:grid-cols-3">
                    <div className="rounded-lg bg-white p-3 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">所得税など</p>
                        <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">約3.8万円</p>
                    </div>
                    <div className="rounded-lg bg-white p-3 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">住民税（翌年度）</p>
                        <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">約7.4万円</p>
                    </div>
                    <div className="rounded-lg bg-white p-3 dark:bg-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-300">合計</p>
                        <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">約11.2万円</p>
                    </div>
                </div>
            </div>

            <figcaption className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
                2026年12月1日施行の制度改正後、企業年金のない会社員（第2号加入者）の掛金上限（月額6万2,000円）を12か月拠出した年換算例です。
                給与所得控除は124万円、基礎控除は62万円、社会保険料は60万円と仮定し、所得税率5％・復興特別所得税、住民税率10％で概算しています。
                実際の限度額や軽減額は勤務先の制度、年齢、保険料、他の控除などで異なり、住民税への反映は翌年度です。
                所得控除額74万4,000円がそのまま税金から引かれるわけではありません。
            </figcaption>
        </figure>
    );
}
