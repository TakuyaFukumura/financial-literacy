import {render, screen} from '@testing-library/react';
import DiversificationPage from '../../../../../src/app/learn/diversification/page';

describe('DiversificationPage', () => {
    it('分散投資の観点と限界を説明し、次の学習先へ案内する', () => {
        render(<DiversificationPage/>);

        expect(screen.getByRole('heading', {name: '分散投資'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '分散しても損失は起こりうる'})).toBeInTheDocument();
        expect(screen.getByText(/現地での価格が変わらなくても、為替の変動によって円換算した価値が下がることがあります/)).toBeInTheDocument();
        expect(screen.queryByText(/特定の国・業種・銘柄に偏ることもあります/)).not.toBeInTheDocument();
        expect(screen.getByText(/金や暗号資産なども投資対象になります/)).toBeInTheDocument();
        expect(screen.getByText(/種類を増やすだけで分散効果が高まるとは限りません/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '例：GPIFの資産配分'})).toBeInTheDocument();
        expect(screen.getByText(/国内債券・外国債券・国内株式・外国株式をそれぞれ25%/)).toBeInTheDocument();
        expect(screen.getByText(/個人向けの推奨割合ではありません/)).toBeInTheDocument();
        expect(screen.getByRole('img', {
            name: 'GPIFの基本ポートフォリオ。国内債券、外国債券、国内株式、外国株式がそれぞれ25パーセント',
        })).toBeInTheDocument();
        expect(screen.getByRole('list', {name: '基本ポートフォリオの内訳'}).children).toHaveLength(4);
        expect(screen.getByRole('link', {name: 'GPIF「基本ポートフォリオの考え方」'})).toHaveAttribute(
            'href',
            'https://www.gpif.go.jp/gpif/portfolio.html'
        );
        expect(screen.getByRole('heading', {name: '銘柄を分けた場合の例'})).toBeInTheDocument();
        const concentratedInvestment = screen.getByRole('img', {
            name: '投資先1社の価値が0になり、10単位すべてを失った状態',
        });
        const diversifiedInvestment = screen.getByRole('img', {
            name: '10社のうち1社の価値が0になり、9単位が残った状態',
        });
        const concentratedUnits = concentratedInvestment.querySelectorAll('[aria-hidden="true"]');
        const diversifiedUnits = diversifiedInvestment.querySelectorAll('[aria-hidden="true"]');
        expect(concentratedUnits).toHaveLength(10);
        expect(diversifiedUnits).toHaveLength(10);
        expect(concentratedUnits[0]).toHaveClass('bg-amber-500');
        expect(concentratedUnits[0]).toHaveTextContent('×');
        expect(diversifiedUnits[0]).toHaveClass('bg-amber-500');
        expect(diversifiedUnits[0]).toHaveTextContent('×');
        expect(diversifiedUnits[1]).toHaveClass('bg-blue-700');
        expect(diversifiedUnits[1]).toBeEmptyDOMElement();
        expect(screen.getByText(/10単位の損失（全額）/)).toBeInTheDocument();
        expect(screen.getByText(/1単位の損失（10%）/)).toBeInTheDocument();
        expect(screen.getByText(/投資額を10単位とし、10社に均等配分/)).toBeInTheDocument();
        expect(screen.getByText(/市場全体や複数社の下落では、損失は10%に限られません/)).toBeInTheDocument();
        expect(screen.queryByText(/損失をなくす方法ではありません/)).not.toBeInTheDocument();
        expect(screen.queryByText(/分散は元本や利益を保証しません/)).not.toBeInTheDocument();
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
