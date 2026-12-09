import type {Metadata} from 'next';
import Link from 'next/link';
import LearningTopicPage from '../LearningTopicPage';
import GpifPortfolioChart from './GpifPortfolioChart';
import StockDiversificationExample from './StockDiversificationExample';

export const metadata: Metadata = {
    title: '分散投資の基本 | お金の学び場',
    description: '資産・地域・銘柄などを分ける分散投資の考え方と限界を学びます。',
};

export default function DiversificationPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="分散投資"
            diagram={{
                title: '投資先を分ける視点',
                description: '投資先を分散しても、市場全体の下落による損失は避けられません。',
                layout: 'comparison',
                items: [
                    {label: '資産', detail: '株式や債券など、異なる資産に分ける。'},
                    {label: '地域・通貨', detail: '複数の国や地域に分ける。'},
                    {label: '銘柄・業種', detail: '特定の会社や業種への集中を避ける。'},
                ],
            }}
            tags={['初心者', '資産形成', '投資手法', '分散', 'リスク']}
            introduction="分散投資は、投資先を複数に分け、一つの資産や銘柄の値動きが資産全体に与える影響を抑えやすくする考え方です。"
            sections={[
                {
                    heading: '資産・地域・銘柄を分ける',
                    body: [
                        '株式や債券などの資産、投資する国や地域、企業や業種など、複数の観点で投資先を分ける方法があります。投資先の値動きが異なる場合、一部の値下がりが資産全体に与える影響を和らげられることがあります。',
                        '株式や債券のほか、金や暗号資産なども投資対象になります。ただし、価格変動の大きさや値動きの特徴はそれぞれ異なり、種類を増やすだけで分散効果が高まるとは限りません。',
                    ],
                    afterBody: (
                        <aside className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
                            <h3 className="font-bold text-gray-900 dark:text-white">例：GPIFの資産配分</h3>
                            <p className="mt-2 leading-7 text-gray-700 dark:text-gray-300">
                                GPIFは年金積立金を運用する機関です。2025年度からの基本ポートフォリオでは、国内債券・外国債券・国内株式・外国株式をそれぞれ25%としています。これは年金運用の目的やリスクを踏まえた配分で、個人向けの推奨割合ではありません。個人の資産配分は、目的や使う時期などに応じて考えましょう。
                            </p>
                            <GpifPortfolioChart/>
                            <a
                                href="https://www.gpif.go.jp/gpif/portfolio.html"
                                className="mt-3 inline-block font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                            >
                                GPIF「基本ポートフォリオの考え方」
                            </a>
                        </aside>
                    ),
                },
                {
                    heading: '銘柄を分けた場合の例',
                    body: '同じ金額を投資しても、1社に集中させるか複数社に分けるかで、1社の株式価値がなくなったときの影響は異なります。',
                    afterBody: <StockDiversificationExample/>,
                },
                {
                    heading: '分散しても損失は起こりうる',
                    body: '市場全体が下落した場合などは、分散していても資産価値が下がる可能性があります。海外の資産は、現地での価格が変わらなくても、為替の変動によって円換算した価値が下がることがあります。',
                },
                {
                    heading: '投資先の中身を確認する',
                    body: '複数の金融商品を持つだけで十分に分散されるとは限りません。商品が投資する資産や地域、組み入れ銘柄を確認し、同じ投資先への重複や偏りがないかを把握しましょう。',
                    afterBody: (
                        <p className="mt-4 leading-7 text-gray-700 dark:text-gray-300">
                            幅広い銘柄を含む指数に連動する商品なら、複数の銘柄にまとめて投資できる場合があります。
                            インデックス投資の仕組みや注意点は、
                            {' '}
                            <Link
                                href="/learn/index-investing"
                                className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                            >
                                インデックス投資の記事
                            </Link>
                            で詳しく解説しています。
                        </p>
                    ),
                },
            ]}
            relatedTopic={{href: '/learn/index-investing', title: 'インデックス投資'}}
            references={[
                {
                    label: '金融庁「NISA早わかりガイドブック」',
                    href: 'https://www.fsa.go.jp/policy/nisa2/book/index.html',
                },
            ]}
            contentReviewedOn="2026年12月9日"
            roadmapHref="/asset-building-roadmap#step-9"
            roadmapProgress={{
                step: 9,
                totalSteps: 10,
                nextHref: '/learn/index-investing',
                nextTitle: 'インデックス投資を学ぶ',
            }}
        />
    );
}
