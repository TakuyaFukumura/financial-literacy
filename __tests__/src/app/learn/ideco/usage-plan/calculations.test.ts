import {
    calculateIdecoUsagePlan,
    calculateRetirementIncomeDeduction,
} from '../../../../../../src/app/learn/ideco/usage-plan/idecoUsagePlanCalculations';

describe('iDeCo活用モデルの計算', () => {
    it('360か月の掛金拠出期間から退職所得控除額を計算する', () => {
        expect(calculateRetirementIncomeDeduction(360)).toBe(15_000_000);
    });

    it('掛金拠出月数が0なら退職所得控除額も0とする', () => {
        expect(calculateRetirementIncomeDeduction(0)).toBe(0);
    });

    it('整数でない掛金拠出月数は拒否する', () => {
        expect(() => calculateRetirementIncomeDeduction(1.5)).toThrow(RangeError);
    });

    it('運用利回り0%では拠出額の合計を見込資産額として計算する', () => {
        expect(calculateIdecoUsagePlan(0)).toEqual({
            annualReturn: 0,
            balanceAtEnd: 15_480_000,
            totalContributions: 15_480_000,
            retirementIncomeDeduction: 15_000_000,
            taxableRetirementIncome: 240_000,
        });
    });

    it('年率3%の運用を前提に毎月の拠出を複利で計算する', () => {
        expect(calculateIdecoUsagePlan(0.03).balanceAtEnd).toBe(21_524_268);
    });

    it('年率4%の見込資産額を5年ごとの拠出期間で計算する', () => {
        expect([
            calculateIdecoUsagePlan(0.04, 60).balanceAtEnd,
            calculateIdecoUsagePlan(0.04, 120).balanceAtEnd,
            calculateIdecoUsagePlan(0.04, 180).balanceAtEnd,
            calculateIdecoUsagePlan(0.04, 240).balanceAtEnd,
            calculateIdecoUsagePlan(0.04, 300).balanceAtEnd,
            calculateIdecoUsagePlan(0.04, 360).balanceAtEnd,
        ]).toEqual([330_895, 733_480, 4_995_490, 10_180_876, 16_489_692, 24_165_331]);
    });
});
