import {render, screen} from '@testing-library/react';
import HighInterestDebtPage from '../../../../../src/app/learn/high-interest-debt/page';

describe('HighInterestDebtPage', () => {
    it('負債への対応と相談先を案内し、次のロードマップ地点へ移動できる', () => {
        render(<HighInterestDebtPage/>);

        expect(screen.getByRole('heading', {name: '高金利負債への対応を考える'})).toBeInTheDocument();
        expect(document.getElementById('debts')).toBeInTheDocument();
        expect(screen.getByText(/投資を始める前にすべての負債を完済すべきとは限りません/)).toBeInTheDocument();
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
