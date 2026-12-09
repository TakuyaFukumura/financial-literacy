import type {Metadata} from 'next';
import MonthlyInvestmentCalculator from './MonthlyInvestmentCalculator';
import RetirementGoalAmountCalculator from './RetirementGoalAmountCalculator';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '投資目標の考え方 | お金の学び場',
    description: '投資目的を必要額と期限に置き換え、準備状況を踏まえて計画する方法を学びます。',
};

export default function InvestmentGoalPage() {
    return (
        <LearningTopicPage
            category="資産形成の基本"
            title="投資目標の考え方"
            backHref="/asset-building-roadmap#step-2"
            backLabel="資産形成ロードマップへ戻る"
            diagram={{
                title: '投資目標を考える3つの手順',
                description: '目的を必要額と期限に置き換え、準備状況から必要な準備を考えます。',
                layout: 'steps',
                items: [
                    {label: '必要額と期限を見積もる', detail: '目的に沿って、必要な金額と準備する期限を考える。'},
                    {label: '準備状況を確認する', detail: 'すでに準備している資金や受取見込みを確認する。'},
                    {label: '不足分の準備を考える', detail: '準備期間や積立額を試算し、状況に応じて見直す。'},
                ],
            }}
            tags={['初心者', '資産形成', '投資手法']}
            introduction="投資目的を整理したら、必要額や準備する期限、すでにある資金を確認して、具体的な目標に置き換えます。目標額は将来の支出を見積もった目安であり、投資の成果を保証するものではありません。"
            sections={[
                {
                    heading: '必要額と準備の期限を具体化する',
                    body: '目的が決まったら、費用の見積もりや現在の価格を参考に、必要額といつまでに準備するかを具体化します。必要額を一つの数字に決めきれない場合は幅を持たせて考えましょう。家族構成や予定、物価などが変われば、必要額も変わることがあります。',
                },
                {
                    heading: 'すでに準備できているお金を確認する',
                    body: '目標額全体をこれから用意するのか、すでに目的に向けて準備している資金があるのかを確認します。目標額と現在の準備額の差が分かると、必要な準備を考えやすくなります。生活費や近い将来に使う予定のお金まで、投資に回す前提にする必要はありません。',
                },
                {
                    heading: '目標額と投資成果の目標を混同しない',
                    body: '「必要なお金を準備したい」という目標と、「投資で何％増やしたい」という期待は別のものです。投資の収益は一定ではなく、損失が出たり、必要な時期に資産価値が下がったりする可能性があります。目標に届くことを前提に、必要額や使う時期を決めないようにしましょう。',
                },
                {
                    heading: '目標は仮置きして、変化に合わせて見直す',
                    body: '最初から正確な金額を決める必要はありません。見積もりが変わったときや、収入・支出、家族の予定などが変化したときに、目標額や時期を見直しましょう。予定を延期できるか、必要額を調整できるかも、準備方法を考える手がかりになります。',
                },
                {
                    heading: '具体例：老後資金の目標を考える',
                    body: [
                        'たとえば、45歳のAさん夫婦が65歳から90歳までの25年間を考えるとします。総務省統計局の2025年家計調査では、65歳以上の夫婦のみの無職世帯の月平均の可処分所得は221,544円、消費支出は263,979円で、差は月42,435円です。',
                        'この差額が25年間続くと仮定すると、42,435円×12か月×25年＝12,730,500円（約1,273万円）になります。すでに老後用に120万円を準備している場合、残りは約1,153万円です。65歳までの20年間（240か月）で均等に準備する単純計算では、月あたり約4万8,000円になります。',
                        '可処分所得には公的年金などが含まれるため、この統計の差額から年金を改めて差し引くと二重計上になります。一方、平均値を使った試算のため、個人ごとの年金見込み額や退職金・企業年金の有無や金額は反映していません。',
                        'これは2025年の平均的な家計収支を単純に延長した説明用の例で、運用益や将来の物価・家計の変化も反映していません。1,273万円は誰にでも当てはまる基準や投資の推奨ではなく、実際に必要な額は世帯ごとに異なります。',
                        '実際に計画するときは、年金見込み額や退職金・企業年金の受取見込み、すでに準備している資金を確認し、自分の不足額を見積もりましょう。',
                    ],
                    afterBody: (
                        <>
                            <RetirementGoalAmountCalculator/>
                            <MonthlyInvestmentCalculator/>
                        </>
                    ),
                },
            ]}
            relatedTopic={{href: '/asset-building-roadmap#step-3', title: '家計の現状を把握する'}}
            roadmapProgress={{
                step: 2,
                totalSteps: 10,
                nextHref: '/asset-building-roadmap#step-3',
                nextTitle: '家計の現状を把握する',
            }}
            references={[
                {
                    label: 'J-FLEC「生活設計は引き算で生活設計を考えよう！」',
                    href: 'https://www.j-flec.go.jp/public/learn/columns/%e7%94%9f%e6%b4%bb%e8%a8%ad%e8%a8%88%e3%81%af%e5%bc%95%e3%81%8d%e7%ae%97%e3%81%a7%e7%94%9f%e6%b4%bb%e8%a8%ad%e8%a8%88%e3%82%92%e8%80%83%e3%81%88%e3%82%88%e3%81%86%ef%bc%81/',
                },
                {
                    label: '総務省統計局「家計調査年報（家計収支編）2025年」',
                    href: 'https://www.stat.go.jp/data/kakei/2025np/index.htm',
                },
            ]}
            contentReviewedOn="2026年12月5日"
        />
    );
}
