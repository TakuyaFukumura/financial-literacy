import type {Metadata} from 'next';
import Link from 'next/link';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '積立投資の基本 | お金の学び場',
    description: '積立投資とドル・コスト平均法の仕組みや注意点を学びます。',
};

export default function InstallmentInvestingPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="積立投資"
            diagram={{
                title: '積立とドル・コスト平均法',
                description: '定期的に購入する方法と、一定額ずつ購入する方法を区別して考えます。',
                layout: 'comparison',
                items: [
                    {label: '積立投資', detail: '決まった間隔で購入を続ける。'},
                    {label: 'ドル・コスト平均法', detail: '定期的に一定額ずつ購入する積立方法。'},
                    {label: '注意点', detail: '価格変動リスクや損失はなくならない。'},
                ],
            }}
            tags={['初心者', '資産形成', '投資手法', '積立', 'リスク']}
            introduction="積立投資は、決まった間隔で金融商品を購入する方法です。購入額を一定にするドル・コスト平均法は、その方法の一つです。どちらも利益を保証するものではありません。"
            sections={[
                {
                    heading: '積立投資は定期的に購入する方法',
                    body: '一度にまとめて購入するのではなく、決まった間隔で購入を続けます。購入額や購入頻度は設定によって異なります。家計に無理のない金額で続けられるか、途中で資金が必要にならないかを確認しましょう。',
                },
                {
                    heading: 'ドル・コスト平均法は積立方法の一つ',
                    body: '価格が変動する商品を、定期的に一定額ずつ購入する方法です。価格が低いときは多く、高いときは少なく購入します。ただし、平均購入価格が必ず下がるわけではなく、利益が出ることや損失を避けることも保証されません。',
                    afterBody: (
                        <p className="leading-7 text-gray-700 dark:text-gray-300">
                            <Link
                                href="/learn/dollar-cost-averaging"
                                className="font-semibold text-emerald-700 underline underline-offset-2
                                hover:text-emerald-900 dark:text-emerald-400 dark:hover:text-emerald-300"
                            >
                                ドル・コスト平均法の詳しい仕組みと注意点を読む
                            </Link>
                        </p>
                    ),
                },
                {
                    heading: '積立でも投資対象のリスクは残る',
                    body: '相場が下がれば、積み立てた資産の評価額が購入金額を下回ることがあります。購入時期を分けることだけで価格変動リスクがなくなるわけではありません。投資対象や費用を確認し、無理なく続けられる計画にしましょう。',
                },
            ]}
            relatedTopic={{href: '/learn/diversification', title: '分散投資'}}
            references={[
                {
                    label: '金融庁「NISA早わかりガイドブック」',
                    href: 'https://www.fsa.go.jp/policy/nisa2/book/index.html',
                },
            ]}
            contentReviewedOn="2026年12月9日"
            roadmapHref="/asset-building-roadmap#step-8"
            roadmapProgress={{
                step: 8,
                totalSteps: 10,
                nextHref: '/learn/diversification',
                nextTitle: '分散投資を学ぶ',
            }}
        />
    );
}
