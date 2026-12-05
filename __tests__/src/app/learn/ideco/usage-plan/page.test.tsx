import {render, screen} from '@testing-library/react';
import IdecoUsagePlanPage from '../../../../../../src/app/learn/ideco/usage-plan/page';

describe('IdecoUsagePlanPage', () => {
    it('前提と利回り別の試算結果を表示する', () => {
        render(<IdecoUsagePlanPage/>);

        expect(screen.getByRole('heading', {name: 'iDeCoの活用モデル'})).toBeInTheDocument();
        expect(screen.getByRole('figure', {name: 'iDeCo活用モデルの運用利回り別試算'})).toBeInTheDocument();
        expect(screen.getByText('月5,000円')).toBeInTheDocument();
        expect(screen.getByText('月62,000円')).toBeInTheDocument();
        expect(screen.getByText('合計拠出額：1,548万円 ／ 退職所得控除額：1,500万円')).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '0% 1,548万円 24万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '3% 2,152.4万円 326.2万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '5% 2,720.8万円 610.4万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '7% 3,477.7万円 988.8万円'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /iDeCoの記事に戻る/})).toHaveAttribute('href', '/learn/ideco');
    });
});
