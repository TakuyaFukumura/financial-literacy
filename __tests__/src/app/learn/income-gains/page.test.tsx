import {render, screen} from '@testing-library/react';
import IncomeGainsPage from '../../../../../src/app/learn/income-gains/page';

describe('IncomeGainsPage', () => {
    it('インカムゲインの例や利益との違い、リスクを説明する', () => {
        render(<IncomeGainsPage/>);

        expect(screen.getByRole('heading', {name: 'インカムゲイン'})).toBeInTheDocument();
        expect(screen.getByRole('figure', {name: '資産を保有して収益を受け取る'})).toBeInTheDocument();
        expect(screen.getByText('配当金、利子、賃料、分配金など。')).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '保有中に受け取る収益'})).toBeInTheDocument();
        expect(screen.getByText(/投資信託の分配金も受け取りの一つ/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '受取額がそのまま利益とは限らない'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '資産価格の変化も含めて成果を見る'})).toBeInTheDocument();
        expect(screen.getByText(/手数料や税金を考慮する前の合計は10,100円/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '収益が続く保証はない'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '収益のもう一つの形：値上がり益（キャピタルゲイン）'})).toHaveAttribute(
            'href',
            '/learn/capital-gains'
        );
    });
});
