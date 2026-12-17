import {renderInLang} from '../../i18n/__tests__/utils';
import {i18n} from '../../i18n/errors';
import {CHARTKIT_ERROR_CODE, ChartKitError} from '../../libs/chartkit-error/chartkit-error';
import {getErrorMessage} from '../getErrorMessage';

const t = renderInLang(() => i18n.useTranslation().t, 'ru');

describe('utils/getErrorMessage', () => {
    test.each<[string, ChartKitError | Error, string]>([
        [
            'the message',
            new ChartKitError({code: CHARTKIT_ERROR_CODE.NO_DATA, message: 'Oops'}),
            'Oops',
        ],
        [
            'the code without a message',
            new ChartKitError({code: CHARTKIT_ERROR_CODE.NO_DATA}),
            CHARTKIT_ERROR_CODE.NO_DATA,
        ],
        ['the unknown error text in the language of t', new Error(), 'Неизвестная ошибка'],
    ])('returns %s', (_name, error, expected) => {
        expect(getErrorMessage(error, t)).toBe(expected);
    });
});
