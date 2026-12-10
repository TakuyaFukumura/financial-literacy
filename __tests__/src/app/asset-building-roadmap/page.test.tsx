import {fireEvent, render, screen, within} from '@testing-library/react';
import AssetBuildingRoadmapPage from '../../../../src/app/asset-building-roadmap/page';

describe('AssetBuildingRoadmapPage', () => {
    it('10の学習地点を順番に表示し、投資の基礎を分けて案内する', () => {
        const {container} = render(<AssetBuildingRoadmapPage/>);

        expect(screen.getByRole('heading', {name: '資産形成ロードマップ'})).toBeInTheDocument();
        expect(screen.getByText(/特定の商品を買うことを勧めるものではありません/)).toBeInTheDocument();
        expect(screen.getByRole('main')).toHaveClass('from-gray-50');
        expect(container.querySelectorAll('svg path.text-gray-100')).toHaveLength(2);

        const roadmap = screen.getByRole('list', {name: '10の学習地点'});
        const stopTitles = [
            '投資目的を確認する',
            '投資目標を設定する',
            '家計の現状を把握する',
            '家計の収支を改善する',
            '資産形成を圧迫する負債を見直す',
            '生活防衛資金の考え方を知る',
            '長期で運用する',
            '積立で購入時期を分ける',
            '投資先を分散する',
            'NISAの仕組みを知る',
        ];

        expect(within(roadmap).getAllByRole('heading', {level: 4}).map((heading) => heading.textContent?.trim()))
            .toEqual(stopTitles);

        const areaTitles = [
            '目的と目標を整理する',
            '家計の土台を整える',
            '投資の基礎を知る',
            '制度を知る',
        ];
        expect(within(roadmap).getAllByRole('heading', {level: 3}).map((heading) => heading.textContent?.trim()))
            .toEqual(areaTitles);

        const links = [
            ['投資目的の考え方を読む', '/learn/investment-purpose'],
            ['投資目標の考え方を読む', '/learn/investment-goal'],
            ['現状把握の方法を読む', '/learn/pre-investment-household'],
            ['収支改善の方法を読む', '/learn/household-improvement'],
            ['負債の見直し方を読む', '/learn/high-interest-debt'],
            ['生活防衛資金について学ぶ', '/learn/emergency-fund'],
            ['長期投資について読む', '/learn/long-term-investing'],
            ['積立投資について読む', '/learn/installment-investing'],
            ['分散投資について読む', '/learn/diversification'],
            ['NISAの基本を読む', '/learn/nisa'],
        ] as const;
        for (const [name, href] of links) {
            expect(within(roadmap).getByRole('link', {name})).toHaveAttribute('href', href);
        }
        expect(within(roadmap).queryByRole('link', {name: /ドル・コスト平均法/})).not.toBeInTheDocument();
        expect(within(roadmap).queryByRole('link', {name: /インデックス投資/})).not.toBeInTheDocument();

        const purposeCheckbox = within(roadmap).getByRole('checkbox', {
            name: '投資を考えるきっかけや目的を整理した',
        });
        const goalCheckbox = within(roadmap).getByRole('checkbox', {
            name: '目標額や、いつ使うお金かを考えた',
        });
        expect(within(roadmap).getAllByRole('checkbox')).toHaveLength(5);
        expect(purposeCheckbox).not.toBeChecked();
        fireEvent.click(purposeCheckbox);
        expect(purposeCheckbox).toBeChecked();
        expect(goalCheckbox).not.toBeChecked();
        fireEvent.click(purposeCheckbox);
        expect(purposeCheckbox).not.toBeChecked();
        expect(within(roadmap).getAllByRole('listitem')).toHaveLength(15);

        expect(screen.getByRole('heading', {name: '主ルートの後：証券口座の開設を検討する'})).toBeInTheDocument();
    });
});
