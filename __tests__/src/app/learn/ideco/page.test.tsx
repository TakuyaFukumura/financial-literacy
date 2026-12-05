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
        expect(screen.getByText('月2万円 × 12か月')).toBeInTheDocument();
        expect(screen.getByText('約3.6万円')).toBeInTheDocument();
        expect(screen.getByRole('figure', {name: 'iDeCoの積立期間と退職所得控除'})).toBeInTheDocument();
        expect(screen.getByText('40万円 × 10年')).toBeInTheDocument();
        expect(screen.getByText('800万円 + 70万円 × 10年')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'iDeCo公式サイト「よくあるご質問」'})).toHaveAttribute(
            'href',
            'https://www.ideco-koushiki.jp/faq/'
        );
    });
});
