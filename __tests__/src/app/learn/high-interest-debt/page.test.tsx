import {render, screen} from '@testing-library/react';
import HighInterestDebtPage from '../../../../../src/app/learn/high-interest-debt/page';

describe('HighInterestDebtPage', () => {
    it('負債への対応と相談先を案内し、次のロードマップ地点へ移動できる', () => {
        render(<HighInterestDebtPage/>);

        expect(screen.getByRole('heading', {name: '資産形成を圧迫する負債を見直す'})).toBeInTheDocument();
        expect(document.getElementById('debts')).toBeInTheDocument();
        expect(screen.getByText(/借入れはすべて資産形成の妨げになるわけではありません/)).toBeInTheDocument();
        expect(screen.getByText(/利息や手数料、返済額が家計を圧迫していないかを見直し/)).toBeInTheDocument();
        expect(screen.getByText(/投資を始める前にすべてを完済すべきとも限りません/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '事業収益につながる借入れもある'})).toBeInTheDocument();
        expect(screen.getByText(/事業用ローンで賃貸業を営み/)).toBeInTheDocument();
        expect(screen.getByText(/空室や家賃下落、修繕費の増加、金利上昇/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '低金利・無利子の借入れは繰り上げ返済を急がない考え方もある'})).toBeInTheDocument();
        expect(screen.getByText(/低金利の住宅ローンや無利子の奨学金では/)).toBeInTheDocument();
        expect(screen.getByText(/住宅ローンが年0.5%なら利息負担は約5,000円/)).toBeInTheDocument();
        expect(screen.getByText(/税金・手数料を差し引く前の利益は約3万円です/)).toBeInTheDocument();
        expect(screen.getByText(/利息を差し引いて約2万5,000円/)).toBeInTheDocument();
        expect(screen.getByText(/運用益は保証されず、元本割れする可能性もあります/)).toBeInTheDocument();
        expect(screen.getByText(/住宅ローン控除などの制度/)).toBeInTheDocument();
        expect(screen.getByText(/生活防衛資金を確保し/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '借入金利と運用利回りを比べる例'})).toBeInTheDocument();
        expect(screen.getByText(/1年間の利息は約15万円です/)).toBeInTheDocument();
        expect(screen.getByText(/年3%で運用できた場合の利益は、税金・手数料を差し引く前で約3万円です/)).toBeInTheDocument();
        expect(screen.getByText(/約500万円を1年間運用する必要があります/)).toBeInTheDocument();
        expect(screen.getByText(/年3%の運用利回りも保証されません/)).toBeInTheDocument();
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
