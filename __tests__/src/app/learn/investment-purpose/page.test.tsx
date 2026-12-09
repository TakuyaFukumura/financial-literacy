import {render, screen} from '@testing-library/react';
import InvestmentPurposePage from '../../../../../src/app/learn/investment-purpose/page';

describe('InvestmentPurposePage', () => {
    it('投資目的を整理する観点を案内し、ロードマップ上の次の地点へつなぐ', () => {
        render(<InvestmentPurposePage/>);

        expect(screen.getByRole('heading', {name: '投資目的の考え方'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: 'お金を使いたい理由を言葉にする'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '使う時期から、投資が目的に合うか考える'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '値下がりした場合の影響を想像する'})).toBeInTheDocument();
        expect(screen.getByText(/投資をしなければならないという意味ではありません/)).toBeInTheDocument();
        expect(screen.getByText(/必要額や具体的な準備計画は、次の「投資目標の考え方」で整理します/)).toBeInTheDocument();
        expect(screen.queryByText(/必要な金額は、現在の見積もり/)).not.toBeInTheDocument();

        expect(screen.getByRole('link', {name: /資産形成ロードマップへ戻る/})).toHaveAttribute(
            'href',
            '/asset-building-roadmap#step-1'
        );
        expect(screen.getByRole('link', {name: /次の地点：投資目標を設定する/})).toHaveAttribute(
            'href',
            '/asset-building-roadmap#step-2'
        );
        expect(screen.getByRole('link', {name: /J-FLEC/})).toHaveAttribute(
            'href',
            'https://www.j-flec.go.jp/public/learn/columns/%e8%b3%87%e7%94%a3%e3%82%92%e3%81%b5%e3%82%84%e3%81%99%e3%81%9f%e3%82%81%e3%81%ab%e7%9f%a5%e3%81%a3%e3%81%a6%e3%81%8a%e3%81%8d%e3%81%9f%e3%81%84%e3%83%aa%e3%82%b9%e3%82%af%e3%81%a8%e6%8a%95%e8%b3%87/'
        );
        expect(screen.queryByRole('link', {name: 'その他一覧へ戻る'})).not.toBeInTheDocument();
    });
});
