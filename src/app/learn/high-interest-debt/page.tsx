import type {Metadata} from 'next';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '資産形成を圧迫する負債を見直す | お金の学び場',
    description: '利息や返済負担が家計を圧迫する借入れを把握し、負担を減らす方法や相談先を学びます。',
};

export default function HighInterestDebtPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="資産形成を圧迫する負債を見直す"
            diagram={{
                title: '負債の目的と負担で対応を整理する',
                description: 'どの負債も一律に判断せず、金利や借入れの目的、家計への影響を確認します。',
                layout: 'comparison',
                items: [
                    {label: '高金利・返済負担が大きい', detail: '利息や手数料、毎月の返済額が家計を圧迫していないか確認する。'},
                    {label: '事業収益につながる', detail: '運営費と元本返済を含めた収支・資金繰りを確認する。'},
                    {label: '低金利・無利子', detail: '繰り上げ返済と、予定どおり返済し余裕資金を運用する選択肢を比べる。'},
                ],
            }}
            tags={['初心者', '資産形成', '家計管理', 'ローン']}
            introduction="負債があるからといって、必ずしも資産形成の妨げになるわけではありません。金利や返済条件、借入れの目的によって家計への影響は異なります。"
            sections={[
                {
                    id: 'debt-impact',
                    heading: '負債が資産形成を圧迫する理由',
                    body: '返済のうち元本に充てる分は借入残高を減らしますが、利息や手数料は別の負担です。毎月の返済額が大きいと、貯蓄や投資、急な出費への備えに回せるお金が限られます。特に高金利の借入れが長引くと、利息の支払いが家計の余裕を減らし、資産を積み上げるペースを遅らせることがあります。',
                },
                {
                    id: 'debts',
                    heading: '家計を圧迫する負債の状況を確認する',
                    body: [
                        'カードローンやリボ払いなどの借入れは、契約書や利用明細で残高、金利、手数料、毎月の返済額、返済日を確認します。',
                        '返済が難しい場合や条件が分からない場合は、借入先や公的な相談窓口に早めに相談してください。返済方法は状況によって異なるため、一律に決めつけないことが大切です。',
                    ],
                },
                {
                    id: 'interest-comparison',
                    heading: '高金利の借入れと運用益を比べる例',
                    body: [
                        '仮に消費者金融などから年15%で100万円を借り、残高が1年間変わらないとすると、利息は約15万円です。年3%の運用益で同じ15万円を得るには、税・手数料を考慮しない単純計算でも約500万円を1年間運用する必要があります。',
                    ],
                },
                {
                    id: 'productive-debt',
                    heading: '事業収益につながる借入れもある',
                    body: 'たとえば、事業用ローンで賃貸業を営み、家賃収入から管理費や修繕費などを差し引いた利益が利息を上回り、元本返済も含めた資金繰りが成り立っている場合、借入れが事業収益につながっています。',
                },
                {
                    id: 'low-interest-debt',
                    heading: '低金利・無利子なら繰り上げ返済を急がない選択も',
                    body: [
                        '低金利の住宅ローンや無利子の奨学金では、契約どおり返済を続け、余裕資金を運用に回す方が合理的な場合もあります。借入コストが低く、長期で運用でき、値下がりのリスクを受け入れられる場合に検討できる選択肢です。',
                        'たとえば、繰り上げ返済に使える100万円を1年間手元に残すとします。残高が変わらないと仮定すると、年0.5%の住宅ローンの利息は約5,000円、無利子の奨学金は0円です。同じ100万円を年3%で運用できた場合、税・手数料前の利益は約3万円。単純計算では、住宅ローンの利息を差し引いて約2万5,000円、無利子の奨学金なら約3万円が残ります。',
                    ],
                },
            ]}
            relatedTopic={{href: '/asset-building-roadmap#step-6', title: '生活防衛資金の考え方を知る'}}
            roadmapHref="/asset-building-roadmap#step-5"
            roadmapProgress={{
                step: 5,
                totalSteps: 10,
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
