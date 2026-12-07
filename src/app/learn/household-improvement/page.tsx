import type {Metadata} from 'next';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '家計の収支を改善する方法 | お金の学び場',
    description: '項目別の予算を決め、実際の支出と比べながら家計の収支を改善する方法を学びます。',
};

export default function HouseholdImprovementPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="家計の収支を改善する方法"
            diagram={{
                title: '目指す家計を決めて実際の支出と比べる',
                description: '項目別の予算を立て、必要に応じて支出や契約を見直します。',
                layout: 'steps',
                items: [
                    {label: '項目別に予算を決める', detail: '収入や優先したいことに合わせて目標を作る。'},
                    {label: '実際の支出と比べる', detail: '予算との差を確認して調整する。'},
                    {label: '固定費を見直す', detail: '必要な保障やサービスを保ちながら検討する。'},
                ],
            }}
            tags={['初心者', '資産形成', '家計管理']}
            introduction="支出項目ごとの予算を決めて目指す家計の形を考え、実際の支出と比べながら調整しましょう。予算は一律の割合ではなく、暮らしや優先したいことに合わせて作ります。"
            sections={[
                {
                    id: 'category-budget',
                    heading: '項目別に予算を決める',
                    body: '毎月の収入の範囲で、支出項目ごとに目安となる予算を決めます。将来への備えや大切にしたいことも含め、無理なく続けられる配分を考えましょう。資産形成に回す金額もあらかじめ予算に含めておくと、日々の支出と分けて管理しやすくなります。貯蓄や投資に充てる金額は、生活費や急な出費への備えを踏まえて、無理のない範囲で設定しましょう。家族構成や暮らし方によって適切な予算は異なるため、決まった割合をそのまま当てはめる必要はありません。',
                },
                {
                    id: 'budget-review',
                    heading: '予算と実際の支出を比べる',
                    body: '実際の支出を項目別の予算と比べ、差があればその理由を確認します。予算は暮らしを整えるための目安です。予定外の出費や生活の変化も踏まえ、必要に応じて予算を調整しましょう。',
                },
                {
                    id: 'fixed-costs',
                    heading: '固定費などの契約と利用状況を見直す',
                    body: '予算との差を調整する方法の一つとして、毎月または定期的に支払っている契約やサービスの利用状況と契約内容を確認します。見直す場合は、必要な保障やサービスが失われないか、契約期間や解約料などの条件も確かめましょう。費用を減らすこと自体を目的にせず、現在の暮らしに合っているかを考えます。',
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
            contentReviewedOn="2026年12月8日"
        />
    );
}
