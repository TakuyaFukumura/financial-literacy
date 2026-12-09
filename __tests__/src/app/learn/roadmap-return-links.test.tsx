import {render, screen} from '@testing-library/react';
import type {ComponentType} from 'react';
import DiversificationPage from '../../../../src/app/learn/diversification/page';
import DollarCostAveragingPage from '../../../../src/app/learn/dollar-cost-averaging/page';
import EmergencyFundPage from '../../../../src/app/learn/emergency-fund/page';
import HighInterestDebtPage from '../../../../src/app/learn/high-interest-debt/page';
import HouseholdImprovementPage from '../../../../src/app/learn/household-improvement/page';
import IndexInvestingPage from '../../../../src/app/learn/index-investing/page';
import InstallmentInvestingPage from '../../../../src/app/learn/installment-investing/page';
import InvestmentGoalPage from '../../../../src/app/learn/investment-goal/page';
import InvestmentPurposePage from '../../../../src/app/learn/investment-purpose/page';
import LongTermInstallmentDiversifiedPage from '../../../../src/app/learn/long-term-installment-diversified/page';
import LongTermInvestingPage from '../../../../src/app/learn/long-term-investing/page';
import NisaPage from '../../../../src/app/learn/nisa/page';
import PreInvestmentHouseholdPage from '../../../../src/app/learn/pre-investment-household/page';

const roadmapReturnLinks: readonly [string, ComponentType, string][] = [
    ['投資目的', InvestmentPurposePage, '/asset-building-roadmap#step-1'],
    ['投資目標', InvestmentGoalPage, '/asset-building-roadmap#step-2'],
    ['家計の現状', PreInvestmentHouseholdPage, '/asset-building-roadmap#step-3'],
    ['家計の収支', HouseholdImprovementPage, '/asset-building-roadmap#step-4'],
    ['負債', HighInterestDebtPage, '/asset-building-roadmap#step-5'],
    ['生活防衛資金', EmergencyFundPage, '/asset-building-roadmap#step-6'],
    ['長期投資', LongTermInvestingPage, '/asset-building-roadmap#step-7'],
    ['積立投資', InstallmentInvestingPage, '/asset-building-roadmap#step-8'],
    ['ドル・コスト平均法', DollarCostAveragingPage, '/asset-building-roadmap#step-8'],
    ['分散投資', DiversificationPage, '/asset-building-roadmap#step-9'],
    ['インデックス投資', IndexInvestingPage, '/asset-building-roadmap#step-9'],
    ['長期・積立・分散の案内', LongTermInstallmentDiversifiedPage, '/asset-building-roadmap#step-7'],
    ['NISA', NisaPage, '/asset-building-roadmap#step-10'],
];

describe.each(roadmapReturnLinks)('%s article return link', (_topic, Page, expectedHref) => {
    it('資産形成ロードマップの対応する地点へ戻る', () => {
        render(<Page/>);

        expect(screen.getByRole('link', {name: /資産形成ロードマップへ戻る/})).toHaveAttribute(
            'href',
            expectedHref
        );
    });
});
