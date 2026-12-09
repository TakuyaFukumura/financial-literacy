import type {Metadata} from 'next';
import Link from 'next/link';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '長期投資の基本 | お金の学び場',
    description: '長期投資の考え方や、運用期間と値下がりリスクについて学びます。',
};

export default function LongTermInvestingPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="長期投資"
            diagram={{
                title: '長期投資で考えること',
                description: '運用期間が長くても、利益が保証されるわけではありません。',
                layout: 'steps',
                items: [
                    {label: '使う時期を考える', detail: '目的に合わせて、いつ使うお金かを確認する。'},
                    {label: '値下がりを想定する', detail: '長い期間でも、必要な時期に資産価値が下がる可能性がある。'},
                    {label: '無理のない計画にする', detail: '値動きがあっても続けられる金額と期間を考える。'},
                ],
            }}
            tags={['初心者', '資産形成', '投資手法', '長期', 'リスク']}
            introduction="長期投資は、資金を使う時期や目的を考え、短期的な値動きだけで判断せずに運用する考え方です。長く保有すれば必ず利益が出るという意味ではありません。"
            sections={[
                {
                    heading: '使う時期から運用期間を考える',
                    body: '投資を始める前に、資金を使う目的と時期を整理します。近いうちに使う予定のあるお金は、値下がりしたときに回復を待てないことがあるため、生活費や近い将来の支出とは分けて考えましょう。',
                    afterBody: (
                        <aside className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
                            <h3 className="font-bold text-gray-900 dark:text-white">
                                例：30歳で老後資金を考える
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                                仮に65歳ごろから使い始めるなら、最初に使うまで約35年あります。ただし、老後資金をその日に一括で使うわけではありません。使う時期の近い分と先の分を分け、年金などの収入見込みも考慮して、いつ必要になる資金かを整理します。
                            </p>
                        </aside>
                    ),
                },
                {
                    heading: '利益を再投資すると複利の効果が期待できる',
                    body: '運用で得た利益を再投資すると、その利益も次の運用対象となり、長い期間で複利の影響が大きくなる場合があります。',
                    afterBody: (
                        <p className="leading-7 text-gray-700 dark:text-gray-300">
                            <Link
                                href="/learn/compound-interest"
                                className="font-semibold text-emerald-700 underline underline-offset-2
                                hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                            >
                                複利の仕組みと試算を詳しく読む
                            </Link>
                        </p>
                    ),
                },
                {
                    heading: '長期でも値下がりや元本割れは起こりうる',
                    body: '市場環境によっては、運用中に資産価値が大きく下がったり、長い期間を経ても元本を下回ったりする可能性があります。長期保有は利益や損失回避を保証するものではありません。',
                    afterBody: (
                        <div className="mt-5">
                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse text-left text-sm">
                                    <caption className="mb-3 text-left font-semibold text-gray-900 dark:text-white">
                                        S&amp;P 500の主な過去の下落（終値ベース）
                                    </caption>
                                    <thead>
                                        <tr className="border-b border-gray-300 dark:border-gray-600">
                                            <th scope="col" className="px-3 py-2 font-semibold">市場の局面</th>
                                            <th scope="col" className="px-3 py-2 font-semibold">高値から安値まで</th>
                                            <th scope="col" className="px-3 py-2 text-right font-semibold">下落率</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b border-gray-200 dark:border-gray-700">
                                            <th scope="row" className="px-3 py-2 font-medium">ITバブル崩壊</th>
                                            <td className="px-3 py-2">2000年3月24日〜2002年10月9日</td>
                                            <td className="px-3 py-2 text-right">-49.1%</td>
                                        </tr>
                                        <tr className="border-b border-gray-200 dark:border-gray-700">
                                            <th scope="row" className="px-3 py-2 font-medium">世界金融危機</th>
                                            <td className="px-3 py-2">2007年10月9日〜2009年3月9日</td>
                                            <td className="px-3 py-2 text-right">-56.8%</td>
                                        </tr>
                                        <tr className="border-b border-gray-200 dark:border-gray-700">
                                            <th scope="row" className="px-3 py-2 font-medium">コロナ禍の急落</th>
                                            <td className="px-3 py-2">2020年2月19日〜3月23日</td>
                                            <td className="px-3 py-2 text-right">-33.9%</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                米国株の代表的な指数の一例です。下落率は配当を含まない米ドル建て指数の終値で計算した高値から安値までの値で、円建ての投資信託の値動きとは異なります。過去の下落幅が将来の下落を予測するものではありません。
                            </p>
                        </div>
                    ),
                },
                {
                    heading: '無理なく続けられる計画を立てる',
                    body: '投資額や運用期間は、収入・支出、資金を使う時期、値下がりにどの程度耐えられるかを踏まえて考えます。家計や目的が変わったときには、計画を見直しましょう。',
                },
            ]}
            relatedTopic={{href: '/learn/installment-investing', title: '積立投資'}}
            references={[
                {
                    label: '金融庁「NISA早わかりガイドブック」',
                    href: 'https://www.fsa.go.jp/policy/nisa2/book/index.html',
                },
                {
                    label: 'History of Market「S&P 500 Historical Drawdowns」',
                    href: 'https://historyofmarket.com/sp500/drawdown/',
                },
            ]}
            contentReviewedOn="2026年12月9日"
            roadmapHref="/asset-building-roadmap#step-7"
            roadmapProgress={{
                step: 7,
                totalSteps: 10,
                nextHref: '/learn/installment-investing',
                nextTitle: '積立投資を学ぶ',
            }}
        />
    );
}
