import React from 'react';

import {useThemeValue} from '@gravity-ui/uikit';
import type {YagrChartProps} from '@gravity-ui/yagr/react';

import {useYagrLocale} from '../i18n/locale';
import {useYagrTooltipTexts} from '../i18n/texts';
import type {MinimalValidConfig, YagrTheme, YagrWidgetProps} from '../types';

import {prepareSeries, shapeYagrConfig} from './utils';

export const useWidgetData = (
    props: YagrWidgetProps,
    id: string,
): {config: MinimalValidConfig; debug: YagrChartProps['debug']} => {
    const {data, sources, libraryConfig} = props.data;
    const theme = useThemeValue() as YagrTheme;
    // The language of the chart's React context: the texts keep their reference while they stay the
    // same, so the config is rebuilt only when the language changes.
    const tooltipTexts = useYagrTooltipTexts();
    const locale = useYagrLocale();
    // Yagr keeps the hidden state of the series on these objects, so they are prepared apart from the
    // config. Only a string locale matters for numbers: a locale object may be new on each render.
    const appLocale = libraryConfig.chart?.appearance?.locale;
    const numberLang = typeof appLocale === 'string' ? appLocale : undefined;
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
                tooltipTexts,
                locale,
                customTooltip: Boolean(props.tooltip),
            }),
        [data, series, libraryConfig, theme, tooltipTexts, locale, props.tooltip],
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
