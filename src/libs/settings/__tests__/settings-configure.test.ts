import {configure, getConfig} from '@gravity-ui/uikit';

describe('libs/settings and the uikit language', () => {
    test('importing the module keeps the language the app gave to uikit', async () => {
        configure({lang: 'ru'});

        await import('../settings');

        expect(getConfig().lang).toBe('ru');
    });
});
