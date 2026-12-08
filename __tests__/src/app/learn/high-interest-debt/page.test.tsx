import {render, screen} from '@testing-library/react';
import HighInterestDebtPage from '../../../../../src/app/learn/high-interest-debt/page';

describe('HighInterestDebtPage', () => {
    it('負債への対応と相談先を案内し、次のロードマップ地点へ移動できる', () => {
        render(<HighInterestDebtPage/>);

        expect(screen.getByRole('heading', {name: '資産形成を圧迫する負債を見直す'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '負債の目的と負担で対応を整理する'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '高金利・返済負担が大きい'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '事業収益につながる'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '低金利・無利子'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '負債が資産形成を圧迫する理由'})).toBeInTheDocument();
        expect(screen.getByText(/元本に充てる分は借入残高を減らしますが、利息や手数料は別の負担です/)).toBeInTheDocument();
        expect(screen.getByText(/貯蓄や投資、急な出費への備えに回せるお金が限られます/)).toBeInTheDocument();
        expect(document.getElementById('debts')).toBeInTheDocument();
        expect(screen.getByText(/負債があるからといって、必ずしも資産形成の妨げになるわけではありません/)).toBeInTheDocument();
        expect(screen.getByText(/残高、金利、手数料、毎月の返済額、返済日を確認します/)).toBeInTheDocument();
        expect(screen.getByText(/借入先や公的な相談窓口に早めに相談してください/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '事業収益につながる借入れもある'})).toBeInTheDocument();
        expect(screen.getByText(/事業用ローンで賃貸業を営み/)).toBeInTheDocument();
        expect(screen.getByText(/空室や家賃下落、修繕費の増加、金利上昇で収支は変わります/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '低金利・無利子なら繰り上げ返済を急がない選択も'})).toBeInTheDocument();
        expect(screen.getByText(/低金利の住宅ローンや無利子の奨学金では/)).toBeInTheDocument();
        expect(screen.getByText(/年0.5%の住宅ローンの利息は約5,000円/)).toBeInTheDocument();
        expect(screen.getByText(/税・手数料前の利益は約3万円/)).toBeInTheDocument();
        expect(screen.getByText(/利息を差し引いて約2万5,000円/)).toBeInTheDocument();
        expect(screen.getByText(/住宅ローン控除などの制度/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '高金利の借入れと運用益を比べる例'})).toBeInTheDocument();
        expect(screen.getByText(/残高が1年間変わらないとすると、利息は約15万円です/)).toBeInTheDocument();
        expect(screen.getByText(/約500万円を1年間運用する必要があります/)).toBeInTheDocument();
        expect(screen.getByText(/借入れをして投資することを勧めるものではありません/)).toBeInTheDocument();
        expect(Array.from(document.querySelectorAll('article section[id]')).map((section) => section.id)).toEqual([
            'debt-impact',
            'debts',
            'interest-comparison',
            'productive-debt',
            'low-interest-debt',
        ]);
        expect(screen.getByRole('link', {name: '金融庁「多重債務者対策・貸金業法等について」'})).toHaveAttribute(
            'href',
            'https://www.fsa.go.jp/policy/kashikin/index.html'
        );
        expect(screen.getByRole('link', {name: '消費者庁「消費者ホットライン」'})).toHaveAttribute(
            'href',
            'https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/'
        );
        expect(screen.getByText('資産形成ロードマップ 5 / 8')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：生活防衛資金の考え方を知る/})).toHaveAttribute(
            'href',
            '/asset-building-roadmap#step-6'
        );
    });
});
