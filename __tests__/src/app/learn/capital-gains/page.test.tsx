import {render, screen} from '@testing-library/react';
import CapitalGainsPage from '../../../../../src/app/learn/capital-gains/page';

describe('CapitalGainsPage', () => {
    it('値上がり益の仕組みやリスク、税制の基本と参考情報を説明する', () => {
        render(<CapitalGainsPage/>);

        expect(screen.getByRole('heading', {name: '値上がり益（キャピタルゲイン）'})).toBeInTheDocument();
        expect(screen.getByRole('figure', {name: '取得から売却までの値上がり益'})).toBeInTheDocument();
        expect(screen.getByText('価格が1,300円に上昇')).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '売却して初めて利益が確定する'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '値上がり益の計算例'})).toBeInTheDocument();
        expect(screen.getByText(/1口あたり300円/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '値下がりすれば損失になる'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '税金は口座や制度を確認する'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '国税庁「株式等を譲渡したときの課税」'})).toHaveAttribute(
            'href',
            'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1463.htm'
        );
        expect(screen.getByRole('link', {name: '関連記事：NISA'})).toHaveAttribute(
            'href',
            '/learn/nisa'
        );
    });
});
