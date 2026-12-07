import {render, screen} from '@testing-library/react';
import HouseholdImprovementPage from '../../../../../src/app/learn/household-improvement/page';

describe('HouseholdImprovementPage', () => {
    it('家計の収支改善の方法を案内し、次のロードマップ地点へ移動できる', () => {
        render(<HouseholdImprovementPage/>);

        expect(screen.getByRole('heading', {name: '家計の収支を改善する方法'})).toBeInTheDocument();
        expect(document.getElementById('fixed-costs')).toBeInTheDocument();
        expect(screen.getByText(/毎月または定期的に支払っている契約やサービス/)).toBeInTheDocument();
        expect(screen.queryByText(/家計の現状を把握したら/)).not.toBeInTheDocument();
        expect(screen.queryByText(/住居費、通信費、保険料/)).not.toBeInTheDocument();
        expect(document.getElementById('debts')).not.toBeInTheDocument();
        expect(screen.getByText('資産形成ロードマップ 4 / 8')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：高金利負債への対応を考える/})).toHaveAttribute(
            'href',
            '/asset-building-roadmap#step-5'
        );
    });
});
