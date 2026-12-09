import type {Metadata} from 'next';
import Link from 'next/link';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '長期・積立・分散投資 | お金の学び場',
    description: '長期・積立・分散投資の違いを知り、3つのテーマを個別に学べます。',
};

const topics = [
    {
        href: '/learn/long-term-investing',
        title: '長期投資',
        description: '資金を使う時期を考え、時間をかけて運用する視点を学びます。',
    },
    {
        href: '/learn/installment-investing',
        title: '積立投資',
        description: '定期的に購入する方法と、ドル・コスト平均法を学びます。',
    },
    {
        href: '/learn/diversification',
        title: '分散投資',
        description: '資産や地域など投資先を分ける考え方を学びます。',
    },
] as const;

export default function LongTermInstallmentDiversifiedPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="長期・積立・分散投資"
            tags={['初心者', '資産形成', '投資手法', '長期', '積立', '分散', 'リスク']}
            introduction="長期・積立・分散は、投資期間・購入方法・投資先について考える別々の視点です。どれも損失をなくしたり利益を保証したりするものではありません。各テーマを分けて確認しましょう。"
            diagram={{
                title: '3つの視点を個別に学ぶ',
                description: 'それぞれの役割と限界を知り、自分の計画を考える材料にします。',
                layout: 'comparison',
                items: [
                    {label: '長期', detail: '投資期間を考える。'},
                    {label: '積立', detail: '購入方法や時期を考える。'},
                    {label: '分散', detail: '投資先を考える。'},
                ],
            }}
            sections={[
                {
                    heading: '学びたいテーマを選ぶ',
                    body: 'それぞれの考え方と注意点を、個別の記事で確認できます。',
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
            roadmapHref="/asset-building-roadmap#step-7"
        >
            <nav aria-label="長期・積立・分散の各記事" className="mt-8 grid gap-4 sm:grid-cols-3">
                {topics.map((topic) => (
                    <Link
                        key={topic.href}
                        href={topic.href}
                        className="rounded-xl border border-gray-200 bg-white p-5 transition hover:border-emerald-400
                        focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700
                        dark:border-gray-700 dark:bg-gray-800 dark:hover:border-emerald-600
                        dark:focus-visible:outline-emerald-400"
                    >
                        <h2 className="font-bold text-gray-900 dark:text-white">{topic.title}</h2>
                        <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{topic.description}</p>
                        <span className="mt-4 inline-block font-semibold text-emerald-700 dark:text-emerald-400">
                            記事を読む
                        </span>
                    </Link>
                ))}
            </nav>
        </LearningTopicPage>
    );
}
