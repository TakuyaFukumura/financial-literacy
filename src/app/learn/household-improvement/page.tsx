import type {Metadata} from 'next';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '家計の収支を改善する方法 | お金の学び場',
    description: '固定費などの契約や利用状況を見直し、無理のない範囲で家計の収支を改善する方法を学びます。',
};

export default function HouseholdImprovementPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="家計の収支を改善する方法"
            diagram={{
                title: '契約や利用状況を確認して見直す',
                description: '必要な保障やサービスを保ちながら、現在の暮らしに合っているかを考えます。',
                layout: 'steps',
                items: [
                    {label: '定期的な支出を確認', detail: '住居費、通信費、保険料などを書き出す。'},
                    {label: '利用状況を点検', detail: '実際の利用状況や契約内容を確かめる。'},
                    {label: '条件を見直す', detail: '必要な保障や契約条件を確認して検討する。'},
                ],
            }}
            tags={['初心者', '資産形成', '家計管理']}
            introduction="家計の現状を把握したら、固定費などの契約や利用状況を確認し、暮らしに合っているかを見直してみましょう。すべての費用を減らすことが目的ではありません。"
            sections={[
                {
                    id: 'fixed-costs',
                    heading: '固定費などの契約と利用状況を見直す',
                    body: '住居費、通信費、保険料、サブスクリプションなど、定期的に支払っている費用について、実際の利用状況や契約内容を確認します。見直す場合は、必要な保障やサービスが失われないか、契約期間や解約料などの条件も確認しましょう。すべての費用を減らすことが目的ではありません。無理のない範囲で、現在の暮らしに合っているかを考えます。',
                },
            ]}
            relatedTopic={{href: '/asset-building-roadmap#step-5', title: '高金利負債への対応を考える'}}
            roadmapHref="/asset-building-roadmap"
            roadmapProgress={{
                step: 4,
                totalSteps: 8,
                nextHref: '/asset-building-roadmap#step-5',
                nextTitle: '高金利負債への対応を考える',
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
