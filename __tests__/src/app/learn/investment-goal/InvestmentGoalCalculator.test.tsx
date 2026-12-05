import {fireEvent, render, screen} from '@testing-library/react';
import MonthlyInvestmentCalculator from '../../../../../src/app/learn/investment-goal/MonthlyInvestmentCalculator';
import RetirementGoalAmountCalculator from '../../../../../src/app/learn/investment-goal/RetirementGoalAmountCalculator';

describe('RetirementGoalAmountCalculator', () => {
    it('月々の不足額と老後期間から必要額を計算する', () => {
        render(<RetirementGoalAmountCalculator/>);

        expect(screen.getByRole('status')).toHaveTextContent('12,730,500円（約1,273万円）');

        fireEvent.change(screen.getByLabelText('65歳以降の期間（1〜80年）'), {target: {value: '30'}});

        expect(screen.getByRole('status')).toHaveTextContent('15,276,600円');
    });
});

describe('MonthlyInvestmentCalculator', () => {
    it('準備済み資金を利回りシナリオに応じて運用した場合の月額を比較する', () => {
        render(<MonthlyInvestmentCalculator/>);

        expect(screen.getByRole('heading', {name: '月々の投資額をシミュレーションする'})).toBeInTheDocument();
        const zeroRateRow = screen.getByRole('row', {name: /0%/});
        const twoPercentRateRow = screen.getByRole('row', {name: /2%/});
        const fourPercentRateRow = screen.getByRole('row', {name: /4%/});
        expect(zeroRateRow).toHaveTextContent('48,044円');
        expect(twoPercentRateRow).toHaveTextContent(/\d+,\d+円/);
        expect(fourPercentRateRow).toHaveTextContent(/\d+,\d+円/);
        expect(fourPercentRateRow).not.toHaveTextContent('初期シナリオ');

        fireEvent.change(screen.getByLabelText('目標額（円）'), {target: {value: '18000000'}});

        expect(screen.getByRole('row', {name: /0%/})).toHaveTextContent('70,000円');
    });

    it('準備済みの資金も各シナリオの年率で増える前提で計算する', () => {
        render(<MonthlyInvestmentCalculator/>);

        fireEvent.change(screen.getByLabelText('目標額（円）'), {target: {value: '2000000'}});
        expect(screen.getByRole('row', {name: /0%/})).toHaveTextContent('3,334円');
        expect(screen.getByRole('row', {name: /4%/})).toHaveTextContent('0円');
    });

    it('準備済みの額が必要額を上回る場合、追加の投資額を0円にする', () => {
        render(<MonthlyInvestmentCalculator/>);

        fireEvent.change(screen.getByLabelText('すでに準備できている金額（円）'), {target: {value: '20000000'}});

        expect(screen.getByRole('row', {name: /4%/})).toHaveTextContent('0円');
    });

    it('無効な期間では計算結果を表示しない', () => {
        render(<MonthlyInvestmentCalculator/>);

        fireEvent.change(screen.getByLabelText('準備期間（1〜80年）'), {target: {value: '0'}});

        expect(screen.getByRole('alert')).toHaveTextContent('準備期間は1〜80年の整数で入力してください');
        expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });

    it('既存資金と積立額がシナリオ利回りで目標を超えると追加投資額を0円にする', () => {
        render(<MonthlyInvestmentCalculator/>);

        fireEvent.change(screen.getByLabelText('目標額（円）'), {target: {value: '1000000'}});

        expect(screen.getByRole('row', {name: /4%/})).toHaveTextContent('0円');
    });
});
