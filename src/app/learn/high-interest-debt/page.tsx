import type {Metadata} from 'next';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '高金利負債への対応を考える | お金の学び場',
    description: '借入れの残高や金利、返済条件を確認し、返済が難しいときの相談先を学びます。',
};

export default function HighInterestDebtPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="高金利負債への対応を考える"
            diagram={{
                title: '借入れの状況と相談先を確認する',
                description: '契約内容を把握し、返済が難しいときは早めに相談します。',
                layout: 'steps',
                items: [
                    {label: '借入れを確認', detail: '借入先、残高、金利を書き出す。'},
                    {label: '返済条件を確認', detail: '毎月の返済額、手数料、返済日を確かめる。'},
                    {label: '相談先を知る', detail: '返済が難しい場合や不明点がある場合は相談する。'},
                ],
            }}
            tags={['初心者', '資産形成', '家計管理', 'ローン']}
            introduction="カードローンやリボ払いなどの借入れがある場合は、残高や金利、返済条件を確認しましょう。返済が難しいときや条件がよく分からないときは、借入先や公的な相談窓口に早めに相談してください。"
            sections={[
                {
                    id: 'debts',
                    heading: '高金利負債の残高・金利・返済条件を確認する',
                    body: 'カードローンやリボ払いなどの借入れがある場合は、残高、金利、毎月の返済額、手数料、返済日などを契約書や利用明細で確認します。返済額と残高の変化を把握し、返済が難しい、または条件がよく分からない場合は、借入先や公的な相談窓口に早めに相談してください。投資を始める前にすべての負債を完済すべきとは限りません。個別の返済方法を一律に決めつけず、必要に応じて専門の相談先を利用しましょう。',
                },
            ]}
            relatedTopic={{href: '/asset-building-roadmap#step-6', title: '生活防衛資金の考え方を知る'}}
            roadmapHref="/asset-building-roadmap"
            roadmapProgress={{
                step: 5,
                totalSteps: 8,
                nextHref: '/asset-building-roadmap#step-6',
                nextTitle: '生活防衛資金の考え方を知る',
            }}
            references={[
                {
                    label: '金融庁「多重債務者対策・貸金業法等について」',
                    href: 'https://www.fsa.go.jp/policy/kashikin/index.html',
                },
                {
                    label: '消費者庁「消費者ホットライン」',
                    href: 'https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/',
                },
            ]}
            contentReviewedOn="2026年11月28日"
        />
    );
}
