import {render, screen} from '@testing-library/react';
import LongTermInvestingPage from '../../../../../src/app/learn/long-term-investing/page';

describe('LongTermInvestingPage', () => {
    it('長期投資の考え方とリスクを説明し、次の学習先へ案内する', () => {
        render(<LongTermInvestingPage/>);

        expect(screen.getByRole('heading', {name: '長期投資'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '長期でも値下がりや元本割れは起こりうる'})).toBeInTheDocument();
        expect(screen.getByText(/長く保有すれば必ず利益が出るという意味ではありません/)).toBeInTheDocument();
        expect(screen.getByText('資産形成ロードマップ 7 / 10')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：積立投資を学ぶ/})).toHaveAttribute(
            'href',
            '/learn/installment-investing'
        );
    });
});
