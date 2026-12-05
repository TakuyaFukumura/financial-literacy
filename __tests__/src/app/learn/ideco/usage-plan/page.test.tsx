import {render, screen} from '@testing-library/react';
import IdecoUsagePlanPage from '../../../../../../src/app/learn/ideco/usage-plan/page';

describe('IdecoUsagePlanPage', () => {
    it('前提と利回り別の試算結果を表示する', () => {
        render(<IdecoUsagePlanPage/>);

        expect(screen.getByRole('heading', {name: 'iDeCoの活用モデル'})).toBeInTheDocument();
        expect(screen.getByRole('figure', {name: 'iDeCo活用モデルの運用利回り別試算'})).toBeInTheDocument();
        expect(screen.getByText('月5,000円')).toBeInTheDocument();
        expect(screen.getByText('月62,000円')).toBeInTheDocument();
        expect(screen.getByText(/合計拠出額/)).toHaveTextContent(
            '合計拠出額：1,548万円 ／ 退職所得控除額：1,500万円'
        );
        expect(screen.getByRole('heading', {name: '5年ごとの控除額と見込資産額'})).toBeInTheDocument();
        const deductionChart = screen.getByRole('img', {
            name: '5年（35歳）:控除額200万円、年率4%運用の見込資産額33.1万円。10年（40歳）:控除額400万円、年率4%運用の見込資産額73.3万円。15年（45歳）:控除額600万円、年率4%運用の見込資産額499.5万円。20年（50歳）:控除額800万円、年率4%運用の見込資産額1,018.1万円。25年（55歳）:控除額1,150万円、年率4%運用の見込資産額1,649万円。30年（60歳）:控除額1,500万円、年率4%運用の見込資産額2,416.5万円',
        });
        expect(deductionChart).toBeInTheDocument();
        const bars = deductionChart.querySelectorAll('rect');
        expect(bars).toHaveLength(12);
        expect([...bars].filter((bar) => bar.classList.contains('fill-blue-600'))).toHaveLength(6);
        expect([...bars].filter((bar) => bar.classList.contains('fill-orange-500'))).toHaveLength(6);
        expect(screen.getByRole('row', {name: '35歳（5年） 200万円 33.1万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '0% 1,548万円 24万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '3% 2,152.4万円 326.2万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '5% 2,720.8万円 610.4万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '7% 3,477.7万円 988.8万円'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /iDeCoの記事に戻る/})).toHaveAttribute('href', '/learn/ideco');
    });
});
