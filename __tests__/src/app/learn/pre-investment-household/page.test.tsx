import {render, screen} from '@testing-library/react';
import PreInvestmentHouseholdPage from '../../../../../src/app/learn/pre-investment-household/page';

describe('PreInvestmentHouseholdPage', () => {
    it('家計の現状把握の方法を案内し、次のロードマップ地点へ移動できる', () => {
        render(<PreInvestmentHouseholdPage/>);

        expect(screen.getByRole('heading', {name: '家計の現状を把握する方法'})).toBeInTheDocument();
        expect(document.getElementById('household-status')).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '家計簿アプリで記録を効率化する', level: 2})).toBeInTheDocument();
        expect(document.getElementById('expense-tracking-tools')).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '毎月の平均支出を把握する', level: 2})).toBeInTheDocument();
        expect(document.getElementById('monthly-average')).toBeInTheDocument();
        const sectionHeadings = screen.getAllByRole('heading', {level: 2}).map((heading) => heading.textContent);
        expect(sectionHeadings.indexOf('毎月の平均支出を把握する')).toBeLessThan(
            sectionHeadings.indexOf('備考：支払い方法で支出の感じ方は変わる')
        );
        expect(screen.getByRole('heading', {name: '備考：支払い方法で支出の感じ方は変わる', level: 2})).toBeInTheDocument();
        expect(screen.getByText(/残ったお金をすべて投資に回す必要はありません/)).toBeInTheDocument();
        expect(screen.getByText(/最低3か月分を目安に記録し、月平均を把握/)).toBeInTheDocument();
        expect(screen.getByText(/3か月分の記録はあくまで目安で、家計を把握するための必須条件ではありません/)).toBeInTheDocument();
        expect(screen.getByText(/家計簿アプリの明細取り込みや自動分類/)).toBeInTheDocument();
        expect(screen.getByText(/デビットカードの利用は必須ではありません/)).toBeInTheDocument();
        expect(screen.getByText(/利用規約、アクセス権限、データの保存・削除方法を確認/)).toBeInTheDocument();
        expect(screen.getByText(/現金より高い支払意思額/)).toBeInTheDocument();
        expect(screen.getByText(/デビットカードをオススメします/)).toBeInTheDocument();
        expect(screen.getByText(/家計簿アプリで残高の減少をすぐ確認できます/)).toBeInTheDocument();
        expect(screen.getByText(/支払いの痛みを認識しやすい/)).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /Prelec & Simester/})).toHaveAttribute(
            'href',
            'https://link.springer.com/article/10.1023/A:1008196717017'
        );
        expect(screen.queryByText(/投資を始める前にすべての負債を完済すべきとは限りません/)).not.toBeInTheDocument();
        expect(screen.getByText('資産形成ロードマップ 3 / 10')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：家計の収支を改善する/})).toHaveAttribute(
            'href',
            '/asset-building-roadmap#step-4'
        );
    });
});
