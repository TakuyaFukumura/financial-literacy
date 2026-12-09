import {fireEvent, render, screen} from '@testing-library/react';
import EmergencyFundPage from '../../../../../src/app/learn/emergency-fund/page';

describe('EmergencyFundPage', () => {
    it('目安を読んだあとに図解、計算方法、計算ツールの順で表示する', () => {
        const {container} = render(<EmergencyFundPage/>);

        const firstSection = screen.getByRole('heading', {name: 'いくら必要かは状況によって変わる'}).closest('section');
        const secondSection = screen.getByRole('heading', {name: '自分の目標額を計算する'}).closest('section');
        const diagram = screen.getByRole('figure', {name: '生活費から目標額を考える'});
        const calculator = screen.getByRole('heading', {name: '生活防衛資金を計算してみる'});
        const pageText = container.textContent ?? '';

        expect(firstSection).toContainElement(diagram);
        expect(secondSection).toContainElement(calculator);
        expect(screen.getByRole('heading', {name: '月々の生活費を把握する'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '何か月分を備えるか決める'})).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '目標額を計算する'})).toBeInTheDocument();
        expect(pageText.indexOf('いくら必要かは状況によって変わる')).toBeLessThan(
            pageText.indexOf('生活費から目標額を考える')
        );
        expect(pageText.indexOf('自分の目標額を計算する')).toBeLessThan(
            pageText.indexOf('生活防衛資金を計算してみる')
        );
    });

    it('生活費と月数から目標額を計算し、月数の候補を選べる', () => {
        render(<EmergencyFundPage/>);

        expect(screen.getByLabelText('月々の生活費（万円）')).toHaveValue(20);
        expect(screen.getByLabelText('備えたい月数（1〜60か月）')).toHaveValue(3);
        expect(screen.getByRole('status')).toHaveTextContent('目標額の目安：60万円');

        fireEvent.change(screen.getByLabelText('月々の生活費（万円）'), {target: {value: '25'}});
        fireEvent.click(screen.getByRole('button', {name: '12か月'}));

        expect(screen.getByRole('status')).toHaveTextContent('目標額の目安：300万円');
    });

    it('千円単位の生活費を万円で計算する', () => {
        render(<EmergencyFundPage/>);

        fireEvent.change(screen.getByLabelText('月々の生活費（万円）'), {target: {value: '18.5'}});

        expect(screen.getByRole('status')).toHaveTextContent('目標額の目安：55.5万円');
    });

    it('無効な入力では目標額を計算しない', () => {
        render(<EmergencyFundPage/>);

        fireEvent.change(screen.getByLabelText('備えたい月数（1〜60か月）'), {target: {value: '61'}});

        expect(screen.getByRole('status')).toHaveTextContent(
            '生活費は0.1万円以上（0.1万円単位）、月数は1〜60か月の整数で入力してください。'
        );
    });

    it('生活防衛資金の役割、目安額、管理方法を説明する', () => {
        render(<EmergencyFundPage/>);

        expect(screen.getByRole('heading', {name: '生活防衛資金'})).toBeInTheDocument();
        expect(screen.getByText(/生活費の3か月分から1年分/)).toBeInTheDocument();
        expect(screen.getByText(/18万円×6か月＝108万円/)).toBeInTheDocument();
        expect(screen.getByText(/すぐに引き出せる預貯金など/)).toBeInTheDocument();
        expect(screen.getByRole('link', {name: '日本FP協会「主なライフイベントにかかる費用の目安」'})).toHaveAttribute(
            'href',
            'https://www.jafp.or.jp/know/lifeplan/indication/'
        );
        expect(screen.getByRole('link', {name: /資産形成ロードマップへ戻る/})).toHaveAttribute(
            'href',
            '/asset-building-roadmap'
        );
        expect(screen.queryByRole('link', {name: /その他一覧へ戻る/})).not.toBeInTheDocument();
        expect(screen.getByText('資産形成ロードマップ 6 / 10')).toBeInTheDocument();
        expect(screen.getByRole('link', {name: /次の地点：長期で運用する/})).toHaveAttribute(
            'href',
            '/learn/long-term-installment-diversified#long-term'
        );
    });

    it('必要額の判断材料として失業給付と退職後の支出を案内する', () => {
        render(<EmergencyFundPage/>);

        expect(screen.getByRole('heading', {name: '給付や退職後の支出も確認する'})).toBeInTheDocument();
        expect(screen.getByText(/受給できる前提で必要額を大きく減らさず/)).toBeInTheDocument();
        expect(screen.getByRole('heading', {name: '入るお金と時期を確認する'})).toBeInTheDocument();
        expect(screen.getByText(/給付などを差し引く前の目安を計算できます/)).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'ハローワークインターネットサービス「基本手当について」'})).toHaveAttribute(
            'href',
            'https://www.hellowork.mhlw.go.jp/insurance/insurance_basicbenefit.html'
        );
        expect(screen.getByRole('link', {name: '日本年金機構「会社を退職したときの国民年金の手続き」'})).toHaveAttribute(
            'href',
            'https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-03.html'
        );
    });
});
