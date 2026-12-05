import {
    calculateIdecoUsagePlan,
    IDECO_USAGE_PLAN,
    IDECO_USAGE_RETURN_RATES,
} from './idecoUsagePlanCalculations';
import IdecoRetirementDeductionChart from './IdecoRetirementDeductionChart';

const yenFormatter = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 0});
const manYenFormatter = new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 1});

function formatYen(amount: number) {
    return `${yenFormatter.format(amount)}円`;
}

function formatManYen(amount: number) {
    return `${manYenFormatter.format(amount / 10_000)}万円`;
}

function formatTruncatedManYen(amount: number) {
    return `${yenFormatter.format(Math.floor(amount / 10_000))}万円`;
}

export default function IdecoUsagePlanSimulation() {
    const results = IDECO_USAGE_RETURN_RATES.map((rate) => calculateIdecoUsagePlan(rate));
    const totalContributions = results[0].totalContributions;
    const retirementIncomeDeduction = results[0].retirementIncomeDeduction;

    return (
        <figure
            aria-labelledby="ideco-usage-plan-simulation-heading"
            className="my-8 rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-gray-800 sm:p-7"
        >
            <h2
                id="ideco-usage-plan-simulation-heading"
                className="text-xl font-bold text-gray-900 dark:text-white"
            >
                iDeCo活用モデルの運用利回り別試算
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                30歳から60歳まで、掛金を毎月末に拠出して運用するモデルです。
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-sky-50 p-4 dark:bg-sky-950/40">
                    <p className="font-bold text-sky-900 dark:text-sky-200">30歳から40歳まで</p>
                    <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                        月{formatYen(IDECO_USAGE_PLAN.minimumMonthlyContribution)}
                    </p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">120か月で{formatManYen(
                        IDECO_USAGE_PLAN.minimumMonthlyContribution * IDECO_USAGE_PLAN.minimumContributionMonths
                    )}</p>
                </div>
                <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-950/40">
                    <p className="font-bold text-amber-900 dark:text-amber-200">40歳から60歳まで</p>
                    <p className="mt-1 text-lg font-bold text-gray-900 dark:text-white">
                        月{formatYen(IDECO_USAGE_PLAN.maximumMonthlyContribution)}
                    </p>
                    <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">240か月で{formatManYen(
                        IDECO_USAGE_PLAN.maximumMonthlyContribution * IDECO_USAGE_PLAN.maximumContributionMonths
                    )}</p>
                </div>
            </div>

            <p className="mt-4 rounded-lg bg-gray-50 p-4 text-sm font-semibold text-gray-900 dark:bg-gray-700/50 dark:text-white">
                合計拠出額：{formatManYen(totalContributions)} ／ 退職所得控除額：{formatManYen(retirementIncomeDeduction)}
            </p>

            <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                    <caption className="mb-2 text-left font-semibold text-gray-900 dark:text-white">
                        想定利回り別の60歳時点の試算
                    </caption>
                    <thead>
                        <tr className="border-b border-gray-300 dark:border-gray-600">
                            <th scope="col" className="px-3 py-2 font-semibold text-gray-900 dark:text-white">年率</th>
                            <th scope="col" className="px-3 py-2 font-semibold text-gray-900 dark:text-white">
                                見込資産額
                            </th>
                            <th scope="col" className="px-3 py-2 font-semibold text-gray-900 dark:text-white">
                                課税退職所得の目安
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.map((result) => (
                            <tr key={result.annualReturn} className="border-b border-gray-200 dark:border-gray-700">
                                <th scope="row" className="px-3 py-3 font-semibold text-gray-900 dark:text-white">
                                    {result.annualReturn.toLocaleString('ja-JP', {style: 'percent', maximumFractionDigits: 0})}
                                </th>
                                <td className="px-3 py-3 text-gray-700 dark:text-gray-300">
                                    {formatTruncatedManYen(result.balanceAtEnd)}
                                </td>
                                <td className="px-3 py-3 text-gray-700 dark:text-gray-300">
                                    {formatTruncatedManYen(result.taxableRetirementIncome)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <IdecoRetirementDeductionChart/>

            <figcaption className="mt-4 space-y-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                <p>
                    退職所得控除額は掛金拠出月数360か月を30年として計算しています。見込資産額は、毎月末に拠出し、
                    年率を月次換算して運用した概算です。運用益は保証されず、手数料・物価変動は含みません。
                </p>
                <p>
                    課税退職所得の目安は「一時金額 − 退職所得控除額」の2分の1で計算し、0円を下回らないものとしています。
                    実際の税額ではなく、会社の退職金などによる控除調整も含めていません。
                </p>
            </figcaption>
        </figure>
    );
}
