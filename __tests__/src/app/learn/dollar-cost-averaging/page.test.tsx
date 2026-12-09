import {render, screen} from '@testing-library/react';
import DollarCostAveragingPage from '../../../../../src/app/learn/dollar-cost-averaging/page';

describe('DollarCostAveragingPage', () => {
    it('定額購入の仕組みと利益が保証されない点を説明する', () => {
        render(<DollarCostAveragingPage/>);

        expect(screen.getByRole('heading', {name: 'ドル・コスト平均法'})).toBeInTheDocument();
        expect(screen.getByText(/価格が1,000円なら10口、500円なら20口/)).toBeInTheDocument();
        expect(screen.getByRole('img', {name: '価格が上下する中で、等間隔に同じ金額を購入するイメージ'}))
            .toBeInTheDocument();
        expect(screen.getByText(/価格が下がると多く、上がると少なく購入する例です/)).toBeInTheDocument();
        expect(screen.queryByText(/平均購入価格が必ず下がるわけではなく/)).not.toBeInTheDocument();
        expect(screen.getByRole('link', {name: '← 資産形成ロードマップへ戻る'})).toHaveAttribute(
            'href',
            '/asset-building-roadmap#step-8'
        );
        expect(screen.getByRole('link', {name: '関連記事：インデックス投資'})).toHaveAttribute(
            'href',
            '/learn/index-investing'
        );
    });
});
