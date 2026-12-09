'use client';

import {useState} from 'react';

const MONTH_PRESETS = [3, 6, 12] as const;
const MAX_MONTHS = 60;

export default function EmergencyFundCalculator() {
    const [monthlyExpenses, setMonthlyExpenses] = useState('20');
    const [months, setMonths] = useState('3');

    const monthlyAmount = Number(monthlyExpenses);
    const monthlyAmountInTenths = Math.round(monthlyAmount * 10);
    const monthCount = Number(months);
    const targetAmountInTenths = monthlyAmountInTenths * monthCount;
    const isValid = Number.isFinite(monthlyAmount)
        && Number.isSafeInteger(monthlyAmountInTenths)
        && monthlyAmountInTenths / 10 === monthlyAmount
        && monthlyAmount > 0
        && Number.isInteger(monthCount)
        && monthCount >= 1
        && monthCount <= MAX_MONTHS
        && Number.isSafeInteger(targetAmountInTenths);

    return (
        <section
            aria-labelledby="emergency-fund-calculator-heading"
            className="my-8 rounded-xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30 sm:p-6"
        >
            <h2
                id="emergency-fund-calculator-heading"
                className="text-xl font-bold text-gray-900 dark:text-white"
            >
                生活防衛資金を計算してみる
            </h2>
            <p className="mt-2 text-sm leading-6 text-gray-700 dark:text-gray-300">
                月々の必須支出と備えたい月数から、給付などを差し引く前の目安を計算できます。
            </p>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor="monthly-expenses"
                        className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >
                        月々の生活費（万円）
                    </label>
                    <input
                        id="monthly-expenses"
                        type="number"
                        min="0.1"
                        step="0.1"
                        inputMode="numeric"
                        value={monthlyExpenses}
                        onChange={(event) => setMonthlyExpenses(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus-visible:outline-emerald-400"
                    />
                </div>
                <div>
                    <label
                        htmlFor="emergency-fund-months"
                        className="block text-sm font-semibold text-gray-900 dark:text-white"
                    >
                        備えたい月数（1〜{MAX_MONTHS}か月）
                    </label>
                    <input
                        id="emergency-fund-months"
                        type="number"
                        min="1"
                        max={MAX_MONTHS}
                        step="1"
                        inputMode="numeric"
                        value={months}
                        onChange={(event) => setMonths(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:focus-visible:outline-emerald-400"
                    />
                    <div aria-label="月数を選択" className="mt-2 flex gap-2">
                        {MONTH_PRESETS.map((preset) => (
                            <button
                                key={preset}
                                type="button"
                                aria-pressed={monthCount === preset}
                                onClick={() => setMonths(String(preset))}
                                className="rounded-full border border-emerald-700 px-3 py-1 text-sm font-medium text-emerald-800 hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 aria-pressed:bg-emerald-700 aria-pressed:text-white dark:border-emerald-400 dark:text-emerald-200 dark:hover:bg-emerald-950 dark:focus-visible:outline-emerald-400 dark:aria-pressed:bg-emerald-500 dark:aria-pressed:text-gray-950"
                            >
                                {preset}か月
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <p
                role="status"
                aria-live="polite"
                className="mt-5 rounded-lg bg-white p-4 font-semibold text-gray-900 dark:bg-gray-800 dark:text-white"
            >
                {isValid
                    ? <>目標額の目安：{new Intl.NumberFormat('ja-JP', {maximumFractionDigits: 1}).format(targetAmountInTenths / 10)}万円</>
                    : '生活費は0.1万円以上（0.1万円単位）、月数は1〜60か月の整数で入力してください。'}
            </p>
        </section>
    );
}
