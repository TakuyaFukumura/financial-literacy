import type {Metadata} from 'next';
import Link from 'next/link';
import LearningTopicPage from '../LearningTopicPage';
import IdecoIncomeDeductionDiagram from './IdecoIncomeDeductionDiagram';
import IdecoPensionDeductionDiagram from './IdecoPensionDeductionDiagram';
import IdecoRetirementDeductionDiagram from './IdecoRetirementDeductionDiagram';

export const metadata: Metadata = {
    title: 'iDeCoの基本 | お金の学び場',
    description: 'iDeCoの仕組みや税制上の特徴、積立期間と退職所得控除の関係を学びます。',
};

export default function IdecoPage() {
    return (
        <LearningTopicPage
            category="老後資金を準備する"
            title="iDeCo"
            tags={['制度', '老後資金', '税制', 'リスク']}
            introduction="iDeCo（個人型確定拠出年金）は、加入者が掛金を拠出し、自分で運用方法を選んで老後資金を準備する私的年金制度です。"
            sections={[
                {
                    heading: '掛金を積み立て、自分で運用する',
                    body: '掛金を定期的に拠出し、用意された預金や投資信託などの商品から運用方法を選びます。将来受け取る金額は運用結果などによって変わり、投資商品を選ぶ場合は元本割れの可能性があります。',
                },
                {
                    heading: '税制上の優遇がある',
                    body: '掛金は原則として所得控除の対象となり、運用中の利益は非課税です。所得控除は税額計算の対象となる所得を減らす仕組みで、掛金と同じ額だけ税金が減るわけではありません。',
                    afterBody: <IdecoIncomeDeductionDiagram/>,
                },
                {
                    heading: '原則として途中で引き出せない',
                    body: 'iDeCoの資産は老後のためのもので、原則として60歳になるまで引き出せません。受取開始できる年齢は加入期間などによって変わる場合があります。近いうちに使う予定のあるお金とは分けて考えましょう。',
                },
                {
                    heading: '一時金で受け取る場合',
                    body: '一時金は退職所得控除の対象です。控除額は掛金を拠出した期間をもとに計算し、会社の退職金などとの期間の重なりや受取時期によって調整されることがあります。',
                    afterBody: (
                        <>
                            <IdecoRetirementDeductionDiagram/>
                            <Link
                                href="/learn/ideco/usage-plan"
                                className="mt-4 flex items-center justify-between rounded-xl border border-emerald-200
                                bg-emerald-50 p-5 font-semibold text-gray-900 transition hover:border-emerald-400
                                focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700
                                dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-white
                                dark:hover:border-emerald-600 dark:focus-visible:outline-emerald-400"
                            >
                                <span>30歳から積み立てるiDeCo活用モデルを見る</span>
                                <span aria-hidden="true" className="text-emerald-700 dark:text-emerald-400">→</span>
                            </Link>
                        </>
                    ),
                },
                {
                    heading: '年金形式で受け取る場合',
                    body: '年金形式で受け取るiDeCo給付は公的年金等に含まれます。国民年金や厚生年金などと合算して公的年金等控除を適用するため、iDeCo年金だけの控除枠があるわけではありません。',
                    afterBody: <IdecoPensionDeductionDiagram/>,
                },
                {
                    heading: '加入条件や手数料を確認する',
                    body: '加入できる人や掛金の上限は、職業や勤務先の企業年金制度などによって異なります。また、加入・運用には手数料がかかります。制度や上限は変更されることがあるため、利用前に公的機関や運営管理機関の最新情報を確認しましょう。',
                },
            ]}
            relatedTopic={{href: '/learn/nisa', title: 'NISA'}}
            references={[
                {
                    label: 'iDeCo公式サイト「よくあるご質問」',
                    href: 'https://www.ideco-koushiki.jp/faq/',
                },
                {
                    label: '国税庁「高齢者と税（年金と税）」',
                    href: 'https://www.nta.go.jp/publication/pamph/koho/kurashi/html/03_1.htm',
                },
                {
                    label: '厚生労働省「令和6年度 厚生年金保険・国民年金事業の概況」',
                    href: 'https://www.mhlw.go.jp/content/001617995.pdf',
                },
                {
                    label: 'iDeCo公式サイト「2026年12月の制度改正」',
                    href: 'https://www.ideco-koushiki.jp/library/pdf/notice202612-01.pdf',
                },
                {
                    label: '国税庁「退職金を受け取ったとき（退職所得）」',
                    href: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1420.htm',
                },
                {
                    label: '国税庁「令和7年分 民間給与実態統計調査」',
                    href: 'https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan/gaiyou/2025.htm',
                },
                {
                    label: '国税庁「給与所得控除」',
                    href: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm',
                },
                {
                    label: '国税庁「基礎控除」',
                    href: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm',
                },
                {
                    label: '国税庁「所得税の税率」',
                    href: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm',
                },
            ]}
            contentReviewedOn="2026年12月5日"
        />
    );
}
