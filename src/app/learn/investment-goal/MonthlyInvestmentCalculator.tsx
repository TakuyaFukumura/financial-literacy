'use client';

import {useState} from 'react';

const MAX_YEARS = 80;
const RETURN_SCENARIOS = [0, 2, 4] as const;

const formatYen = (amount: number) => new Intl.NumberFormat('ja-JP').format(amount);

function calculateMonthlyInvestment(
    targetAmount: number,
    preparedAmount: number,
    preparationYears: number,
    annualReturn: number
) {
    const months = preparationYears * 12;
    const monthlyRate = (1 + annualReturn / 100) ** (1 / 12) - 1;
    const growthFactor = (1 + monthlyRate) ** months;
    const futurePreparedAmount = preparedAmount * growthFactor;
    const monthlyContributionFactor = Math.abs(monthlyRate) < Number.EPSILON
        ? months
        : (growthFactor - 1) / monthlyRate;
    const remainingAmount = Math.max(targetAmount - futurePreparedAmount, 0);
    const monthlyInvestment = Math.ceil(remainingAmount / monthlyContributionFactor);

    if (!Number.isFinite(futurePreparedAmount)
        || futurePreparedAmount > Number.MAX_SAFE_INTEGER
        || !Number.isFinite(monthlyContributionFactor)
        || monthlyContributionFactor <= 0
        || !Number.isSafeInteger(monthlyInvestment)) {
        return null;
    }

    return monthlyInvestment;
}

export default function MonthlyInvestmentCalculator() {
    const [targetAmount, setTargetAmount] = useState('12730500');
    const [preparedAmount, setPreparedAmount] = useState('1200000');
    const [preparationYears, setPreparationYears] = useState('20');

    const targetAmountValue = Number(targetAmount);
    const preparedAmountValue = Number(preparedAmount);
    const preparationYearCount = Number(preparationYears);
    const hasInput = [targetAmount, preparedAmount, preparationYears]
        .every((value) => value.trim() !== '');
    const inputsAreValid = hasInput
        && Number.isSafeInteger(targetAmountValue)
        && targetAmountValue >= 0
        && Number.isSafeInteger(preparedAmountValue)
        && preparedAmountValue >= 0
        && Number.isInteger(preparationYearCount)
        && preparationYearCount >= 1
        && preparationYearCount <= MAX_YEARS;
    const scenarioResults = inputsAreValid
        ? RETURN_SCENARIOS.map((annualReturn) => ({
            annualReturn,
            monthlyInvestment: calculateMonthlyInvestment(
                targetAmountValue,
                preparedAmountValue,
                preparationYearCount,
                annualReturn
            ),
        }))
        : [];
    const isValid = inputsAreValid && scenarioResults.every((scenario) => scenario.monthlyInvestment !== null);

    return (
        <section
            aria-labelledby="monthly-investment-calculator-heading"
            className="my-8 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30 sm:p-6"
        >
            <h3
                id="monthly-investment-calculator-heading"
                className="text-xl font-bold text-gray-900 dark:text-white"
            >
                月々の投資額をシミュレーションする
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                目標額・準備済みの金額・準備期間から、年率0%・2%・4%の各シナリオにおける月々の投資額を試算します。
            </p>
            <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                退職金など目標時点で受け取る見込み額は、準備済みの金額には含めず、差し引いた目標額を入力してください。準備済みの金額は準備期間中に運用する前提です。
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor="investment-target-amount"
                        className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >
                        目標額（円）
                    </label>
                    <input
                        id="investment-target-amount"
                        type="number"
                        min="0"
                        step="1"
                        inputMode="numeric"
                        value={targetAmount}
                        onChange={(event) => setTargetAmount(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus-visible:outline-emerald-400"
                    />
                </div>
                <div>
                    <label
                        htmlFor="investment-prepared-amount"
                        className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >
                        すでに準備できている金額（円）
                    </label>
                    <input
                        id="investment-prepared-amount"
                        type="number"
                        min="0"
                        step="1"
                        inputMode="numeric"
                        value={preparedAmount}
                        onChange={(event) => setPreparedAmount(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus-visible:outline-emerald-400"
                    />
                </div>
                <div>
                    <label
                        htmlFor="investment-preparation-years"
                        className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >
                        準備期間（1〜{MAX_YEARS}年）
                    </label>
                    <input
                        id="investment-preparation-years"
                        type="number"
                        min="1"
                        max={MAX_YEARS}
                        step="1"
                        inputMode="numeric"
                        value={preparationYears}
                        onChange={(event) => setPreparationYears(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus-visible:outline-emerald-400"
                    />
                </div>
            </div>

            {isValid ? (
                <div
                    role="status"
                    aria-live="polite"
                    className="mt-5 overflow-x-auto rounded-lg bg-white p-4 text-gray-900 dark:bg-gray-800 dark:text-white"
                >
                    <table className="w-full text-left text-sm">
                        <caption className="mb-3 text-left font-semibold">
                            年率シナリオ別の月々の投資額（運用益は仮定）
                        </caption>
                        <thead>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <th scope="col" className="py-2 pr-4">想定年率</th>
                                <th scope="col" className="py-2">月々の投資額の目安</th>
                            </tr>
                        </thead>
                        <tbody>
                            {scenarioResults.map(({annualReturn, monthlyInvestment}) => (
                                <tr
                                    key={annualReturn}
                                    className="border-b border-gray-200 dark:border-gray-700"
                                >
                                    <th scope="row" className="py-2 pr-4">
                                        {annualReturn}%
                                    </th>
                                    <td className="py-2">{formatYen(monthlyInvestment ?? 0)}円</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p role="alert" className="mt-5 rounded-lg bg-white p-4 font-semibold text-gray-900 dark:bg-gray-800 dark:text-white">
                    目標額と準備済みの金額は0円以上の整数、準備期間は1〜{MAX_YEARS}年の整数で入力してください。計算できる範囲を超えています。
                </p>
            )}

            <p className="mt-3 text-xs leading-5 text-gray-600 dark:text-gray-400">
                準備済みの金額も各シナリオの年率で運用し、毎月末に積み立てる仮定です。年率は予測や保証ではなく、税・手数料・物価上昇を含みません。入力内容は保存されません。
            </p>
        </section>
    );
}
