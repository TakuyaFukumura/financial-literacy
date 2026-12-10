import {render, screen} from '@testing-library/react';
import IdecoUsagePlanPage from '../../../../../../src/app/learn/ideco/usage-plan/page';

describe('IdecoUsagePlanPage', () => {
    it('試算の前提、利回り別の結果、受取モデルを表示する', () => {
        render(<IdecoUsagePlanPage/>);

        expect(screen.getByRole('heading', {name: 'iDeCoの活用モデル'})).toBeInTheDocument();
        expect(screen.getByText('月5,000円')).toBeInTheDocument();
        expect(screen.getByText('月62,000円')).toBeInTheDocument();
        expect(screen.getByText(/合計拠出額：1,548万円 ／ 退職所得控除額：1,500万円/)).toBeInTheDocument();

        const returnRateTable = screen.getByRole('table', {name: '想定利回り別の60歳時点の試算'});
        for (const result of [
            '0% 1,548万円 24万円',
            '3% 2,152万円 326万円',
            '5% 2,720万円 610万円',
            '7% 3,477万円 988万円',
        ]) {
            expect(screen.getByRole('row', {name: result})).toBeInTheDocument();
        }

        const deductionHeading = screen.getByRole('heading', {name: '5年ごとの控除額と見込資産額'});
        expect(returnRateTable.compareDocumentPosition(deductionHeading) & Node.DOCUMENT_POSITION_FOLLOWING)
            .toBeTruthy();
        expect(screen.getByRole('img', {name: /5年（35歳）:控除額200万円/})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '35歳（5年） 200万円 33万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '60歳（30年） 1,500万円 2,416万円'})).toBeInTheDocument();

        expect(screen.getByRole('heading', {name: '一時金と年金を組み合わせた場合のモデル'}))
            .toBeInTheDocument();
        expect(screen.getByRole('figure', {name: '30歳からの積立・年金受取時の資産額推移'}))
            .toBeInTheDocument();
        expect(screen.getByRole('img', {
            name: /60歳（受取前）2,416\.5万円、60歳（受取後）916\.5万円/,
        })).toBeInTheDocument();
        expect(screen.getByText(/年金受取額は年67\.4万円です/)).toBeInTheDocument();
        expect(screen.getByRole('region', {name: '投資元本と総受取額'})).toHaveTextContent(
            '投資元本合計（掛金の累計）：1,548万円総受取額（一時金＋20年間の年金、税・手数料控除前）：2,848.8万円'
        );
        expect(screen.getByRole('link', {name: /iDeCoの記事に戻る/})).toHaveAttribute('href', '/learn/ideco');
    });
});
