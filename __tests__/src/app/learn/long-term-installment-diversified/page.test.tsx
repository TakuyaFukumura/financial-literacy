import {render, screen, within} from '@testing-library/react';
import LongTermInstallmentDiversifiedPage from '../../../../../src/app/learn/long-term-installment-diversified/page';

describe('LongTermInstallmentDiversifiedPage', () => {
    it('長期・積立・分散の個別記事を案内する', () => {
        render(<LongTermInstallmentDiversifiedPage/>);

        expect(screen.getByRole('heading', {name: '長期・積立・分散投資'})).toBeInTheDocument();
        const topics = screen.getByRole('navigation', {name: '長期・積立・分散の各記事'});
        expect(within(topics).getByRole('link', {name: /長期投資/})).toHaveAttribute(
            'href',
            '/learn/long-term-investing'
        );
        expect(within(topics).getByRole('link', {name: /積立投資/})).toHaveAttribute(
            'href',
            '/learn/installment-investing'
        );
        expect(within(topics).getByRole('link', {name: /分散投資/})).toHaveAttribute(
            'href',
            '/learn/diversification'
        );
    });
});
