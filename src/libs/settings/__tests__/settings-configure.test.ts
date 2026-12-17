// The module is imported again in each test, after `vi.resetModules()`, together with the uikit
// instance it configures: what is checked is the import of the module itself.
async function importFresh() {
    vi.resetModules();
    const uikit = await import('@gravity-ui/uikit');
    uikit.configure({lang: 'ru'});
    const {settings} = await import('../settings');

    return {uikit, settings};
}

describe('libs/settings and the uikit language', () => {
    test('importing the module keeps the language the app gave to uikit', async () => {
        const {uikit} = await importFresh();

        expect(uikit.getConfig().lang).toBe('ru');
    });

    test('settings.set({lang}) sets the uikit language', async () => {
        const {uikit, settings} = await importFresh();

        settings.set({lang: 'en'});

        expect(uikit.getConfig().lang).toBe('en');
        expect(settings.get('lang')).toBe('en');
    });
});
