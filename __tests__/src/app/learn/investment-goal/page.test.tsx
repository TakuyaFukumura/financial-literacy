import {render, screen} from '@testing-library/react';
import InvestmentGoalPage from '../../../../../src/app/learn/investment-goal/page';

describe('InvestmentGoalPage', () => {
    it('目標額の考え方と例を示し、ロードマップの次の地点へつなぐ', () => {
        const {container} = render(<InvestmentGoalPage/>);

        expect(screen.getByRole('heading', {name: '投資目標の考え方'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '必要額と準備の期限を具体化する'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '具体例：老後資金の目標を考える'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '必要な老後資金を計算する', level: 3})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '月々の投資額をシミュレーションする', level: 3})).toBeInTheDocument();
        const statisticsParagraph = screen.getByText(/総務省統計局の2025年家計調査では/);
        const calculationParagraph = screen.getByText(/この差額が25年間続くと仮定すると/);
        expect(statisticsParagraph.tagName).toBe('P');
        expect(calculationParagraph.tagName).toBe('P');
        expect(statisticsParagraph).not.toBe(calculationParagraph);
        expect(screen.getAllByText(/約1,273万円/)).toHaveLength(2);
        expect(screen.getByText(/月あたり約4万8,000円になります/)).toBeInTheDocument();
        expect(screen.getByText(/誰にでも当てはまる基準や投資の推奨ではなく/)).toBeInTheDocument();
        expect(screen.getByText(/投資の成果を保証するものではありません/)).toBeInTheDocument();
        expect(screen.getByText(/可処分所得には公的年金などが含まれるため/)).toBeInTheDocument();
        expect(screen.getByText(/個人ごとの年金見込み額や退職金・企業年金/)).toBeInTheDocument();
        expect(screen.getByText(/差し引いた目標額を入力してください/)).toBeInTheDocument();

        const pageText = container.textContent ?? '';
        expect(pageText.indexOf('目標額と投資成果の目標を混同しない')).toBeLessThan(
            pageText.indexOf('必要な老後資金を計算する')
        );
        expect(pageText.indexOf('目標は仮置きして、変化に合わせて見直す')).toBeLessThan(
            pageText.indexOf('必要な老後資金を計算する')
        );

        expect(screen.getByRole('link', {name: /資産形成ロードマップへ戻る/})).toHaveAttribute(
            'href',
            '/asset-building-roadmap#step-2'
        );
        expect(screen.getByRole('link', {name: /次の地点：家計の現状を把握する/})).toHaveAttribute(
            'href',
            '/asset-building-roadmap#step-3'
        );
        expect(screen.getByRole('link', {name: /J-FLEC/})).toHaveAttribute(
            'href',
            'https://www.j-flec.go.jp/public/learn/columns/%e7%94%9f%e6%b4%bb%e8%a8%ad%e8%a8%88%e3%81%af%e5%bc%95%e3%81%8d%e7%ae%97%e3%81%a7%e7%94%9f%e6%b4%bb%e8%a8%ad%e8%a8%88%e3%82%92%e8%80%83%e3%81%88%e3%82%88%e3%81%86%ef%bc%81/'
        );
        expect(screen.getByRole('link', {name: /総務省統計局/})).toHaveAttribute(
            'href',
            'https://www.stat.go.jp/data/kakei/2025np/index.htm'
        );
        expect(screen.queryByRole('link', {name: 'その他一覧へ戻る'})).not.toBeInTheDocument();
    });
});
