import type {Metadata} from 'next';
import EmergencyFundCalculator from './EmergencyFundCalculator';
import LearningConceptDiagram from '../LearningConceptDiagram';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '生活防衛資金 | お金の学び場',
    description: '急な収入減や支出に備える生活防衛資金の目安や、準備・管理の方法を学びます。',
};

export default function EmergencyFundPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="生活防衛資金"
            tags={['資産形成', '預金', '初心者']}
            introduction="生活防衛資金は、失業や病気、災害などで収入が減ったり、急な支出が生じたりしたときに、生活を支えるためのお金です。投資に回す資金や、旅行・住宅購入など予定している支出とは分けて考えます。"
            sections={[
                {
                    heading: 'いくら必要かは状況によって変わる',
                    body: '日本FP協会は、緊急資金の目安として生活費の3か月分から1年分を示しています。たとえば1か月の生活費が20万円なら、60万〜240万円が計算上の目安です。ただし、必要な期間や金額は一律ではありません。収入の安定性、家族構成、再就職までにかかる時間、利用できる公的給付や保険などを踏まえて考えましょう。',
                    afterBody: (
                        <LearningConceptDiagram
                            title="生活費から目標額を考える"
                            description="備えたい月数は一律ではありません。収入の安定性や家族構成などに応じて決めます。"
                            layout="steps"
                            items={[
                                {label: '月々の生活費を把握する', detail: '住居費・食費・光熱費など、毎月必要な支出を書き出す。'},
                                {label: '何か月分を備えるか決める', detail: '一般的な目安の例は3か月から1年程度。'},
                                {label: '目標額を計算する', detail: '月々の生活費 × 備えたい月数で目安を出す。'},
                            ]}
                        />
                    ),
                },
                {
                    heading: '給付や退職後の支出も確認する',
                    body: '失業などで収入が減る場合は、生活費だけでなく「収入が途切れる期間」と「その間に入るお金」も確認します。雇用保険の基本手当（失業給付）は、受給要件や金額、日数が離職理由・年齢・雇用保険の加入期間などで異なり、手続き後すぐに受け取れるとは限りません。受給できる前提で必要額を大きく減らさず、ハローワークで自分の条件を確認しましょう。退職後は健康保険や年金の切り替えに伴う負担、住民税などが続く場合もあるため、加入先や自治体にも確認して見積もります。',
                    afterBody: (
                        <ol aria-label="必要額を見積もる前に確認すること" className="my-6 space-y-3">
                            <li className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                                <h3 className="font-bold text-gray-900 dark:text-white">毎月の必須支出を出す</h3>
                                <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                                    住居費・食費に加え、保険料や税金など続く支出も確認する。
                                </p>
                            </li>
                            <li className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                                <h3 className="font-bold text-gray-900 dark:text-white">入るお金と時期を確認する</h3>
                                <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                                    失業給付などは受給要件・金額・開始時期を窓口で確認する。
                                </p>
                            </li>
                            <li className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
                                <h3 className="font-bold text-gray-900 dark:text-white">収入が安定するまでを見積もる</h3>
                                <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                                    給付で賄えない期間や、予想外の支出に備える余裕も考える。
                                </p>
                            </li>
                        </ol>
                    ),
                },
                {
                    heading: '自分の目標額を計算する',
                    body: 'まず、住居費、食費、光熱費、通信費など、収入が減ったときにも必要になる月々の支出を見積もります。その金額に、備えたい月数を掛けると支出ベースの目標額の目安が出ます。例として、最低限の生活費が月18万円で6か月分を備えるなら、18万円×6か月＝108万円です。給付や他の収入を差し引く場合は、受給条件や金額、受け取り時期を確認してからにしましょう。家計や働き方が変わったときは、目標額も見直します。',
                    afterBody: <EmergencyFundCalculator/>,
                },
                {
                    heading: 'すぐ使える形で、投資資金と分けておく',
                    body: '急なときに必要なお金なので、値下がりする可能性のある株式や投資信託に置くと、必要な時期に資産価値が下がっているおそれがあります。すぐに引き出せる預貯金など、値動きが小さく換金しやすい形で確保し、日常の支出や投資資金と分けて管理する方法があります。',
                },
                {
                    heading: '無理のないペースで準備する',
                    body: '目標額を一度に用意できなくても、毎月の収支から無理のない金額を決め、別口座への自動振替などで少しずつ積み立てられます。まずは家計を把握して、急な出費に対応できる手元資金を作り、収入や家族構成などに合わせて段階的に増やしていきましょう。生活防衛資金を確保することで、急な出費のたびに借入や投資資産の売却に頼るリスクを抑えやすくなります。',
                },
            ]}
            relatedTopic={{href: '/learn/long-term-installment-diversified#long-term', title: '長期投資'}}
            references={[
                {
                    label: '日本FP協会「主なライフイベントにかかる費用の目安」',
                    href: 'https://www.jafp.or.jp/know/lifeplan/indication/',
                },
                {
                    label: 'ハローワークインターネットサービス「基本手当について」',
                    href: 'https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html',
                },
                {
                    label: '日本年金機構「会社を退職したときの国民年金の手続き」',
                    href: 'https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-03.html',
                },
            ]}
            roadmapHref="/asset-building-roadmap"
            roadmapProgress={{
                step: 6,
                totalSteps: 10,
                nextHref: '/learn/long-term-installment-diversified#long-term',
                nextTitle: '長期で運用する',
            }}
        />
    );
}
