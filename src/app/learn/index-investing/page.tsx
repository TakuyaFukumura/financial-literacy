import type {Metadata} from 'next';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: 'インデックス投資の基本 | お金の学び場',
    description: 'インデックス投資の仕組みや分散効果、リスクと商品選びの確認点を学びます。',
};

export default function IndexInvestingPage() {
    return (
        <LearningTopicPage
            category="投資信託の基礎"
            title="インデックス投資"
            diagram={{
                title: '指数に連動することを目指す仕組み',
                description: '指数に含まれる資産へ分散できる場合がありますが、市場全体の値下がりは避けられません。',
                layout: 'flow',
                items: [
                    {label: '指数', detail: '市場や資産の値動きを表す基準。'},
                    {label: '投資信託', detail: '指数に連動する運用成果を目指す商品を選ぶ。'},
                    {label: '確認すること', detail: '投資対象・連動の方法・手数料・値下がりリスクを確認する。'},
                ],
            }}
            tags={['初心者', '投資信託', '投資手法', '分散', 'リスク']}
            introduction="インデックス投資とは、日経平均株価など特定の指数に連動する運用成果を目指す投資方法です。投資信託やETFを通じて、指数を構成する複数の資産に投資する方法があります。"
            sections={[
                {
                    heading: '指数に連動することを目指す',
                    body: 'インデックスファンドは、決められた指数と同じような値動きを目指して運用されます。実際の運用成果は指数と完全には一致せず、信託報酬などの費用や運用上の差が影響します。',
                },
                {
                    heading: '市場の平均的な値動きに沿った成果を目指せる',
                    body: '選んだ指数が表す市場の平均的な値動きに沿った運用成果を目指せることが、メリットの一つです。実際の成果は信託報酬などの費用や指数との連動差によって異なります。',
                },
                {
                    heading: '分散投資につながることがある',
                    body: '幅広い銘柄や地域を含む指数に連動する商品なら、一つの商品を通じて多くの資産に投資できる場合があります。ただし、指数の種類によっては特定の国や業種、銘柄への比重が大きく、十分に分散されているとは限りません。',
                },
                {
                    heading: '市場全体の値下がりは避けられない',
                    body: '指数に連動する投資でも、相場全体が下がれば資産価値が下がり、元本割れすることがあります。過去の実績は将来の利益を保証しません。外貨建て資産を含む場合は為替変動も影響します。',
                },
                {
                    heading: '全世界株式インデックスファンドを確認する',
                    body: '全世界株式インデックスファンドは、全世界の株式を対象とする指数への連動を目指す投資信託です。商品によって連動を目指す指数や対象範囲、国・地域・銘柄の構成、費用が異なります。世界中の株式に分散しても、株価や為替の変動で資産価値が下がる可能性があり、元本は保証されません。目論見書や運用報告書で、連動対象の指数、投資対象、信託報酬などを確認しましょう。',
                    afterBody: (
                        <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                            具体例として、全世界株式ETFのVTは約1万銘柄を保有しています。
                            保有銘柄数は変動し、銘柄数だけで分散の度合いが決まるわけではありません。
                            詳細は
                            {' '}
                            <a
                                href="https://investor.vanguard.com/investment-products/etfs/profile/vt"
                                className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                            >
                                VanguardのVT公式情報
                            </a>
                            で確認できます。
                        </p>
                    ),
                },
                {
                    heading: '指数と費用を確認する',
                    body: '商品を比較するときは、連動を目指す指数、投資対象やその構成、信託報酬などの費用、指数との連動状況を確認しましょう。投資目的やリスク許容度に合うかを考え、手数料や税金も含めた全体の成果を見ることが大切です。',
                    afterBody: (
                        <aside className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
                            <h3 className="font-bold text-gray-900 dark:text-white">
                                信託報酬の低コスト例（年率・税込）
                            </h3>
                            <ul className="mt-3 space-y-2 leading-7 text-gray-700 dark:text-gray-300">
                                <li>
                                    投資信託：全世界株式インデックス型で年0.05775%以内の例があります
                                    （
                                    <a
                                        href="https://www.am.mufg.jp/pdf/seimokuromi/253425/253425_20260725.pdf"
                                        className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                                    >
                                        eMAXIS Slim 全世界株式（オール・カントリー）の目論見書
                                    </a>
                                    ）。
                                </li>
                                <li>
                                    ETF：TOPIX連動型で年0.0495%以内の例があります
                                    （
                                    <a
                                        href="https://www.blackrock.com/jp/individual/ja/ishares/tse-series"
                                        className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                                    >
                                        iシェアーズ・コア TOPIX ETF
                                    </a>
                                    ）。
                                </li>
                            </ul>
                            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                低コスト商品の信託報酬は年0.05%前後から見られますが、指数や投資対象が異なるため、単純には比較できません。ここに挙げた料率は各種類の絶対的な最安値ではなく、変更されることもあります。投資信託のその他費用や、ETFの売買手数料・売買価格と基準価額の差も確認しましょう。
                            </p>
                        </aside>
                    ),
                },
            ]}
            relatedTopic={{href: '/learn/nisa', title: 'NISA'}}
            relatedTopicLabel="関連記事"
            references={[
                {
                    label: '金融庁「NISA特設ウェブサイト 資料コーナー」',
                    href: 'https://www.fsa.go.jp/policy/nisa2/book/index.html',
                },
            ]}
            contentReviewedOn="2026年12月9日"
            roadmapHref="/asset-building-roadmap#step-9"
            roadmapProgress={{
                step: 9,
                totalSteps: 10,
                nextHref: '/learn/nisa',
                nextTitle: 'NISAの仕組みを知る',
            }}
        />
    );
}
