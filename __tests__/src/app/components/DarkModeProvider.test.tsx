import {act, renderHook} from '@testing-library/react';
import {DarkModeProvider, useDarkMode} from '@/app/components/DarkModeProvider';

const wrapper = ({children}: {children: React.ReactNode}) => (
    <DarkModeProvider>{children}</DarkModeProvider>
);

describe('DarkModeProvider', () => {
    let getItemSpy: jest.SpyInstance;
    let setItemSpy: jest.SpyInstance;

    beforeEach(() => {
        getItemSpy = jest.spyOn(Storage.prototype, 'getItem').mockReturnValue(null);
        setItemSpy = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {});
    });

    afterEach(() => jest.restoreAllMocks());

    it.each([
        ['dark', 'dark', true],
        ['invalid', 'light', false],
        [null, 'light', false],
    ])('保存値 %s からテーマ %s を初期化する', (stored, theme, isDark) => {
        getItemSpy.mockReturnValue(stored);

        const {result} = renderHook(() => useDarkMode(), {wrapper});

        expect(result.current.theme).toBe(theme);
        expect(result.current.isDark).toBe(isDark);
    });

    it('テーマ変更を状態とlocalStorageに反映する', () => {
        const {result} = renderHook(() => useDarkMode(), {wrapper});

        act(() => result.current.setTheme('dark'));

        expect(result.current.theme).toBe('dark');
        expect(result.current.isDark).toBe(true);
        expect(setItemSpy).toHaveBeenCalledWith('theme', 'dark');
    });

    it('localStorageが使えなくてもテーマを変更する', () => {
        setItemSpy.mockImplementation(() => {
            throw new Error('Storage unavailable');
        });
        const {result} = renderHook(() => useDarkMode(), {wrapper});

        act(() => result.current.setTheme('dark'));

        expect(result.current.theme).toBe('dark');
        expect(result.current.isDark).toBe(true);
    });
});
