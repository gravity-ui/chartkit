import {configure, getConfig} from '@gravity-ui/uikit';
import {addLanguageKeysets} from '@gravity-ui/uikit/i18n';

import {CHARTKIT_ERROR_CODE, ChartKitError} from '../../libs/chartkit-error/chartkit-error';
import {createChartKitError, i18n, translateChartKitError} from '../errors';

import {renderInLang} from './utils';

type ErrorsKeysets = typeof i18n.keysetData;

addLanguageKeysets<{[Name in keyof ErrorsKeysets]?: Partial<ErrorsKeysets[Name]>}>('es', {
    ChartKitErrors: {'label_no-data': 'Sin datos'},
});

function getErrorsTranslate(lang: string, fallbackLang?: string) {
    return renderInLang(() => i18n.useTranslation().t, lang, fallbackLang);
}

function createUnknownPluginError() {
    return createChartKitError(CHARTKIT_ERROR_CODE.UNKNOWN_PLUGIN, 'label_unknown-plugin', {
        type: 'pie',
    });
}

describe('i18n/errors', () => {
    afterEach(() => {
        configure({lang: 'en', fallbackLang: 'en'});
    });

    test('createChartKitError builds the English message with the parameters', () => {
        const error = createUnknownPluginError();

        expect(error).toBeInstanceOf(ChartKitError);
        expect(error).toMatchObject({
            code: CHARTKIT_ERROR_CODE.UNKNOWN_PLUGIN,
            message: 'Unknown plugin type "pie"',
            messageKey: 'label_unknown-plugin',
            messageParams: {type: 'pie'},
        });
    });

    test('createChartKitError leaves a placeholder without a parameter as is', () => {
        const error = createChartKitError(
            CHARTKIT_ERROR_CODE.UNKNOWN_PLUGIN,
            'label_unknown-plugin',
            {},
        );

        expect(error.message).toBe('Unknown plugin type "{{type}}"');
    });

    test('createChartKitError does not depend on the global language', () => {
        configure({lang: 'ru'});

        const error = createChartKitError(CHARTKIT_ERROR_CODE.NO_DATA, 'label_no-data');

        expect(error.message).toBe('No data');
        expect(error.messageParams).toBeUndefined();
    });

    test('translateChartKitError translates into the language of the context', () => {
        expect(getConfig().lang).toBe('en');
        const error = createUnknownPluginError();

        const translated = translateChartKitError(error, getErrorsTranslate('ru'));

        expect(translated).toBeInstanceOf(ChartKitError);
        expect(translated).not.toBe(error);
        expect(translated).toMatchObject({
            code: CHARTKIT_ERROR_CODE.UNKNOWN_PLUGIN,
            message: 'Неизвестный тип плагина "pie"',
            messageKey: 'label_unknown-plugin',
            messageParams: {type: 'pie'},
            name: error.name,
            stack: error.stack,
        });
    });

    test('translateChartKitError falls back to fallbackLang for keys a language lacks', () => {
        const noData = createChartKitError(CHARTKIT_ERROR_CODE.NO_DATA, 'label_no-data');
        const unknownPlugin = createUnknownPluginError();

        expect(translateChartKitError(noData, getErrorsTranslate('es', 'ru')).message).toBe(
            'Sin datos',
        );
        expect(translateChartKitError(unknownPlugin, getErrorsTranslate('es', 'ru')).message).toBe(
            'Неизвестный тип плагина "pie"',
        );
        expect(translateChartKitError(unknownPlugin, getErrorsTranslate('es')).message).toBe(
            'Unknown plugin type "pie"',
        );
    });

    test('translateChartKitError keeps the English message when neither language has it', () => {
        configure({lang: 'ru', fallbackLang: 'ru'});
        const error = createUnknownPluginError();

        const translated = translateChartKitError(error, getErrorsTranslate('fr', 'pt'));

        expect(translated).toBeInstanceOf(ChartKitError);
        expect(translated).toMatchObject({
            code: CHARTKIT_ERROR_CODE.UNKNOWN_PLUGIN,
            message: 'Unknown plugin type "pie"',
            messageKey: 'label_unknown-plugin',
            messageParams: {type: 'pie'},
            stack: error.stack,
        });
    });

    class ForeignError extends Error {
        readonly isCustomError = true;
        readonly code = CHARTKIT_ERROR_CODE.NO_DATA;
        readonly messageKey = 'label_no-data';
    }

    test.each<[string, unknown]>([
        // Stands in for `ChartError` of `@gravity-ui/charts`, whose keys belong to its own keysets.
        ['a custom error of another library with a message key', new ForeignError('No data')],
        [
            'a ChartKitError without a message key',
            new ChartKitError({code: CHARTKIT_ERROR_CODE.NO_DATA, message: 'No data'}),
        ],
        ['an Error', new Error('Unknown failure')],
        ['a string', 'Unknown failure'],
    ])('translateChartKitError returns %s unchanged', (_name, error) => {
        expect(translateChartKitError(error, getErrorsTranslate('ru'))).toBe(error);
    });
});
