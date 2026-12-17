import {configure, getConfig} from '@gravity-ui/uikit';
import {addLanguageKeysets} from '@gravity-ui/uikit/i18n';

import {renderInLang} from '../../../../i18n/__tests__/utils';
import {i18n} from '../index';
import {getYagrLocale, useYagrLocale} from '../locale';
import {useYagrTooltipTexts} from '../texts';

type YagrKeysets = typeof i18n.keysetData;

addLanguageKeysets<{[Name in keyof YagrKeysets]?: Partial<YagrKeysets[Name]>}>('es', {
    ChartKitYagr: {'label_tooltip-sum': 'Suma'},
});

describe('plugins/yagr/i18n', () => {
    afterEach(() => {
        configure({lang: 'en', fallbackLang: 'en'});
    });

    describe('tooltip texts', () => {
        test('useYagrTooltipTexts gives the texts in the language of the context', () => {
            expect(getConfig().lang).toBe('en');

            expect(renderInLang(useYagrTooltipTexts, 'ru')).toEqual({
                sum: 'Сумма',
                rest: 'Остальные',
            });
        });

        test('useYagrTooltipTexts gives the English texts in English', () => {
            configure({lang: 'ru'});

            expect(renderInLang(useYagrTooltipTexts, 'en')).toEqual({sum: 'Sum', rest: 'Rest'});
        });

        test('a language added by the app falls back to fallbackLang for the texts it lacks', () => {
            expect(renderInLang(useYagrTooltipTexts, 'es', 'ru')).toEqual({
                sum: 'Suma',
                rest: 'Остальные',
            });
        });
    });

    describe('Yagr locale', () => {
        test.each([
            {lang: 'ru', fallbackLang: 'en', expected: 'ru'},
            {lang: 'en', fallbackLang: 'ru', expected: 'en'},
            {lang: 'es', fallbackLang: 'ru', expected: 'ru'},
            {lang: 'es', fallbackLang: 'en', expected: 'en'},
            {lang: 'es', fallbackLang: 'es', expected: 'en'},
        ])(
            'is $expected for the language $lang with the fallback language $fallbackLang',
            ({lang, fallbackLang, expected}) => {
                expect(getYagrLocale({lang, fallbackLang})).toBe(expected);
                expect(renderInLang(useYagrLocale, lang, fallbackLang)).toBe(expected);
            },
        );

        test('useYagrLocale follows the context, not the global language', () => {
            configure({lang: 'en'});
            expect(renderInLang(useYagrLocale, 'ru')).toBe('ru');

            configure({lang: 'ru'});
            expect(renderInLang(useYagrLocale, 'en')).toBe('en');
        });
    });
});
