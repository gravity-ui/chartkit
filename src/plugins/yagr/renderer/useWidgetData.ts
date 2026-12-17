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
    const series = React.useMemo(() => prepareSeries(data.graphs), [data.graphs]);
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
