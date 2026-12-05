import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {hydrateRoot, type Root} from 'react-dom/client';
import {renderToString} from 'react-dom/server';
import {DarkModeProvider} from '@/app/components/DarkModeProvider';
import Header from '../../../../src/app/components/Header';
import '@testing-library/jest-dom';

describe('Header', () => {
    let getItemSpy: jest.SpyInstance;

    beforeEach(() => {
        getItemSpy = jest.spyOn(Storage.prototype, 'getItem').mockReturnValue('light');
        jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {});
        document.documentElement.classList.remove('dark');
    });

    afterEach(() => {
        jest.restoreAllMocks();
        document.documentElement.classList.remove('dark');
    });

    const renderHeader = () => render(
        <DarkModeProvider>
            <Header/>
        </DarkModeProvider>
    );

    it('ナビゲーションとテーマ切り替えを表示する', () => {
        renderHeader();

        expect(screen.getByRole('link', {name: 'お金の学び場'})).toHaveAttribute('href', '/');
        expect(screen.getByRole('link', {name: 'ロードマップ'})).toHaveAttribute('href', '/');
        expect(screen.getByRole('link', {name: 'その他一覧'})).toHaveAttribute('href', '/learn');
        expect(screen.getByRole('link', {name: 'リスクと落とし穴'})).toHaveAttribute(
            'href',
            '/risks-and-pitfalls'
        );

        const themeButton = screen.getByRole('button', {name: '☀️'});
        fireEvent.click(themeButton);

        expect(screen.getByRole('button', {name: '🌙'})).toHaveAttribute('title', '現在: ダークモード');
    });

    it('保存済みテーマが異なってもhydration errorを出さない', async () => {
        getItemSpy.mockReturnValue('light');
        const serverHtml = renderToString(
            <DarkModeProvider><Header/></DarkModeProvider>
        );
        getItemSpy.mockReturnValue('dark');

        const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
        const container = document.createElement('div');
        container.innerHTML = serverHtml;
        document.body.appendChild(container);
        let root: Root | undefined;

        try {
            await act(async () => {
                root = hydrateRoot(container, <DarkModeProvider><Header/></DarkModeProvider>);
            });

            await waitFor(() => {
                expect(screen.getByRole('button')).toHaveAttribute('title', '現在: ダークモード');
            });
            expect(
                consoleErrorSpy.mock.calls.some((call) =>
                    call.some((arg) => String(arg).includes('Hydration failed'))
                )
            ).toBe(false);
        } finally {
            root?.unmount();
            container.remove();
            consoleErrorSpy.mockRestore();
        }
    });
});
