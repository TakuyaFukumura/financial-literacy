import {render, screen} from '@testing-library/react';
import DiversificationPage from '../../../../../src/app/learn/diversification/page';

describe('DiversificationPage', () => {
    it('分散投資の観点と限界を説明し、次の学習先へ案内する', () => {
        render(<DiversificationPage/>);

        expect(screen.getByRole('heading', {name: '分散投資'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '分散しても損失は起こりうる'})).toBeInTheDocument();
        expect(screen.queryByText(/損失をなくす方法ではありません/)).not.toBeInTheDocument();
        expect(screen.getByText(/分散は元本や利益を保証しません/)).toBeInTheDocument();
        expect(screen.getByText(/幅広い銘柄を含む指数に連動する商品なら/)).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'インデックス投資の記事'})).toHaveAttribute(
            'href',
            '/learn/index-investing'
        );
        expect(screen.getByText('資産形成ロードマップ 9 / 10')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：インデックス投資を学ぶ/})).toHaveAttribute(
            'href',
            '/learn/index-investing'
        );
    });
});
