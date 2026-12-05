import {fireEvent, render, screen} from '@testing-library/react';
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
        const deductionChartHeading = screen.getByRole('heading', {name: '5年ごとの控除額と見込資産額'});
        expect(deductionChartHeading).toBeInTheDocument();
        const returnRateTable = screen.getByRole('table', {name: '想定利回り別の60歳時点の試算'});
        expect(
            returnRateTable.compareDocumentPosition(deductionChartHeading) & Node.DOCUMENT_POSITION_FOLLOWING
        ).toBeTruthy();
        const deductionChart = screen.getByRole('img', {
            name: '5年（35歳）:控除額200万円、年率4%運用の見込資産額33.1万円。10年（40歳）:控除額400万円、年率4%運用の見込資産額73.3万円。15年（45歳）:控除額600万円、年率4%運用の見込資産額499.5万円。20年（50歳）:控除額800万円、年率4%運用の見込資産額1,018.1万円。25年（55歳）:控除額1,150万円、年率4%運用の見込資産額1,649万円。30年（60歳）:控除額1,500万円、年率4%運用の見込資産額2,416.5万円',
        });
        expect(deductionChart).toBeInTheDocument();
        const bars = deductionChart.querySelectorAll('g[tabindex="0"] > rect');
        expect(bars).toHaveLength(12);
        expect([...bars].filter((bar) => bar.classList.contains('fill-blue-600'))).toHaveLength(6);
        expect([...bars].filter((bar) => bar.classList.contains('fill-orange-500'))).toHaveLength(6);
        expect(bars[0].parentElement).toHaveAttribute('tabindex', '0');
        expect(bars[0].parentElement).toHaveAttribute('aria-label', '5年: 退職所得控除額 200万円');
        expect(bars[0].parentElement?.querySelector('g')).toHaveClass(
            'opacity-0',
            'group-hover:opacity-100',
            'group-focus:opacity-100'
        );
        expect(bars[0].parentElement?.querySelector('g text')).toHaveTextContent(/^200$/);
        expect(bars[1].parentElement?.querySelector('g text')).toHaveTextContent(/^33$/);
        expect(bars[11].parentElement?.querySelector('g text')).toHaveTextContent(/^2,416$/);
        const barPositions = [...bars].map((bar) => ({
            x: Number(bar.getAttribute('x')),
            width: Number(bar.getAttribute('width')),
        }));
        expect(barPositions[1].x - (barPositions[0].x + barPositions[0].width)).toBeCloseTo(6);
        expect(barPositions[2].x - (barPositions[1].x + barPositions[1].width)).toBeCloseTo(12.7, 0);
        expect(screen.getByRole('row', {name: '35歳（5年） 200万円 33万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '60歳（30年） 1,500万円 2,416万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '0% 1,548万円 24万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '3% 2,152万円 326万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '5% 2,720万円 610万円'})).toBeInTheDocument();
        expect(screen.getByRole('row', {name: '7% 3,477万円 988万円'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '一時金と年金を組み合わせた場合のモデル'})).toBeInTheDocument();
        expect(screen.getByRole('figure', {name: '30歳からの積立・年金受取時の資産額推移'})).toBeInTheDocument();
        expect(screen.getByText(/年金受取額は年67\.4万円です/)).toBeInTheDocument();
        const drawdownFigure = screen.getByRole('figure', {name: '30歳からの積立・年金受取時の資産額推移'});
        expect(drawdownFigure.querySelector('table')).not.toBeInTheDocument();
        const drawdownChart = screen.getByRole('img', {
            name: '30歳からの積立・年金受取時の資産残高推移。30歳0万円、35歳33.1万円、40歳73.3万円、45歳499.5万円、50歳1,018.1万円、55歳1,649万円、60歳（受取前）2,416.5万円、60歳（受取後）916.5万円、65歳749.8万円、70歳547万円、75歳300.2万円、80歳0万円',
        });
        expect(drawdownChart.querySelector('polyline')?.getAttribute('points')?.split(' ')).toHaveLength(382);
        const prePayoutPoint = drawdownChart.querySelector('polyline')?.getAttribute('points')?.split(' ')[360]
            .split(',')
            .map(Number);
        Object.defineProperty(drawdownChart, 'getBoundingClientRect', {
            value: () => ({
                left: 0,
                top: 0,
                right: 720,
                bottom: 345,
                width: 720,
                height: 345,
                x: 0,
                y: 0,
                toJSON: () => ({}),
            }),
        });
        fireEvent.mouseMove(drawdownChart, {
            clientX: prePayoutPoint?.[0],
            clientY: prePayoutPoint?.[1],
        });
        expect(drawdownChart.querySelector('g[aria-hidden="true"] text')).toHaveTextContent(/^2,416$/);
        fireEvent.mouseLeave(drawdownChart);
        expect(drawdownChart.querySelector('g[aria-hidden="true"]')).not.toBeInTheDocument();
        expect(screen.getByRole('group', {name: '投資元本と総受取額'})).toHaveTextContent(
            '投資元本合計（掛金の累計）：1,548万円総受取額（一時金＋20年間の年金、税・手数料控除前）：2,848.8万円'
        );
        expect(screen.getByRole('link', {name: /iDeCoの記事に戻る/})).toHaveAttribute('href', '/learn/ideco');
    });
});
