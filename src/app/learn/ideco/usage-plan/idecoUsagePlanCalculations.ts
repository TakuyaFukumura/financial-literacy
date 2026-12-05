export const IDECO_USAGE_PLAN = {
    minimumMonthlyContribution: 5_000,
    maximumMonthlyContribution: 62_000,
    minimumContributionMonths: 10 * 12,
    maximumContributionMonths: 20 * 12,
    totalContributionMonths: 30 * 12,
} as const;

export const IDECO_USAGE_PENSION_PLAN = {
    annualReturn: 0.04,
    payoutYears: 20,
} as const;

export const IDECO_USAGE_RETURN_RATES = [0, 0.03, 0.05, 0.07] as const;

export type IdecoUsageReturnRate = typeof IDECO_USAGE_RETURN_RATES[number];

function validateIdecoUsagePlanInputs(annualReturn: number, contributionMonths: number) {
    if (!Number.isFinite(annualReturn) || annualReturn <= -1) {
        throw new RangeError('年間運用利回りは-100%より大きい有限値で指定してください。');
    }

    if (
        !Number.isInteger(contributionMonths) ||
        contributionMonths < 0 ||
        contributionMonths > IDECO_USAGE_PLAN.totalContributionMonths
    ) {
        throw new RangeError('掛金拠出月数は0から360までの整数で指定してください。');
    }
}

function calculateMonthlyContributionBalances(annualReturn: number, contributionMonths: number) {
    const monthlyReturn = (1 + annualReturn) ** (1 / 12) - 1;
    let balance = 0;
    let totalContributions = 0;
    const monthlyBalances = [balance];

    for (let month = 0; month < contributionMonths; month += 1) {
        const monthlyContribution = month < IDECO_USAGE_PLAN.minimumContributionMonths
            ? IDECO_USAGE_PLAN.minimumMonthlyContribution
            : IDECO_USAGE_PLAN.maximumMonthlyContribution;

        balance = balance * (1 + monthlyReturn) + monthlyContribution;
        totalContributions += monthlyContribution;
        monthlyBalances.push(balance);
    }

    return {balance, totalContributions, monthlyBalances};
}

export function calculateRetirementIncomeDeduction(contributionMonths: number) {
    if (!Number.isInteger(contributionMonths) || contributionMonths < 0) {
        throw new RangeError('掛金拠出月数は0以上の整数で指定してください。');
    }

    if (contributionMonths === 0) {
        return 0;
    }

    const contributionYears = Math.ceil(contributionMonths / 12);

    if (contributionYears <= 20) {
        return Math.max(800_000, contributionYears * 400_000);
    }

    return 8_000_000 + (contributionYears - 20) * 700_000;
}

export function calculateIdecoUsagePlanBalanceHistory(
    annualReturn: number = IDECO_USAGE_PENSION_PLAN.annualReturn,
    contributionMonths = IDECO_USAGE_PLAN.totalContributionMonths
) {
    validateIdecoUsagePlanInputs(annualReturn, contributionMonths);
    return calculateMonthlyContributionBalances(annualReturn, contributionMonths).monthlyBalances;
}

export function calculateIdecoUsagePlan(
    annualReturn: number,
    contributionMonths = IDECO_USAGE_PLAN.totalContributionMonths
) {
    validateIdecoUsagePlanInputs(annualReturn, contributionMonths);
    const retirementIncomeDeduction = calculateRetirementIncomeDeduction(
        contributionMonths
    );
    const {balance, totalContributions} = calculateMonthlyContributionBalances(
        annualReturn,
        contributionMonths
    );

    const balanceAtEnd = Math.round(balance);
    const taxableRetirementIncome = Math.floor(
        Math.max(0, balanceAtEnd - retirementIncomeDeduction) / 2
    );

    return {
        annualReturn,
        balanceAtEnd,
        totalContributions,
        retirementIncomeDeduction,
        taxableRetirementIncome,
    };
}

export function calculateIdecoPensionDrawdown(
    payoutYears = IDECO_USAGE_PENSION_PLAN.payoutYears
) {
    if (!Number.isInteger(payoutYears) || payoutYears <= 0) {
        throw new RangeError('年金の受取期間は1年以上の整数で指定してください。');
    }

    const retirementPlan = calculateIdecoUsagePlan(IDECO_USAGE_PENSION_PLAN.annualReturn);
    const initialPensionBalance = Math.max(
        0,
        retirementPlan.balanceAtEnd - retirementPlan.retirementIncomeDeduction
    );
    const annualPensionPayment = Math.round(
        initialPensionBalance *
        IDECO_USAGE_PENSION_PLAN.annualReturn /
        (1 - (1 + IDECO_USAGE_PENSION_PLAN.annualReturn) ** -payoutYears)
    );
    let balance = initialPensionBalance;
    const balances = [{yearsAfterRetirement: 0, balance}];

    for (let year = 1; year <= payoutYears; year += 1) {
        balance = Math.max(
            0,
            Math.round(balance * (1 + IDECO_USAGE_PENSION_PLAN.annualReturn) - annualPensionPayment)
        );
        balances.push({yearsAfterRetirement: year, balance});
    }

    return {
        ...IDECO_USAGE_PENSION_PLAN,
        initialBalance: retirementPlan.balanceAtEnd,
        totalContributions: retirementPlan.totalContributions,
        lumpSum: retirementPlan.retirementIncomeDeduction,
        initialPensionBalance,
        annualPensionPayment,
        balances,
    };
}
