import type {Metadata} from 'next';
import LearningTopicPage from '../LearningTopicPage';
import InterestGrowthChart from '../InterestGrowthChart';
import CompoundInterestCatchUpChart from './CompoundInterestCatchUpChart';
import CompoundInterestProjectionChart from './CompoundInterestProjectionChart';

export const metadata: Metadata = {
    title: '複利の基本 | お金の学び場',
    description: '利息が利息を生む複利の仕組みを基礎から学びます。',
};

export default function CompoundInterestPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="複利"
            tags={['資産形成', '複利', 'リスク']}
            introduction="複利とは、元本だけでなく、これまでに得た利息にも利息がつく仕組みです。"
            sections={[
                {
                    heading: '単利との違い',
                    body: '単利は元本だけをもとに利息を計算しますが、複利では得た利息を元本に加えて次の利息を計算します。元本100万円、年利5%で40年間運用する例では、税金や手数料を考慮しない場合、単利の残高は300万円、複利では約704万円になります。',
                    afterBody: <InterestGrowthChart compareWithCompound principal={1_000_000}/>,
                },
                {
                    heading: '時間を味方につける仕組み',
                    body: '運用で得た利益を元本に加えて運用を続けると、その後は元本と利益の両方が運用の対象になります。期間が長くなるほど、複利の影響が大きくなることがあります。',
                },
                {
                    heading: '0歳で100万円を投資したら？',
                    body: '生まれたときに100万円を一括投資し、その後追加投資せず、毎年同じ割合で70年間複利運用できたと仮定します。年率5%なら、70歳時点の残高は約3,043万円です。同じ条件で年率3%なら約792万円、年率7%なら約1億1,399万円になります。いずれも税金・手数料を考慮せず、物価上昇も反映していない試算です。実際の運用では収益率は変動し、この金額になることを約束するものではありません。',
                    afterBody: <CompoundInterestProjectionChart/>,
                },
                {
                    heading: 'あとから積立だけで追いつくには？',
                    body: [
                        '65歳で2,000万円を目指す例で比べてみましょう。30歳で約363万円を一括投資し、年率5%で35年間運用できたと仮定すると、65歳で約2,000万円になります。',
                        '一方、運用をせずに50歳から積立を始める場合、15年間で同じ目標額を貯めるには毎月約11万1,100円が必要です。複利で運用する場合は値動きや元本割れの可能性があり、積立額も実際の結果もこの試算とは異なります。',
                    ],
                    afterBody: <CompoundInterestCatchUpChart/>,
                },
                {
                    heading: '利益が保証されるわけではない',
                    body: '複利は利益を約束する仕組みではありません。投資では元本割れの可能性があり、手数料や税金も結果に影響します。仕組みを理解したうえで、商品ごとのリスクを確認しましょう。',
                },
            ]}
            relatedTopic={{href: '/learn/nisa', title: 'NISA'}}
        />
    );
}
