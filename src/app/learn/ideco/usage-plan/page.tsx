import type {Metadata} from 'next';
import LearningTopicPage from '../../LearningTopicPage';
import IdecoUsagePlanSimulation from './IdecoUsagePlanSimulation';
import IdecoPensionDrawdownChart from './IdecoPensionDrawdownChart';

export const metadata: Metadata = {
    title: 'iDeCoの活用モデル | お金の学び場',
    description: '30歳から最低掛金で始め、40歳以降に掛金を増やすiDeCoの試算モデルを見ます。',
};

export default function IdecoUsagePlanPage() {
    return (
        <LearningTopicPage
            category="老後資金を準備する"
            title="iDeCoの活用モデル"
            backHref="/learn/ideco"
            backLabel="iDeCoの記事に戻る"
            tags={['制度', '老後資金', '税制', '積立', '長期', 'リスク']}
            introduction="30歳から最低掛金で積立期間を確保し、40歳以降は掛金を増やす場合の資産額と退職所得控除を試算します。特定の人に最適な方法を示すものではなく、前提を置いたモデル例です。"
            sections={[
                {
                    heading: '試算の前提',
                    body: '30歳から60歳まで毎月拠出し、30歳から40歳までは最低掛金の月5,000円、40歳から60歳までは2026年12月の制度改正後における企業年金に加入していない会社員の上限、月62,000円とします。この上限が将来も変わらないと仮定し、掛金全額を運用して60歳で一時金として受け取るモデルです。',
                },
                {
                    heading: '運用利回りごとの見込額',
                    body: '年率0%、3%、5%、7%の4つの仮定で60歳時点の見込資産額を比較します。掛金拠出時の所得税・住民税の軽減額は含めず、運用利回りは将来の成果を予測または保証するものではありません。制度や拠出上限も将来変更される可能性があります。',
                    afterBody: <IdecoUsagePlanSimulation/>,
                },
                {
                    heading: '退職所得控除額と受取時の注意',
                    body: '30年間、掛金を拠出した場合の退職所得控除額は1,500万円です。iDeCo以外の退職金がある場合は、受取時期や勤続期間との重複によって控除額が調整されることがあります。この試算では会社の退職金や他の一時金を含めず、退職所得控除後の課税退職所得の目安までを示しています。実際の税額は他の所得や控除などでも変わるため、受取時は最新の制度で確認してください。',
                },
                {
                    heading: '一時金と年金を組み合わせた場合のモデル',
                    body: '年率4%で運用した60歳時点の見込資産額から、退職所得控除額相当を一時金で受け取り、残りを20年間の年金として受け取りながら運用する場合の試算です。実際の税額や金融機関ごとの受取条件を示すものではありません。',
                    afterBody: <IdecoPensionDrawdownChart/>,
                },
            ]}
            relatedTopic={{href: '/learn/ideco', title: 'iDeCoの基本'}}
            relatedTopicLabel="制度を確認する"
            references={[
                {
                    label: 'iDeCo公式サイト「よくあるご質問」',
                    href: 'https://www.ideco-koushiki.jp/faq/',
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
                    label: '財務省「令和7年度税制改正の大綱」',
                    href: 'https://www.mof.go.jp/tax_policy/tax_reform/outline/fy2025/07taikou_01.htm',
                },
            ]}
            contentReviewedOn="2026年12月5日"
        />
    );
}
