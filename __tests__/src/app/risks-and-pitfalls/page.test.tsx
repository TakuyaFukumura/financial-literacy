import {render, screen, within} from '@testing-library/react';
import RisksAndPitfallsPage from '../../../../src/app/risks-and-pitfalls/page';

describe('RisksAndPitfallsPage', () => {
    it('投資トラブル・リスク・認知バイアスを分けて記事へ案内する', () => {
        render(<RisksAndPitfallsPage/>);

        expect(screen.getByRole('heading', {name: 'リスクと落とし穴'})).toBeInTheDocument();

        const sections = [
            ['投資トラブル・商品の注意点', [
                [/タコ足配当/, '/learn/distribution-from-principal'],
                [/^ポンジスキーム/, '/learn/ponzi-scheme'],
                [/投資を装うマルチ商法（MLM）/, '/learn/investment-mlm'],
                [/ねずみ講（無限連鎖講）/, '/learn/pyramid-scheme'],
                [/バイナリーオプション/, '/learn/binary-options'],
                [/私募ファンドの注意点/, '/learn/private-funds'],
                [/新築ワンルームマンション投資の注意点/, '/learn/new-build-one-room'],
                [/自動売買ツールの注意点/, '/learn/automated-trading-tools'],
                [/草コインの注意点/, '/learn/altcoin-risks'],
            ]],
            ['資産形成で知っておきたいリスク', [
                [/減配リスク/, '/learn/dividend-cut-risk'],
                [/価格変動リスク/, '/learn/price-volatility-risk'],
                [/レバレッジと追証/, '/learn/leverage-and-margin-call'],
                [/為替リスク/, '/learn/exchange-rate-risk'],
                [/インフレリスク/, '/learn/inflation-risk'],
                [/バブルと資産価格の急落/, '/learn/asset-price-bubble'],
            ]],
            ['投資判断に影響する認知バイアス', [
                [/確証バイアス/, '/learn/confirmation-bias'],
                [/アンカリング/, '/learn/anchoring-bias'],
                [/損失回避/, '/learn/loss-aversion'],
                [/サンクコスト効果/, '/learn/sunk-cost-effect'],
                [/現状維持バイアス/, '/learn/status-quo-bias'],
                [/同調・群集心理/, '/learn/herd-behavior'],
            ]],
        ] as const;

        for (const [sectionName, links] of sections) {
            const section = within(screen.getByRole('region', {name: sectionName}));
            for (const [name, href] of links) {
                expect(section.getByRole('link', {name})).toHaveAttribute('href', href);
            }
        }

        expect(screen.getByText(/為替やインフレは避けるべきものではなく/)).toBeInTheDocument();
    });
});
