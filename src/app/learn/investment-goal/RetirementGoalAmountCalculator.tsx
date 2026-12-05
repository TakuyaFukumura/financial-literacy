'use client';

import {useState} from 'react';

const MAX_YEARS = 80;

const formatYen = (amount: number) => new Intl.NumberFormat('ja-JP').format(amount);
const formatManYen = (amount: number) =>
    new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 0}).format(Math.round(amount / 10_000));

export default function RetirementGoalAmountCalculator() {
    const [monthlyShortfall, setMonthlyShortfall] = useState('42435');
    const [retirementYears, setRetirementYears] = useState('25');

    const monthlyShortfallAmount = Number(monthlyShortfall);
    const retirementYearCount = Number(retirementYears);
    const totalTarget = monthlyShortfallAmount * 12 * retirementYearCount;
    const isValid = monthlyShortfall.trim() !== ''
        && retirementYears.trim() !== ''
        && Number.isSafeInteger(monthlyShortfallAmount)
        && monthlyShortfallAmount >= 0
        && Number.isInteger(retirementYearCount)
        && retirementYearCount >= 1
        && retirementYearCount <= MAX_YEARS
        && Number.isSafeInteger(totalTarget);

    return (
        <section
            aria-labelledby="retirement-goal-amount-heading"
            className="my-8 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30 sm:p-6"
        >
            <h3
                id="retirement-goal-amount-heading"
                className="text-xl font-bold text-gray-900 dark:text-white"
            >
                必要な老後資金を計算する
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                月々の不足額と老後期間から、必要な老後資金の総額を試算します。
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor="goal-monthly-shortfall"
                        className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >
                        老後の月々の不足額（円）
                    </label>
                    <input
                        id="goal-monthly-shortfall"
                        type="number"
                        min="0"
                        step="1"
                        inputMode="numeric"
                        value={monthlyShortfall}
                        onChange={(event) => setMonthlyShortfall(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus-visible:outline-emerald-400"
                    />
                </div>
                <div>
                    <label
                        htmlFor="goal-retirement-years"
                        className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >
                        65歳以降の期間（1〜{MAX_YEARS}年）
                    </label>
                    <input
                        id="goal-retirement-years"
                        type="number"
                        min="1"
                        max={MAX_YEARS}
                        step="1"
                        inputMode="numeric"
                        value={retirementYears}
                        onChange={(event) => setRetirementYears(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus-visible:outline-emerald-400"
                    />
                </div>
            </div>

            {isValid ? (
                <p
                    role="status"
                    aria-live="polite"
                    className="mt-5 rounded-lg bg-white p-4 font-semibold text-gray-900 dark:bg-gray-800 dark:text-white"
                >
                    必要な老後資金の目安：{formatYen(totalTarget)}円（約{formatManYen(totalTarget)}万円）
                </p>
            ) : (
                <p role="alert" className="mt-5 rounded-lg bg-white p-4 font-semibold text-gray-900 dark:bg-gray-800 dark:text-white">
                    月々の不足額は0円以上の整数、老後期間は1〜{MAX_YEARS}年の整数で入力してください。計算できる範囲を超えています。
                </p>
            )}

            <p className="mt-3 text-xs leading-5 text-gray-600 dark:text-gray-400">
                毎月の不足額が変わらないと仮定した単純計算です。将来の物価・年金・家計の変化や臨時支出は含みません。
            </p>
        </section>
    );
}
