import {useLang} from '@gravity-ui/uikit';
import type {SupportedLocales} from '@gravity-ui/yagr';

const YAGR_LOCALES: readonly string[] = ['en', 'ru'] satisfies SupportedLocales[];

function isYagrLocale(lang: string): lang is SupportedLocales {
    return YAGR_LOCALES.includes(lang);
}

/**
 * The locale of the texts of Yagr itself, such as "Hide all" in the legend, for a chart language.
 * Yagr has only `ru` and `en` and throws on any other locale string, so for another language it is
 * the fallback language when Yagr has it, else `en`.
 */
export function getYagrLocale({
    lang,
    fallbackLang,
}: {
    lang: string;
    fallbackLang: string;
}): SupportedLocales {
    if (isYagrLocale(lang)) {
        return lang;
    }

    return isYagrLocale(fallbackLang) ? fallbackLang : 'en';
}

/** The locale of the texts of Yagr itself in the language of the chart's React context. */
export function useYagrLocale(): SupportedLocales {
    return getYagrLocale(useLang());
}
