describe('libs/settings and the uikit language', () => {
    test('importing the module keeps the language the app gave to uikit', async () => {
        // What is checked is the import itself, so uikit and settings are loaded anew here.
        vi.resetModules();
        const uikit = await import('@gravity-ui/uikit');
        uikit.configure({lang: 'ru'});

        await import('../settings');

        expect(uikit.getConfig().lang).toBe('ru');
    });
});
