import {render, screen, within} from '@testing-library/react';
import LearningTopicsPage from '../../../../src/app/learn/page';

describe('LearningTopicsPage', () => {
    it('学習テーマを一覧表示し、それぞれの記事へ移動できる', () => {
        render(<LearningTopicsPage/>);

        expect(screen.getByRole('heading', {name: '学習テーマ一覧'})).toBeInTheDocument();

        const topics = screen.getByRole('region', {name: 'テーマから学ぶ'});
        expect(within(topics).getByRole('link', {name: /投資目的を考える/})).toHaveAttribute(
            'href',
            '/learn/investment-purpose'
        );
        expect(within(topics).getByRole('link', {name: /投資目標を設定する/})).toHaveAttribute(
            'href',
            '/learn/investment-goal'
        );
        expect(within(topics).getByRole('link', {name: /複利/})).toHaveAttribute(
            'href',
            '/learn/compound-interest'
        );
        expect(within(topics).queryByRole('link', {name: /投資を考える前の家計整理/})).not.toBeInTheDocument();
        expect(within(topics).getByRole('link', {name: /NISA/})).toHaveAttribute(
            'href',
            '/learn/nisa'
        );
        expect(within(topics).getAllByRole('link')).toHaveLength(19);
    });
});
