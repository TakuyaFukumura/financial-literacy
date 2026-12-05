export const IDECO_USAGE_PLAN = {
    minimumMonthlyContribution: 5_000,
    maximumMonthlyContribution: 62_000,
    minimumContributionMonths: 10 * 12,
    maximumContributionMonths: 20 * 12,
    totalContributionMonths: 30 * 12,
} as const;

export const IDECO_USAGE_RETURN_RATES = [0, 0.03, 0.05, 0.07] as const;

export type IdecoUsageReturnRate = typeof IDECO_USAGE_RETURN_RATES[number];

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

export function calculateIdecoUsagePlan(
    annualReturn: number,
    contributionMonths = IDECO_USAGE_PLAN.totalContributionMonths
) {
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

    const monthlyReturn = (1 + annualReturn) ** (1 / 12) - 1;
    const retirementIncomeDeduction = calculateRetirementIncomeDeduction(
        contributionMonths
    );
    let balance = 0;
    let totalContributions = 0;

    for (let month = 0; month < contributionMonths; month += 1) {
        const monthlyContribution = month < IDECO_USAGE_PLAN.minimumContributionMonths
            ? IDECO_USAGE_PLAN.minimumMonthlyContribution
            : IDECO_USAGE_PLAN.maximumMonthlyContribution;

        balance = balance * (1 + monthlyReturn) + monthlyContribution;
        totalContributions += monthlyContribution;
    }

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
