import {render, screen, within} from '@testing-library/react';
import LongTermInvestingPage from '../../../../../src/app/learn/long-term-investing/page';

describe('LongTermInvestingPage', () => {
    it('長期投資の考え方とリスクを説明し、次の学習先へ案内する', () => {
        render(<LongTermInvestingPage/>);

        expect(screen.getByRole('heading', {name: '長期投資'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '例：30歳で老後資金を考える'})).toBeInTheDocument();
        expect(screen.getByText(/最初に使うまで約35年あります/)).toBeInTheDocument();
        expect(screen.getByText(/老後資金をその日に一括で使うわけではありません/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '利益を再投資すると複利の効果が期待できる'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '長期でも値下がりや元本割れは起こりうる'})).toBeInTheDocument();
        expect(screen.getByText(/長く保有すれば必ず利益が出るという意味ではありません/)).toBeInTheDocument();
        const drawdownTable = screen.getByRole('table', {name: 'S&P 500の主な過去の下落（終値ベース）'});
        expect(within(drawdownTable).getByRole('row', {name: /世界金融危機/})).toHaveTextContent('-56.8%');
        expect(within(drawdownTable).getByRole('row', {name: /ITバブル崩壊/})).toHaveTextContent('-49.1%');
        expect(within(drawdownTable).getByRole('row', {name: /コロナ禍の急落/})).toHaveTextContent('-33.9%');
        expect(screen.getByRole('link', {name: 'History of Market「S&P 500 Historical Drawdowns」'})).toHaveAttribute(
            'href',
            'https://historyofmarket.com/sp500/drawdown/'
        );
        expect(screen.getByRole('link', {name: '複利の仕組みと試算を詳しく読む'})).toHaveAttribute(
            'href',
            '/learn/compound-interest'
        );
        expect(screen.getByText('資産形成ロードマップ 7 / 10')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：積立投資を学ぶ/})).toHaveAttribute(
            'href',
            '/learn/installment-investing'
        );
    });
});
