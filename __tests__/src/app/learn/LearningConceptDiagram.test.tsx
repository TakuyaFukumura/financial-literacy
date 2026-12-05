import {render, screen, within} from '@testing-library/react';
import LearningConceptDiagram from '../../../../src/app/learn/LearningConceptDiagram';

describe('LearningConceptDiagram', () => {
    it('フロー図では順番と矢印を示す', () => {
        render(
            <LearningConceptDiagram
                title="価格が動く流れ"
                description="変化の例"
                layout="flow"
                items={[
                    {label: '期待', detail: '買いが増える'},
                    {label: '価格', detail: '上昇する'},
                ]}
            />
        );

        const figure = screen.getByRole('figure', {name: '価格が動く流れ'});
        const steps = within(figure).getAllByRole('listitem');
        expect(steps.map((step) => step.textContent)).toEqual([
            expect.stringContaining('期待'),
            expect.stringContaining('価格'),
        ]);
        expect(within(figure).getByText('↓')).toHaveAttribute('aria-hidden', 'true');
    });

    it('比較図は各項目を順序のないリストで示す', () => {
        render(
            <LearningConceptDiagram
                title="異なる指標"
                description="見比べる例"
                layout="comparison"
                items={[
                    {label: '配当額', detail: '受取金額'},
                    {label: '利回り', detail: '株価との比率'},
                ]}
            />
        );

        const figure = screen.getByRole('figure', {name: '異なる指標'});
        expect(within(figure).getByRole('list')).toBeInTheDocument();
        expect(within(figure).getByText('株価との比率')).toBeInTheDocument();
        expect(within(figure).queryByText('↓')).not.toBeInTheDocument();
    });
});
