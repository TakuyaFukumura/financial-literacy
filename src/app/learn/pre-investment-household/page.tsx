import type {Metadata} from 'next';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '家計の現状を把握する方法 | お金の学び場',
    description: '手取り収入と毎月の支出を書き出し、現在の家計の収支を把握する方法を学びます。',
};

export default function PreInvestmentHouseholdPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="家計の現状を把握する方法"
            diagram={{
                title: '手取り収入と毎月の支出を整理する',
                description: '収入と支出を書き出し、現在の収支を確認します。',
                layout: 'steps',
                items: [
                    {label: '収入を確認', detail: '給与明細などで手取り収入を確認する。'},
                    {label: '支出を書き出す', detail: '毎月の支出と年払い・不定期な出費を整理する。'},
                    {label: '収支を比べる', detail: '収入と支出を比べて家計の現状を把握する。'},
                ],
            }}
            tags={['初心者', '資産形成', '家計管理']}
            introduction="家計を見直す最初の一歩として、手取り収入と毎月の支出を書き出し、現在の収支を把握しましょう。ここで紹介するのは確認の方法で、特定の節約額や投資額を指示するものではありません。家計情報を本サイトに入力する必要はありません。"
            sections={[
                {
                    id: 'household-status',
                    heading: '手取り収入と毎月の支出を書き出す',
                    body: '給与明細などで手取り収入を確認し、銀行口座やカードの明細などを使って、住居費、光熱費、通信費、食費、保険料、返済額など毎月の支出を整理します。年払いの費用や不定期な出費も別に書き出しておくと、毎月の収支だけでは見えにくい支出を把握できます。収入と支出を比べることは、家計を理解するための一歩です。残ったお金をすべて投資に回す必要はありません。',
                },
                {
                    id: 'expense-tracking-tools',
                    heading: '家計簿アプリで記録を効率化する',
                    body: [
                        '記録の手間を減らしたい場合は、家計簿アプリの明細取り込みや自動分類を利用する方法もあります。銀行口座やカードを連携する前に、連携先やアプリの運営者、利用規約、アクセス権限、データの保存・削除方法を確認しましょう。自動分類に誤りがないか、現金払い・年払いなどの支出が漏れていないかも定期的に確認してください。',
                        '対応する家計簿アプリや銀行明細では、デビットカードの利用分を自動で集計できる場合があります。ただし、すべての支出が連携・分類されるとは限りません。デビットカードへの切り替えは必須ではなく、手元の明細を使って手入力で整理する方法もあります。',
                    ],
                },
            ]}
            relatedTopic={{href: '/asset-building-roadmap#step-4', title: '家計の収支を改善する'}}
            roadmapHref="/asset-building-roadmap"
            roadmapProgress={{
                step: 3,
                totalSteps: 8,
                nextHref: '/asset-building-roadmap#step-4',
                nextTitle: '家計の収支を改善する',
            }}
            references={[
                {
                    label: 'J-FLEC「お金のキホン（家計管理編など）」',
                    href: 'https://www.j-flec.go.jp/materials/series-okane-kihon-active/',
                },
            ]}
            contentReviewedOn="2026年11月28日"
        />
    );
}
