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
                title: '理想と現実を比べる',
                description: '項目別の予算を立て、固定費と変動費を順に見直します。',
                layout: 'steps',
                items: [
                    {label: '項目別に予算を決める', detail: '収入や優先したいことに合わせて目標を作る。'},
                    {label: '理想と現実を比べる', detail: '理想の収支との差を確認して調整する。'},
                    {label: '固定費から検討する', detail: '一度の見直しで無理なく続けられるか考える。'},
                    {label: '変動費を調整する', detail: '予算を目安に日々の使い方を考える。'},
                ],
            }}
            tags={['初心者', '資産形成', '家計管理']}
            introduction="支出項目ごとの予算を決めて目指す家計の形を考え、実際の支出と比べながら調整しましょう。予算は一律の割合ではなく、暮らしや優先したいことに合わせて作ります。"
            sections={[
                {
                    id: 'category-budget',
                    heading: '項目別に予算を決める',
                    body: '毎月の収入をどのように使うか、項目別に目標額を決めて理想の収支を作成します。資産形成に回す金額もあらかじめ決めて記載しておくと、管理しやすくなります。貯蓄や投資に充てる金額は、生活費や急な出費への備えを踏まえて、無理のない範囲で設定しましょう。',
                },
                {
                    id: 'budget-review',
                    heading: '理想と現実を比べる',
                    body: '作成した理想の収支と現実の支出を比べ、差があればその理由を確認します。理想の収支は暮らしを整えるための目安です。予定外の出費や生活の変化も踏まえ、必要に応じて予算を調整しましょう。',
                },
                {
                    id: 'fixed-costs',
                    heading: '固定費などの契約と利用状況を見直す',
                    body: [
                        '変動費の節約は、支出のたびに判断する必要があり、判断の負担がかかります。一方、固定費は契約やプランの見直しに手間がかかりますが、無理のない内容に調整できれば、その後は毎回意識しなくても効果が続きやすくなります。そのため、支出を見直す際は固定費から検討する方法があります。',
                        '予算との差を調整する方法の一つとして、毎月または定期的に支払っている契約やサービスの利用状況と契約内容を確認します。見直す場合は、必要な保障やサービスが失われないか、契約期間や解約料などの条件も確かめましょう。費用を減らすこと自体を目的にせず、現在の暮らしに合っているかを考えます。',
                    ],
                },
                {
                    id: 'variable-costs',
                    heading: '変動費を見直す',
                    body: [
                        '固定費を見直しても理想と現実に差がある場合は、変動費の使い方も確認します。予算の残りを定期的に確認したり、買い物前に上限を決めたりすると、支出のたびに判断する負担を減らせます。必要な支出まで無理に削らず、暮らしに合った方法を選びましょう。',
                        'たとえば、1人分の食費予算が月3万円で、30日間毎日3食をこの予算から出すとすると、3万円÷30日÷3食で1食あたり約333円です。1食300円を目安にすれば、月の合計は2万7,000円となり、残り3,000円を価格変動や予定外の出費に備えるバッファーとして確保できます。食事回数や世帯人数などに合わせて調整する計算例です。',
                    ],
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
