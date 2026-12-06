import {fireEvent, render, screen} from '@testing-library/react';
import CompoundInterestPage from '../../../../../src/app/learn/compound-interest/page';

describe('CompoundInterestPage', () => {
    it('単利との違いと比較グラフを表示する', () => {
        render(<CompoundInterestPage/>);

        expect(screen.getByRole('heading', {name: '単利との違い'})).toBeInTheDocument();
        expect(screen.getByText(/年利5%で40年間/)).toBeInTheDocument();
        expect(screen.getByText(/単利の残高は300万円、複利では約704万円/)).toBeInTheDocument();
        expect(screen.getByText(/元本100万円、年利5%、税金・手数料なしの場合のイメージです。単利は毎年5万円ずつ増え/)).toBeInTheDocument();
        const comparisonText = screen.getByText(/単利は元本だけをもとに/);
        const comparisonChart = screen.getByRole('img', {name: '単利と複利の残高推移'});
        expect(comparisonText.compareDocumentPosition(comparisonChart) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
        expect(screen.getByText('複利（利息を再投資）')).toBeInTheDocument();
        expect(screen.getAllByText('40')).toHaveLength(2);
        expect(screen.getByRole('heading', {name: '0歳で100万円を投資したら？'})).toBeInTheDocument();
        expect(screen.getByText(/年率5%なら、70歳時点の残高は約3,043万円です/)).toBeInTheDocument();
        expect(screen.getByText(/物価上昇も反映していない試算です/)).toBeInTheDocument();
        expect(screen.getByRole('img', {
            name: '元本100万円、年率5%で70年間運用した場合の残高推移',
        })).toBeInTheDocument();
        expect(screen.getByText('約3,043万円')).toBeInTheDocument();
    });

    it('投資元本と利回りの変更に合わせて試算額を更新する', () => {
        render(<CompoundInterestPage/>);

        fireEvent.change(screen.getByRole('spinbutton', {name: '投資元本（円）'}), {
            target: {value: '2000000'},
        });
        expect(screen.getByRole('status')).toHaveTextContent('70歳時点の残高（試算）：約6,085万円');

        fireEvent.change(screen.getByRole('spinbutton', {name: '利回り（年率、%）'}), {
            target: {value: '3'},
        });
        expect(screen.getByRole('status')).toHaveTextContent('70歳時点の残高（試算）：約1,584万円');
        expect(screen.getByRole('img', {
            name: '元本200万円、年率3%で70年間運用した場合の残高推移',
        })).toBeInTheDocument();
    });
});
