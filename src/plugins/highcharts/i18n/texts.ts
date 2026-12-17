// Turns the `ChartKitHighcharts` keyset into the texts a Highcharts chart needs. No `highcharts`
// import here: in Node `highcharts` is a factory, and the modules configuring it call it on load.

import React from 'react';

import {i18n} from './index';
import type {HighchartsKey} from './index';

const MONTH_KEYS: HighchartsKey[] = [
    'label_january',
    'label_february',
    'label_march',
    'label_april',
    'label_may',
    'label_june',
    'label_july',
    'label_august',
    'label_september',
    'label_october',
    'label_november',
    'label_december',
];

const SHORT_MONTH_KEYS: HighchartsKey[] = [
    'label_january-short',
    'label_february-short',
    'label_march-short',
    'label_april-short',
    'label_may-short',
    'label_june-short',
    'label_july-short',
    'label_august-short',
    'label_september-short',
    'label_october-short',
    'label_november-short',
    'label_december-short',
];

// Highcharts weeks start on Sunday.
const WEEKDAY_KEYS: HighchartsKey[] = [
    'label_sunday',
    'label_monday',
    'label_tuesday',
    'label_wednesday',
    'label_thursday',
    'label_friday',
    'label_saturday',
];

/** The `lang` options of Highcharts that chartkit sets. */
export type HighchartsLangOptions = {
    resetZoom: string;
    resetZoomTitle: string;
    months: string[];
    shortMonths: string[];
    weekdays: string[];
    decimalPoint: string;
    thousandsSep: string;
    numericSymbols: string[];
};

/** Texts of the chartkit tooltip and of the default tooltip formats. */
export type HighchartsTooltipTexts = {
    sum: string;
    rest: string;
    size: string;
};

/** Texts of a Highcharts chart in one language. */
export type HighchartsTexts = {
    /** Global for the page: Highcharts 8 cannot set them per chart. */
    lang: HighchartsLangOptions;
    tooltip: HighchartsTooltipTexts;
};

/** Builds the texts of a Highcharts chart with `t`: the hook's `t`, called during render. */
export function getHighchartsTexts(t: (key: HighchartsKey) => string): HighchartsTexts {
    return {
        lang: {
            resetZoom: '⟲',
            resetZoomTitle: t('label_reset-zoom'),
            months: MONTH_KEYS.map((key) => t(key)),
            shortMonths: SHORT_MONTH_KEYS.map((key) => t(key)),
            weekdays: WEEKDAY_KEYS.map((key) => t(key)),
            decimalPoint: t('label_decimal-point'),
            thousandsSep: t('label_thousands-separator'),
            numericSymbols: ['K', 'M', 'B', 'T', 'P', 'E'],
        },
        tooltip: {
            sum: t('label_tooltip-sum'),
            rest: t('label_tooltip-rest'),
            size: t('label_tooltip-size'),
        },
    };
}

/**
 * Texts of a Highcharts chart in the language of its React context. The object keeps its reference
 * while the texts stay the same, so that it rebuilds the chart only when a text changes: `t` itself
 * changes on every `configure()` call.
 */
export function useHighchartsTexts(): HighchartsTexts {
    const {t} = i18n.useTranslation();
    const serialized = JSON.stringify(getHighchartsTexts(t));

    return React.useMemo(() => JSON.parse(serialized) as HighchartsTexts, [serialized]);
}
