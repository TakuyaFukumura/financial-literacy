import {
    calculateIdecoPensionDrawdown,
    calculateIdecoUsagePlan,
    calculateIdecoUsagePlanBalanceHistory,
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

    it('掛金拠出中の月次残高推移を、既存の60歳時点の見込額と一致させる', () => {
        const balances = calculateIdecoUsagePlanBalanceHistory();

        expect(balances).toHaveLength(361);
        expect([0, 60, 120, 180, 240, 300, 360].map((month) => Math.round(balances[month])))
            .toEqual([0, 330_895, 733_480, 4_995_490, 10_180_876, 16_489_692, 24_165_331]);
        expect(Math.round(balances[360])).toBe(calculateIdecoUsagePlan(0.04).balanceAtEnd);
    });

    it('退職所得控除額を一時金で受け取り、残額を20年間の年金として取り崩す', () => {
        const result = calculateIdecoPensionDrawdown();

        expect(result).toMatchObject({
            annualReturn: 0.04,
            payoutYears: 20,
            initialBalance: 24_165_331,
            totalContributions: 15_480_000,
            lumpSum: 15_000_000,
            initialPensionBalance: 9_165_331,
            annualPensionPayment: 674_401,
        });
        expect(result.balances.filter(({yearsAfterRetirement}) => yearsAfterRetirement % 5 === 0))
            .toEqual([
                {yearsAfterRetirement: 0, balance: 9_165_331},
                {yearsAfterRetirement: 5, balance: 7_498_254},
                {yearsAfterRetirement: 10, balance: 5_469_998},
                {yearsAfterRetirement: 15, balance: 3_002_316},
                {yearsAfterRetirement: 20, balance: 3},
            ]);
    });
});
