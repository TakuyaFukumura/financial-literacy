import type {Metadata} from 'next';
import LearningTopicPage from '../LearningTopicPage';

export const metadata: Metadata = {
    title: '値上がり益（キャピタルゲイン）の基本 | お金の学び場',
    description: '値上がり益の仕組みや利益の計算、含み益との違い、税金の基本を学びます。',
};

export default function CapitalGainsPage() {
    return (
        <LearningTopicPage
            category="投資商品の基礎"
            title="値上がり益（キャピタルゲイン）"
            tags={['投資商品', '株式', '投資信託', '税制', 'リスク']}
            introduction="値上がり益（キャピタルゲイン）とは、株式や投資信託などの資産を取得した価格より高く売却したときに得られる利益です。"
            diagram={{
                title: '取得から売却までの値上がり益',
                description: '価格が上がっただけでは含み益で、売却すると値上がり益が確定します。',
                layout: 'flow',
                items: [
                    {label: '1口1,000円で取得', detail: '投資信託を購入します。'},
                    {label: '価格が1,300円に上昇', detail: '売却前は1口300円の含み益です。'},
                    {label: '1,300円で売却', detail: '手数料や税金を考慮する前の値上がり益は1口300円です。'},
                ],
            }}
            sections={[
                {
                    heading: '売却して初めて利益が確定する',
                    body: '保有している資産の価格が取得時より上がっていても、売却するまでは含み益です。売却すると利益が確定し、現金として受け取れます。配当や利息のように保有中に受け取る収益とは、得られるタイミングが異なります。',
                },
                {
                    heading: '値上がり益の計算例',
                    body: 'たとえば、1口1,000円で取得した投資信託を1,300円で売却した場合、値上がり益は1口あたり300円です。実際に手元に残る金額を考えるときは、売買手数料や税金なども確認しましょう。税務上の計算方法は、資産や取引によって異なる場合があります。',
                },
                {
                    heading: '値下がりすれば損失になる',
                    body: '売却価格が取得価格を下回れば、売却によって損失が確定します。保有中に価格が下がった状態は含み損です。価格は常に上がるとは限らず、売却時期によっては投資した金額を下回ることがあります。',
                },
                {
                    heading: '税金は口座や制度を確認する',
                    body: '投資で得た利益への税金は、資産の種類や口座、制度などによって扱いが異なります。課税口座では利益に税金がかかることがあり、NISAでは対象となる利益が非課税です。ただし、NISAも値下がりを防ぐ制度ではありません。個別の取引については、国税庁や金融庁の最新情報を確認しましょう。',
                },
            ]}
            relatedTopic={{href: '/learn/nisa', title: 'NISA'}}
            relatedTopicLabel="関連記事"
            references={[
                {
                    label: '国税庁「株式等を譲渡したときの課税」',
                    href: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm',
                },
                {
                    label: '金融庁「NISAを知る」',
                    href: 'https://www.fsa.go.jp/policy/nisa2/know/index.html',
                },
            ]}
        />
    );
}
