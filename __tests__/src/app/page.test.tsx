import {fireEvent, render, screen, within} from '@testing-library/react';
import Home from '../../../src/app/page';

describe('Home', () => {
    it('トップページに資産形成ロードマップを表示する', () => {
        render(<Home/>);

        expect(screen.getByRole('heading', {name: '資産形成ロードマップ'})).toBeInTheDocument();

        const roadmap = screen.getByRole('list', {name: '10の学習地点'});
        expect(within(roadmap).getByRole('heading', {name: '投資目的を確認する'})).toBeInTheDocument();
        expect(within(roadmap).getByRole('heading', {name: '積立で購入時期を分ける'})).toBeInTheDocument();
        expect(within(roadmap).getByRole('heading', {name: 'NISAの仕組みを知る'})).toBeInTheDocument();

        const purposeCheckbox = within(roadmap).getByRole('checkbox', {
            name: '投資を考えるきっかけや目的を整理した',
        });
        expect(purposeCheckbox).not.toBeChecked();
        fireEvent.click(purposeCheckbox);
        expect(purposeCheckbox).toBeChecked();

        expect(screen.queryByRole('region', {name: 'テーマから学ぶ'})).not.toBeInTheDocument();
    });
});
