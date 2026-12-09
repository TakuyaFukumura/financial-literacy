import {render, screen} from '@testing-library/react';
import InstallmentInvestingPage from '../../../../../src/app/learn/installment-investing/page';

describe('InstallmentInvestingPage', () => {
    it('積立とドル・コスト平均法の違いと注意点を説明する', () => {
        render(<InstallmentInvestingPage/>);

        expect(screen.getByRole('heading', {name: '積立投資', level: 1})).toBeInTheDocument();
        expect(screen.getByText(/証券会社によって選べる頻度は異なりますが、毎月や毎日などの積立設定が可能な場合があります/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: 'ドル・コスト平均法は積立方法の一つ'})).toBeInTheDocument();
        expect(screen.getByText(/定期的に一定額ずつ購入する方法です/)).toBeInTheDocument();
        expect(screen.queryByText(/どちらも利益を保証するものではありません/)).not.toBeInTheDocument();
        expect(screen.queryByText(/平均購入価格が必ず下がるわけではなく/)).not.toBeInTheDocument();
        expect(screen.getByText(/一度に高値で買ってしまうリスクを抑えやすいのがメリットです/)).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'ドル・コスト平均法の詳しい仕組みと注意点を読む'})).toHaveAttribute(
            'href',
            '/learn/dollar-cost-averaging'
        );
        expect(screen.getByText('資産形成ロードマップ 8 / 10')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：分散投資を学ぶ/})).toHaveAttribute(
            'href',
            '/learn/diversification'
        );
    });
});
