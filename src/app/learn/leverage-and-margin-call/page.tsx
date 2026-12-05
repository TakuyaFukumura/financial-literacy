import type {Metadata} from 'next';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: 'レバレッジと追証 | お金の学び場',
    description: 'レバレッジで損益が拡大する仕組みや、追証が発生する条件と取引前の確認点を学びます。',
};

export default function LeverageAndMarginCallPage() {
    return (
        <LearningTopicPage
            category="投資の仕組みとリスク"
            title="レバレッジと追証"
            diagram={{
                title: 'レバレッジで損益の振れ幅が大きくなる',
                description: '取引額が自己資金を上回ると、価格変動が自己資金に対して大きく影響します。',
                layout: 'flow',
                items: [
                    {label: '自己資金を担保にする', detail: '取引に必要な証拠金を預ける。'},
                    {label: '大きな取引額を持つ', detail: '価格変動の影響を受ける金額が自己資金より大きくなる。'},
                    {label: '損失と追加負担', detail: '損失が証拠金に対して大きくなり、追証が必要になる場合がある。'},
                ],
            }}
            backHref="/risks-and-pitfalls"
            backLabel="リスクと落とし穴へ戻る"
            tags={['投資商品', '投資手法', 'リスク']}
            introduction="レバレッジを使うと、預けた証拠金より大きな金額の取引ができます。利益が大きくなる可能性がある一方、損失も拡大し、取引によっては追加の証拠金（追証）が必要になることがあります。"
            sections={[
                {
                    heading: 'レバレッジは損益の振れ幅を大きくする',
                    body: 'たとえば、証拠金10万円で5倍にあたる50万円分の取引をする単純な例では、価格が10%不利な方向へ動くと損失は約5万円です。これは証拠金の半分に相当します。手数料や金利、価格変動のタイミングなどを除いた例ですが、取引額が大きいほど小さな値動きでも損益への影響が大きくなります。',
                },
                {
                    heading: '追証が発生する仕組み',
                    body: '価格変動で損失が増え、証拠金の維持に必要な水準を下回ると、取引条件に応じて追加の証拠金を求められることがあります。期限までに対応できない場合、保有する建玉が強制的に決済されることがあります。商品によっては追証ではなくロスカットが適用されるなど、仕組みは一律ではありません。',
                },
                {
                    heading: 'ロスカットでも損失が限定されるとは限らない',
                    body: '相場が急変すると、決済注文が想定した価格で成立せず、ロスカットの基準を超える損失が出ることがあります。取引によっては、損失が預けた証拠金を上回る可能性もあります。ロスカットを損失の上限と考えず、急な値動きや流動性の低下も想定しておきましょう。',
                },
                {
                    heading: '取引前に確認すること',
                    body: '取引額に対する必要証拠金、追証やロスカットの発生条件、対応期限、未対応時の処理、証拠金を超える損失の可能性、手数料や金利を確認しましょう。これらの条件は商品や業者によって異なります。契約締結前交付書面や取引ルールを読み、仕組みを理解できない場合は取引を急がないことが大切です。',
                },
            ]}
            relatedTopic={{href: '/learn/exchange-rate-risk', title: '為替リスク'}}
            references={[
                {
                    label: '日本取引所グループ「信用取引の目的・仕組み」',
                    href: 'https://www.jpx.co.jp/equities/trading/margin/outline/01.html',
                },
                {
                    label: '金融庁「いわゆる外国為替証拠金取引について」',
                    href: 'https://www.fsa.go.jp/ordinary/iwagai/index.html',
                },
            ]}
        />
    );
}
