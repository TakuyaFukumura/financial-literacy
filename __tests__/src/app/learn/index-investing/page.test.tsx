import {render, screen} from '@testing-library/react';
import IndexInvestingPage from '../../../../../src/app/learn/index-investing/page';

describe('IndexInvestingPage', () => {
    it('インデックス投資の仕組みや商品選び、リスクを説明する', () => {
        render(<IndexInvestingPage/>);

        expect(screen.getByRole('heading', {name: 'インデックス投資'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '指数に連動することを目指す'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '市場の平均的な値動きに沿った成果を目指せる'})).toBeInTheDocument();
        expect(screen.getByText(/個別銘柄を選んで市場平均を上回ろうとするのではなく/)).toBeInTheDocument();
        expect(screen.getByText(/値動きや損失が小さくなるとは限りません/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '全世界株式インデックスファンドを確認する'})).toBeInTheDocument();
        expect(screen.getByText(/全世界株式ETFのVTは2026年12月9日に確認した時点で約1万銘柄を保有しています/)).toBeInTheDocument();
        expect(screen.getByText(/銘柄数だけで分散の度合いが決まるわけではありません/)).toBeInTheDocument();
        expect(screen.getByText(/一部の金融機関では、投資信託を100円から購入できる場合があります/))
            .toBeInTheDocument();
        expect(screen.getByText(/最低購入額や対象商品は金融機関や注文方法によって異なります/))
            .toBeInTheDocument();
        expect(screen.getByText(/少額でも元本割れする可能性があります/)).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '松井証券の公式FAQ'})).toHaveAttribute(
            'href',
            'https://support.matsui.co.jp/faq/show/11353?site_domain=faq'
        );
        expect(screen.getByRole('link', {name: 'VanguardのVT公式情報'})).toHaveAttribute(
            'href',
            'https://investor.vanguard.com/investment-products/etfs/profile/vt'
        );
        expect(screen.getByRole('heading', {name: '指数の構成を確認する'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '分散投資の記事'})).toHaveAttribute(
            'href',
            '/learn/diversification'
        );
        expect(screen.getByRole('heading', {name: '元本割れすることもある'})).toBeInTheDocument();
        expect(screen.getByText(/過去の実績は将来の利益を保証しません/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '指数と費用を確認する'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '信託報酬の低コスト例（年率・税込）'})).toBeInTheDocument();
        expect(screen.getByText(/投資信託：全世界株式インデックス型で年0.05775%以内/)).toBeInTheDocument();
        expect(screen.getByText(/ETF：TOPIX連動型で年0.0495%以内/)).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'eMAXIS Slim 全世界株式（オール・カントリー）の目論見書'}))
            .toHaveAttribute('href', 'https://www.am.mufg.jp/pdf/seimokuromi/253425/253425_20260725.pdf');
        expect(screen.getByRole('link', {name: 'iシェアーズ・コア TOPIX ETF'}))
            .toHaveAttribute('href', 'https://www.blackrock.com/jp/individual/ja/ishares/tse-series');
        expect(screen.getByText(/各種類の絶対的な最安値ではなく/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: 'もっと学びたい人へ'})).toBeInTheDocument();
        expect(screen.getByText('『インデックス投資は勝者のゲーム』')).toBeInTheDocument();
        expect(screen.getByText('『ウォール街のランダム・ウォーカー』')).toBeInTheDocument();
        expect(screen.queryByRole('link', {name: '『インデックス投資は勝者のゲーム』'})).not.toBeInTheDocument();
        expect(screen.queryByRole('link', {name: '『ウォール街のランダム・ウォーカー』'})).not.toBeInTheDocument();
        expect(screen.getByText('資産形成ロードマップ：地点9の続き')).toBeInTheDocument();
        expect(screen.queryByText('資産形成ロードマップ 9 / 10')).not.toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：NISAの仕組みを知る/})).toHaveAttribute(
            'href',
            '/learn/nisa'
        );
        expect(screen.queryByRole('link', {name: '関連記事：NISA'})).not.toBeInTheDocument();
        expect(screen.getByRole('link', {name: '金融庁「NISA特設ウェブサイト 資料コーナー」'})).toBeInTheDocument();
    });
});
