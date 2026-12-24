import React from 'react';

import {useLang, useThemeValue} from '@gravity-ui/uikit';
import type {YagrChartProps} from '@gravity-ui/yagr/react';

import {i18n} from '../i18n';
import type {MinimalValidConfig, SupportedLocales, YagrTheme, YagrWidgetProps} from '../types';

import {prepareSeries, shapeYagrConfig} from './utils';

const isYagrLocale = (lang: string): lang is SupportedLocales => lang === 'en' || lang === 'ru';

export const useWidgetData = (
    props: YagrWidgetProps,
    id: string,
): {config: MinimalValidConfig; debug: YagrChartProps['debug']} => {
    const {data, sources, libraryConfig} = props.data;
    const theme = useThemeValue() as YagrTheme;
    const {t} = i18n.useTranslation();
    const {lang, fallbackLang} = useLang();
    // Yagr throws on any other locale string.
    const locale = [lang, fallbackLang].find(isYagrLocale) ?? 'en';
    // Only a string locale sets the language of numbers; a locale object may be new on each render.
    const appLocale = libraryConfig.chart?.appearance?.locale;
    const numberLang = typeof appLocale === 'string' ? appLocale : undefined;
    // Yagr keeps the hidden state on the series, so a config rebuild must not prepare them again.
    const series = React.useMemo(
        () => prepareSeries(data.graphs, numberLang),
        [data.graphs, numberLang],
    );
    const config: MinimalValidConfig = React.useMemo(
        () =>
            shapeYagrConfig({
                data,
                series,
                libraryConfig,
                theme,
                tooltipTexts: {sum: t('label_tooltip-sum'), rest: t('label_tooltip-rest')},
                locale,
                customTooltip: Boolean(props.tooltip),
            }),
        [data, series, libraryConfig, theme, t, locale, props.tooltip],
    );
    const debug: YagrChartProps['debug'] = React.useMemo(() => {
        const filename = sources
            ? Object.values(sources)
                  .map((source) => {
                      return source?.data?.program;
                  })
                  .filter(Boolean)
                  .join(', ') || id
            : id;
        return {filename};
    }, [id, sources]);

    return {config, debug};
};
