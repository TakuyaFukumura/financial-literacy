import {render, screen} from '@testing-library/react';
import HouseholdImprovementPage from '../../../../../src/app/learn/household-improvement/page';

describe('HouseholdImprovementPage', () => {
    it('家計の収支改善の方法を案内し、次のロードマップ地点へ移動できる', () => {
        render(<HouseholdImprovementPage/>);

        expect(screen.getByRole('heading', {name: '家計の収支を改善する方法'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '項目別に予算を決める', level: 2})).toBeInTheDocument();
        expect(screen.getByText(/項目別に目標額を決めて理想の収支を作成します/)).toBeInTheDocument();
        expect(screen.getByText(/資産形成に回す金額もあらかじめ決めて記載しておくと、管理しやすくなります/)).toBeInTheDocument();
        expect(screen.queryByText(/日々の支出との区分が明確になり/)).not.toBeInTheDocument();
        expect(screen.queryByText(/決まった割合をそのまま当てはめる必要はありません/)).not.toBeInTheDocument();
        expect(screen.getByText(/生活費や急な出費への備えを踏まえて/)).toBeInTheDocument();
        expect(document.getElementById('fixed-costs')).toBeInTheDocument();
        const sectionHeadings = ['category-budget', 'budget-review', 'fixed-costs', 'variable-costs', 'budget-adjustment'].map(
            (id) => document.getElementById(id)?.querySelector('h2')?.textContent
        );
        expect(sectionHeadings).toEqual([
            '項目別に予算を決める',
            '理想と現実を比べる',
            '固定費などの契約と利用状況を見直す',
            '変動費を見直す',
            '予算を見直す',
        ]);
        const fixedCostSubheadings = Array.from(document.querySelectorAll('#fixed-costs h3'))
            .map((heading) => heading.textContent);
        expect(fixedCostSubheadings).toEqual(['住居費', '通信費', '保険料', 'サブスクリプション']);
        expect(screen.getByText(/国民健康保険などの公的医療保険に加え、生活保護や雇用保険の基本手当/)).toBeInTheDocument();
        expect(screen.getByText(/そうした制度で受けられる保障を把握したうえで、民間保険でどのリスクに備える必要があるか/)).toBeInTheDocument();
        expect(screen.getByText(/変動費の節約は、支出のたびに判断する必要があり/)).toBeInTheDocument();
        expect(screen.getByText(/固定費から検討する方法があります/)).toBeInTheDocument();
        expect(screen.getByText(/予算の残りを定期的に確認したり、買い物前に上限を決めたり/)).toBeInTheDocument();
        expect(screen.getByText(/3万円÷30日÷3食で1食あたり約333円/)).toBeInTheDocument();
        expect(screen.getByText(/残り3,000円を価格変動や予定外の出費に備えるバッファー/)).toBeInTheDocument();
        expect(screen.getByText(/金額はあくまで計算例です/)).toBeInTheDocument();
        expect(screen.getByText(/項目ごとの予算や、貯蓄・投資の目標額を見直しましょう/)).toBeInTheDocument();
        expect(screen.getByText(/毎月または定期的に支払っている契約やサービス/)).toBeInTheDocument();
        expect(screen.queryByText(/家計の現状を把握したら/)).not.toBeInTheDocument();
        expect(screen.queryByText(/住居費、通信費、保険料/)).not.toBeInTheDocument();
        expect(document.getElementById('debts')).not.toBeInTheDocument();
        expect(screen.getByText('資産形成ロードマップ 4 / 10')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：資産形成を圧迫する負債を見直す/})).toHaveAttribute(
            'href',
            '/asset-building-roadmap#step-5'
        );
    });
});
