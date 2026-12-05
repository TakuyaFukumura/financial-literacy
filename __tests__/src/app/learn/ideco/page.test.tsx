import {render, screen} from '@testing-library/react';
import IdecoPage from '../../../../../src/app/learn/ideco/page';

describe('IdecoPage', () => {
    it('iDeCoの仕組み、税制、引き出し制限を説明する', () => {
        render(<IdecoPage/>);

        expect(screen.getByRole('heading', {name: 'iDeCo'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '税制上の優遇がある'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '原則として途中で引き出せない'})).toBeInTheDocument();
        expect(screen.getByText(/掛金の上限は、職業や勤務先の企業年金制度/)).toBeInTheDocument();
        expect(screen.getByRole('figure', {name: 'iDeCoの所得控除で税負担はどう変わる？'})).toBeInTheDocument();
        expect(screen.getByText('給与所得控除124万円を差し引く')).toBeInTheDocument();
        expect(screen.getByText('月6万2,000円 × 12か月')).toBeInTheDocument();
        expect(screen.getByText('年74万4,000円')).toBeInTheDocument();
        expect(screen.getByText('約11.2万円')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'iDeCo公式サイト「2026年12月の制度改正」'})).toHaveAttribute(
            'href',
            'https://www.ideco-koushiki.jp/library/pdf/notice202612-01.pdf'
        );
        expect(screen.getByRole('figure', {name: 'iDeCoの積立期間と退職所得控除'})).toBeInTheDocument();
        expect(screen.getByText('40万円 × 10年')).toBeInTheDocument();
        expect(screen.getByText('800万円 + 70万円 × 10年')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '30歳から積み立てるiDeCo活用モデルを見る'})).toHaveAttribute(
            'href',
            '/learn/ideco/usage-plan'
        );
        expect(screen.getByRole('heading', {name: '年金形式で受け取る場合'})).toBeInTheDocument();
        expect(screen.getByRole('figure', {name: '年金形式では公的年金とiDeCo年金を合算'})).toBeInTheDocument();
        expect(screen.getByText('年180万円')).toBeInTheDocument();
        expect(screen.getByText('公的年金等の収入')).toBeInTheDocument();
        expect(screen.getByText('合計240万円')).toBeInTheDocument();
        expect(screen.getByText('240万円 − 110万円')).toBeInTheDocument();
        expect(screen.getByText('130万円')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '厚生労働省「令和6年度 厚生年金保険・国民年金事業の概況」'})).toHaveAttribute(
            'href',
            'https://www.mhlw.go.jp/content/001617995.pdf'
        );
        const articleOrder = [
            screen.getByRole('heading', {name: '税制上の優遇がある'}),
            screen.getByRole('figure', {name: 'iDeCoの所得控除で税負担はどう変わる？'}),
            screen.getByRole('heading', {name: '原則として途中で引き出せない'}),
            screen.getByRole('heading', {name: '一時金で受け取る場合'}),
            screen.getByRole('figure', {name: 'iDeCoの積立期間と退職所得控除'}),
            screen.getByRole('heading', {name: '年金形式で受け取る場合'}),
            screen.getByRole('figure', {name: '年金形式では公的年金とiDeCo年金を合算'}),
        ];
        articleOrder.slice(0, -1).forEach((element, index) => {
            expect(element.compareDocumentPosition(articleOrder[index + 1]) & Node.DOCUMENT_POSITION_FOLLOWING)
                .toBeTruthy();
        });
        expect(screen.getByRole('link', {name: 'iDeCo公式サイト「よくあるご質問」'})).toHaveAttribute(
            'href',
            'https://www.ideco-koushiki.jp/faq/'
        );
    });
});
