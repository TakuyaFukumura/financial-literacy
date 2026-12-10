import type {Metadata} from 'next';
import Link from 'next/link';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: 'インデックス投資の基本 | お金の学び場',
    description: '指数に連動する投資信託やETFの仕組み、費用、商品選びの確認点を学びます。',
};

export default function IndexInvestingPage() {
    return (
        <LearningTopicPage
            category="投資信託の基礎"
            title="インデックス投資"
            diagram={{
                title: '指数に連動することを目指す仕組み',
                description: '指数に連動する商品を通じて、その指数が表す市場への投資を目指します。',
                layout: 'flow',
                items: [
                    {label: '指数', detail: '市場や資産の値動きを表す基準。'},
                    {label: '投資信託', detail: '指数に連動する運用成果を目指す商品を選ぶ。'},
                    {label: '確認すること', detail: '投資対象・連動の方法・手数料・値下がりリスクを確認する。'},
                ],
            }}
            tags={['初心者', '投資信託', '投資手法', '分散', 'リスク']}
            introduction="インデックス投資とは、日経平均株価など特定の指数に連動する運用成果を目指す投資方法です。投資信託やETFなどで利用できます。"
            sections={[
                {
                    heading: '指数に連動することを目指す',
                    body: 'インデックスファンドは、決められた指数と同じような値動きを目指して運用されます。実際の運用成果は指数と完全には一致せず、信託報酬などの費用や運用上の差が影響します。',
                },
                {
                    heading: '市場の平均的な値動きに沿った成果を目指せる',
                    body: '個別銘柄を選んで市場平均を上回ろうとするのではなく、選んだ指数が表す市場全体の値動きに沿った成果を目指せます。値動きや損失が小さくなるとは限りません。',
                },
                {
                    heading: '指数の構成を確認する',
                    body: '指数によって投資対象や、各国・業種・銘柄の比重が異なります。どの範囲に投資するかは、指数の構成を確認しましょう。',
                    afterBody: (
                        <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                            分散の考え方や、分散しても残るリスクについては、
                            {' '}
                            <Link
                                href="/learn/diversification"
                                className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                            >
                                分散投資の記事
                            </Link>
                            で解説しています。
                        </p>
                    ),
                },
                {
                    heading: '元本割れすることもある',
                    body: 'インデックスファンドも価格が下がり、元本割れすることがあります。過去の実績は将来の利益を保証しません。',
                },
                {
                    heading: '全世界株式インデックスファンドを確認する',
                    body: '全世界株式インデックスファンドは、全世界の株式を対象とする指数への連動を目指す投資信託です。商品によって連動を目指す指数や対象範囲、国・地域・銘柄の構成が異なります。目論見書や運用報告書で、連動対象の指数や投資対象を確認しましょう。',
                    afterBody: (
                        <>
                            <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                                一部の金融機関では、投資信託を100円から購入できる場合があります。最低購入額や対象商品は金融機関や注文方法によって異なります。
                                少額でも元本割れする可能性があります。購入条件の例は
                                {' '}
                                <a
                                    href="https://support.matsui.co.jp/faq/show/11353?site_domain=faq"
                                    className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                                >
                                    松井証券の公式FAQ
                                </a>
                                {'で確認できます。'}
                            </p>
                            <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                                具体例として、全世界株式ETFのVTは2026年12月9日に確認した時点で約1万銘柄を保有しています。
                                保有銘柄数は変動し、銘柄数だけで分散の度合いが決まるわけではありません。
                                詳細は
                                {' '}
                                <a
                                    href="https://investor.vanguard.com/investment-products/etfs/profile/vt"
                                    className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                                >
                                    VanguardのVT公式情報
                                </a>
                                {'で確認できます。'}
                            </p>
                        </>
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
                                    {'（'}
                                    <a
                                        href="https://www.am.mufg.jp/pdf/seimokuromi/253425/253425_20260725.pdf"
                                        className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                                    >
                                        eMAXIS Slim 全世界株式（オール・カントリー）の目論見書
                                    </a>
                                    {'）。'}
                                </li>
                                <li>
                                    ETF：TOPIX連動型で年0.0495%以内の例があります
                                    {'（'}
                                    <a
                                        href="https://www.blackrock.com/jp/individual/ja/ishares/tse-series"
                                        className="font-semibold text-emerald-700 underline underline-offset-2 dark:text-emerald-400"
                                    >
                                        iシェアーズ・コア TOPIX ETF
                                    </a>
                                    {'）。'}
                                </li>
                            </ul>
                            <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                低コスト商品の信託報酬は年0.05%前後から見られますが、指数や投資対象が異なるため、単純には比較できません。ここに挙げた料率は各種類の絶対的な最安値ではなく、変更されることもあります。投資信託のその他費用や、ETFの売買手数料・売買価格と基準価額の差も確認しましょう。
                            </p>
                        </aside>
                    ),
                },
                {
                    heading: 'もっと学びたい人へ',
                    body: 'インデックス投資や株式市場について深く知りたい人向けの参考書です。',
                    afterBody: (
                        <ul className="mt-4 space-y-4 leading-7 text-gray-700 dark:text-gray-300">
                            <li>
                                <span className="font-semibold">
                                    『インデックス投資は勝者のゲーム』
                                </span>
                                {' '}著者：ジョン・C・ボーグル。低コストのインデックス投資を重視する考え方を深く知りたい人に。
                            </li>
                            <li>
                                <span className="font-semibold">
                                    『ウォール街のランダム・ウォーカー』
                                </span>
                                {' '}著者：バートン・マルキール。株式市場の仕組みや、インデックス運用を含む投資方法を広く学びたい人に。
                            </li>
                        </ul>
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
            contentReviewedOn="2026年12月10日"
            roadmapHref="/asset-building-roadmap#step-9"
            roadmapProgress={{
                step: 9,
                totalSteps: 10,
                progressLabel: '資産形成ロードマップ：地点9の続き',
                nextHref: '/learn/nisa',
                nextTitle: 'NISAの仕組みを知る',
            }}
        />
    );
}
