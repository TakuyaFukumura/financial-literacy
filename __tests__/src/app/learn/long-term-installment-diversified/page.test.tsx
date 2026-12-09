import {render, screen} from '@testing-library/react';
import LongTermInstallmentDiversifiedPage from '../../../../../src/app/learn/long-term-installment-diversified/page';

describe('LongTermInstallmentDiversifiedPage', () => {
    it('長期・積立・分散の考え方と投資リスクを説明する', () => {
        render(<LongTermInstallmentDiversifiedPage/>);

        expect(screen.getByRole('heading', {name: '長期・積立・分散投資'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '長期：時間をかけて運用する'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '積立：定期的に購入する'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '分散：投資先を分ける'})).toBeInTheDocument();
        expect(screen.getByText(/その一つに、一定額ずつ購入する「ドル・コスト平均法」/)).toBeInTheDocument();
        expect(screen.getByText(/損失を防いだり利益を保証したりするものではありません/)).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'ドル・コスト平均法の仕組みと注意点を詳しく読む'})).toHaveAttribute(
            'href',
            '/learn/dollar-cost-averaging'
        );
        expect(screen.getByText('資産形成ロードマップ 9 / 10')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：インデックス投資を学ぶ/})).toHaveAttribute(
            'href',
            '/learn/index-investing'
        );
    });

    it('各カードから対応する解説セクションへ移動できる', () => {
        const {container} = render(<LongTermInstallmentDiversifiedPage/>);

        expect(container.querySelector('#long-term')).toBeInTheDocument();
        expect(container.querySelector('#installment')).toBeInTheDocument();
        expect(container.querySelector('#diversified')).toBeInTheDocument();
    });
});
