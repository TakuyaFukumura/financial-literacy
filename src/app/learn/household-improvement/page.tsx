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
                    {label: '予算を見直す', detail: '目標の実現が難しいときは予算を現実に合わせる。'},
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
                        '毎月または定期的に支払っている契約やサービスについて、利用状況や契約内容を確認しましょう。必要な保障やサービスが失われないか、契約期間や解約料などの条件も確かめます。',
                    ],
                    afterBody: (
                        <div className="mt-6 space-y-5">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">住居費</h3>
                                <p className="mt-2 leading-7 text-gray-700 dark:text-gray-300">
                                    家賃や住まいに関する費用が、現在の収入や暮らしに合っているかを考えます。住み替えを検討する場合は、引っ越し費用や通勤・通学、生活の利便性も含めて判断しましょう。
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">通信費</h3>
                                <p className="mt-2 leading-7 text-gray-700 dark:text-gray-300">
                                    スマートフォンやインターネットの契約について、データ使用量や利用サービスに対してプランが合っているか確認します。変更時は通信品質や解約条件も確かめましょう。
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">保険料</h3>
                                <p className="mt-2 leading-7 text-gray-700 dark:text-gray-300">
                                    国民健康保険などの公的医療保険に加え、生活保護や雇用保険の基本手当（失業給付）、遺族年金など、利用できる公的な保障制度について、対象となる条件や給付内容を確認しましょう。そうした制度で受けられる保障を把握したうえで、民間保険でどのリスクに備える必要があるか考えます。制度の対象や給付内容は加入状況、所得、家族構成などで異なるため、最新情報を自治体や公的機関で確認してください。
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">サブスクリプション</h3>
                                <p className="mt-2 leading-7 text-gray-700 dark:text-gray-300">
                                    定期契約しているサービスの利用頻度や似たサービスとの重複を確認します。使っていない契約を整理する際も、更新日や解約条件を確かめましょう。
                                </p>
                            </div>
                        </div>
                    ),
                },
                {
                    id: 'variable-costs',
                    heading: '変動費を見直す',
                    body: [
                        '変動費は、項目ごとの予算と実際の支出を比べます。予算を超えている項目や、月ごとの変動が大きい項目があれば、予算の残りを定期的に確認したり、買い物前に上限を決めたりして、使い方を調整しましょう。必要以上に支出を切り詰めず、無理なく続けられる範囲で調整することが大切です。',
                        'たとえば、1人分の食費予算が月3万円で、30日間毎日3食をこの予算から出すとすると、3万円÷30日÷3食で1食あたり約333円です。1食300円を目安にすれば、月の合計は2万7,000円となり、残り3,000円を価格変動や予定外の出費に備えるバッファーとして確保できます。金額はあくまで計算例です。実際の予算は、食事回数や世帯人数に加え、食事内容や地域の物価に合わせて調整しましょう。',
                    ],
                },
                {
                    id: 'budget-adjustment',
                    heading: '予算を見直す',
                    body: '固定費や変動費を調整しても目標の収支を実現するのが難しい場合は、項目ごとの予算や、貯蓄・投資の目標額を見直しましょう。収入や必要な支出に照らし、無理なく続けられる金額に調整します。予算は一度決めたら固定ではなく、生活や収入の変化に応じて見直せます。',
                },
            ]}
            relatedTopic={{href: '/asset-building-roadmap#step-5', title: '資産形成を圧迫する負債を見直す'}}
            roadmapHref="/asset-building-roadmap#step-4"
            roadmapProgress={{
                step: 4,
                totalSteps: 10,
                nextHref: '/asset-building-roadmap#step-5',
                nextTitle: '資産形成を圧迫する負債を見直す',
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
