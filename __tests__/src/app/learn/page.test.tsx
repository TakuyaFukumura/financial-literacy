import {render, screen, within} from '@testing-library/react';
import LearningTopicsPage from '../../../../src/app/learn/page';

describe('LearningTopicsPage', () => {
    it('学習テーマを一覧表示し、それぞれの記事へ移動できる', () => {
        render(<LearningTopicsPage/>);

        expect(screen.getByRole('heading', {name: 'その他一覧'})).toBeInTheDocument();

        const topics = screen.getByRole('region', {name: 'テーマから学ぶ'});
        expect(within(topics).getByRole('link', {name: /複利/})).toHaveAttribute(
            'href',
            '/learn/compound-interest'
        );
        expect(within(topics).queryByRole('link', {name: /投資を考える前の家計整理/})).not.toBeInTheDocument();

        const topicHrefs = within(topics).getAllByRole('link').map((link) => link.getAttribute('href'));
        expect(topicHrefs).not.toContain('/learn/investment-purpose');
        expect(topicHrefs).not.toContain('/learn/investment-goal');
        expect(topicHrefs).not.toContain('/learn/emergency-fund');
        expect(topicHrefs).not.toContain('/learn/long-term-installment-diversified');
        expect(topicHrefs).not.toContain('/learn/index-investing');
        expect(topicHrefs).not.toContain('/learn/dollar-cost-averaging');
        expect(topicHrefs).not.toContain('/learn/nisa');
        expect(topicHrefs).toHaveLength(12);
    });
});
