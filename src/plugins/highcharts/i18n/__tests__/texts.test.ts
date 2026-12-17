import {configure, getConfig} from '@gravity-ui/uikit';
import {addLanguageKeysets} from '@gravity-ui/uikit/i18n';

import {renderInLang} from '../../../../i18n/__tests__/utils';
import {i18n} from '../index';
import {getHighchartsTexts, useHighchartsTexts} from '../texts';

type HighchartsKeysets = typeof i18n.keysetData;

addLanguageKeysets<{[Name in keyof HighchartsKeysets]?: Partial<HighchartsKeysets[Name]>}>('es', {
    ChartKitHighcharts: {
        label_january: 'Enero',
        'label_may-short': 'May.',
        'label_decimal-point': "'",
        'label_tooltip-sum': 'Suma',
    },
});

const RU_MONTHS = [
    'Январь',
    'Февраль',
    'Март',
    'Апрель',
    'Май',
    'Июнь',
    'Июль',
    'Август',
    'Сентябрь',
    'Октябрь',
    'Ноябрь',
    'Декабрь',
];

const RU_SHORT_MONTHS = [
    'Янв',
    'Фев',
    'Мар',
    'Апр',
    'Май',
    'Июн',
    'Июл',
    'Авг',
    'Сен',
    'Окт',
    'Ноя',
    'Дек',
];

const RU_WEEKDAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

describe('plugins/highcharts/i18n', () => {
    afterEach(() => {
        configure({lang: 'en', fallbackLang: 'en'});
    });

    test('useHighchartsTexts gives the texts in the language of the context', () => {
        expect(getConfig().lang).toBe('en');

        const texts = renderInLang(useHighchartsTexts, 'ru');

        expect(texts).toEqual({
            lang: {
                resetZoom: '⟲',
                resetZoomTitle: 'Сбросить увеличение',
                months: RU_MONTHS,
                shortMonths: RU_SHORT_MONTHS,
                weekdays: RU_WEEKDAYS,
                decimalPoint: ',',
                thousandsSep: ' ',
                numericSymbols: ['K', 'M', 'B', 'T', 'P', 'E'],
            },
            tooltip: {sum: 'Сумма', rest: 'Остальные', size: 'Размер'},
        });
    });

    test('useHighchartsTexts gives the English texts in English', () => {
        configure({lang: 'ru'});

        const texts = renderInLang(useHighchartsTexts, 'en');

        expect(texts.lang).toMatchObject({
            resetZoomTitle: 'Reset zoom',
            decimalPoint: '.',
            thousandsSep: ' ',
        });
        expect(texts.lang.months[4]).toBe('May');
        expect(texts.lang.shortMonths).toEqual([
            'Jan',
            'Feb',
            'Mar',
            'Apr',
            'May',
            'Jun',
            'Jul',
            'Aug',
            'Sep',
            'Oct',
            'Nov',
            'Dec',
        ]);
        expect(texts.lang.weekdays).toEqual(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']);
        expect(texts.tooltip).toEqual({sum: 'Sum', rest: 'Rest', size: 'Size'});
    });

    test('a language added by the app falls back to fallbackLang for the texts it lacks', () => {
        const texts = renderInLang(useHighchartsTexts, 'es', 'ru');

        expect(texts.lang.months[0]).toBe('Enero');
        expect(texts.lang.months.slice(1)).toEqual(RU_MONTHS.slice(1));
        expect(texts.lang.shortMonths[4]).toBe('May.');
        expect(texts.lang.months[4]).toBe('Май');
        expect(texts.lang.decimalPoint).toBe("'");
        expect(texts.lang.thousandsSep).toBe(' ');
        expect(texts.tooltip).toEqual({sum: 'Suma', rest: 'Остальные', size: 'Размер'});
    });

    test('getHighchartsTexts takes every text from t', () => {
        const texts = getHighchartsTexts((key) => `<${key}>`);

        expect(texts.lang.months[11]).toBe('<label_december>');
        expect(texts.lang.shortMonths[4]).toBe('<label_may-short>');
        expect(texts.lang.weekdays[0]).toBe('<label_sunday>');
        expect(texts.lang.thousandsSep).toBe('<label_thousands-separator>');
        expect(texts.tooltip.size).toBe('<label_tooltip-size>');
    });
});
