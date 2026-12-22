import {dateTime} from '@gravity-ui/date-utils';
import {defaults} from '@gravity-ui/yagr';

import {merge} from '../../../utils/merge';
import type {YagrTooltipTexts} from '../i18n/texts';
import {YagrDataLabelsPlugin} from '../plugins/YagrDataLabelsPlugin';
import type {
    MinimalValidConfig,
    SupportedLocales,
    Yagr,
    YagrChartOptions,
    YagrConfig,
    YagrGraph,
    YagrTheme,
    YagrWidgetData,
} from '../types';

import {getRenderTooltip} from './tooltip';

const GRAPH_ID_PREFIX = 'chartkit-yagr-series';

const TOOLTIP_HEADER_CLASS_NAME = '_tooltip-header';
const TOOLTIP_LIST_CLASS_NAME = '_tooltip-list';

type ShapeYagrConfigArgs = {
    data: YagrWidgetData['data'];
    /** Series from `prepareSeries`, passed to the config as they are. */
    series: YagrConfig['series'];
    libraryConfig: YagrWidgetData['libraryConfig'];
    theme: YagrTheme;
    /** Texts of the chartkit tooltip in the language of the chart. */
    tooltipTexts: YagrTooltipTexts;
    /**
     * Locale of the texts of Yagr itself for the language of the chart. A locale set in
     * `libraryConfig.chart.appearance.locale` wins.
     */
    locale: SupportedLocales;
    customTooltip?: boolean;
};

export const synchronizeTooltipTablesCellsWidth = (tooltipContainer: HTMLElement) => {
    const tHeadNode = tooltipContainer.querySelector(`.${TOOLTIP_HEADER_CLASS_NAME}`);
    const tBodyNode = tooltipContainer.querySelector(`.${TOOLTIP_LIST_CLASS_NAME}`);

    if (!tHeadNode || !tBodyNode || !tHeadNode.children.length) {
        return;
    }

    const tHeadNodeFirstRow = tHeadNode.children[0];

    for (let j = 0; j < tHeadNodeFirstRow.children.length; j++) {
        const cell = tHeadNodeFirstRow.children[j];
        cell.removeAttribute('style');
        if (tBodyNode?.children.length === 1) {
            cell.innerHTML = '&nbsp;';
        }
    }

    const tBodyNodeFirstRow = tBodyNode.children[0];

    for (let j = 0; j < tBodyNodeFirstRow.children.length; j++) {
        const cell = tBodyNodeFirstRow.children[j];
        cell.removeAttribute('style');
    }

    const tHeadRowsWidth = tHeadNode.children[0].getBoundingClientRect().width;
    const tBodyRowsWidth = tBodyNode.children[0].getBoundingClientRect().width;

    const nodeWithWidesRows = tHeadRowsWidth > tBodyRowsWidth ? tHeadNode : tBodyNode;
    const nodeWithWidesRowsCellsWidth = Array.prototype.reduce.call(
        nodeWithWidesRows.children[0].children,
        (accum, cellNode) => {
            (accum as number[]).push(cellNode.getBoundingClientRect().width);
            return accum;
        },
        [],
    ) as number[];

    const nodeToSetCellsWidth = nodeWithWidesRows === tHeadNode ? tBodyNode : tHeadNode;
    const nodeToSetCellsWidthFirstRow = nodeToSetCellsWidth.children[0];

    for (let j = 0; j < nodeToSetCellsWidthFirstRow.children.length; j++) {
        const cell = nodeToSetCellsWidthFirstRow.children[j];
        cell.setAttribute('style', `width: ${nodeWithWidesRowsCellsWidth[j]}px`);
    }

    if (tBodyNode.children.length === 1) {
        for (const cell of tHeadNodeFirstRow.children) {
            cell.innerHTML = '';
        }
    }
};

export const checkFocus = (args: {tooltip: HTMLElement; yagr?: Yagr}) => (event: MouseEvent) => {
    const {tooltip, yagr} = args;

    if (!yagr) {
        return;
    }

    const target = event.target as HTMLElement | null;
    const seriesIdx =
        target && tooltip.contains(target) && target.tagName === 'TD'
            ? target.parentElement?.dataset['seriesIdx']
            : undefined;

    const serie = seriesIdx ? yagr.uplot.series[Number(seriesIdx)] : null;

    yagr.setFocus(serie ? serie.id : null, true);
};

export const detectClickOutside =
    (args: {
        tooltip: HTMLElement;
        actions: {
            pin: (state: boolean) => void;
            hide: () => void;
        };
        yagr?: Yagr;
    }) =>
    (event: MouseEvent) => {
        const {tooltip, actions, yagr} = args;

        if (!yagr) {
            return;
        }

        const target = event.target;

        if (target instanceof Element) {
            const isClickInsideTooltip = target && tooltip.contains(target);
            const isClickOnUplotOver =
                target && yagr.root.querySelector('.u-over')?.contains(target);

            if (!isClickInsideTooltip && !isClickOnUplotOver) {
                actions.pin(false);
                actions.hide();
            }
        }
    };

const getXAxisFormatter =
    (msm = 1, timeZone?: string) =>
    (_: unknown, ticks: number[]) => {
        const range = (ticks[ticks.length - 1] - ticks[0]) / msm;
        return ticks.map((rawValue) => {
            const d = dateTime({input: rawValue / msm, timeZone});

            if (d.hour() === 0 && d.minute() === 0 && d.second() === 0) {
                return d.format('DD.MM.YY');
            }

            return d.format(range < 300 ? 'HH:mm:ss' : 'HH:mm');
        });
    };

/**
 * This function needs to align timezone that uplot is processing.
 * Uplot uses simple new Date() when [processing ticks](https://github.com/leeoniya/uPlot/blob/master/src/opts.js#L177) on axis.
 * It leads that timestamp will be converted to user browser timezone.
 * In this function we artificially add shift diff between browser timezone and user timeozne to reset new Date() affects.
 */
export const getUplotTimezoneAligner =
    (chart?: YagrChartOptions, timeZone?: string) => (ts: number) => {
        const dt = ts / (chart?.timeMultiplier || 1);
        const browserDate = dateTime({input: dt});
        const browserTimezone = browserDate.utcOffset();
        const timestampRealTimezone = dateTime({input: dt, timeZone}).utcOffset();

        const uPlotOffset = (browserTimezone - timestampRealTimezone) * 60 * 1000;

        return new Date(browserDate.valueOf() - uPlotOffset);
    };

function getGraphId(index: number) {
    return `${GRAPH_ID_PREFIX}-${index}`;
}

/**
 * Gives the number format of the data labels `lang` when it has none. Without `lang` the labels
 * plugin takes the language of the settings.
 */
function getDataLabels(
    dataLabels: YagrGraph['dataLabels'],
    lang?: string,
): YagrGraph['dataLabels'] {
    if (!dataLabels) {
        return dataLabels;
    }

    const {format} = dataLabels;

    return format && lang !== undefined && format.lang === undefined
        ? {...dataLabels, format: {...format, lang}}
        : {...dataLabels};
}

/**
 * Copies the graphs of the app into the series of the config. Yagr keeps the state of a series, such
 * as hidden through the legend, on these objects: prepare them again only when the arguments change.
 *
 * `appLocale` is the locale the app has set in `libraryConfig.chart.appearance.locale`, when it is a
 * string: the language of numbers in data labels without `format.lang`. It is not the locale of the
 * chart language, which numbers do not follow.
 */
export function prepareSeries(graphs: YagrGraph[], appLocale?: string) {
    const knownIds = new Set<string>();
    const usedIds = new Set<string>();

    for (const graph of graphs) {
        const id = graph.id || graph.name;
        if (id) {
            knownIds.add(id);
        }

        if (graph.id) {
            usedIds.add(graph.id);
        }
    }

    return graphs.map((graph, index) => {
        let id = graph.id || graph.name;
        if (!id || (!graph.id && usedIds.has(id))) {
            id = getGraphId(index);
            while (knownIds.has(id)) {
                id = `_${id}`;
            }
            knownIds.add(id);
        }

        usedIds.add(id);

        return {
            ...graph,
            id,
            data: graph._data?.length
                ? graph._data.map((point) => point.value)
                : (graph.data ?? []).slice(),
            dataLabels: getDataLabels(graph.dataLabels, appLocale),
        };
    });
}

export const shapeYagrConfig = (args: ShapeYagrConfigArgs): MinimalValidConfig => {
    const {data, series, libraryConfig, theme, tooltipTexts, locale} = args;
    const config: MinimalValidConfig = {
        ...libraryConfig,
        timeline: data.timeline,
        series,
        plugins: {...libraryConfig.plugins, chartKitDataLabels: YagrDataLabelsPlugin},
    };

    const {timeZone} = data;

    const chart: YagrChartOptions = {
        appearance: {
            locale,
            theme,
        },
    };

    merge(chart, config.chart);

    config.chart = chart;

    if (config.tooltip?.show) {
        // A copy: the next config would take a renderer left in the tooltip config of the app for
        // the app's own one and keep its texts and data.
        config.tooltip = {...config.tooltip};
        config.tooltip.render = config.tooltip.render || getRenderTooltip(data, tooltipTexts);

        if (!config.tooltip.className) {
            // "className" property prevent default yagr styles adding
            config.tooltip.className = 'chartkit-yagr-tooltip';
        }

        if (args.customTooltip) {
            config.tooltip.virtual = true;
        }

        /**
         * @todo remove this on next chartkit major release
         * This added to prevent breaking changes in chartkit, while updating yagr@4 which
         * has fixed tooltip sorting (@see https://github.com/gravity-ui/yagr/issues/149)
         */
        config.tooltip.sort = config.tooltip.sort || ((a, b) => b.rowIdx - a.rowIdx);
    }

    config.axes = {...config.axes};
    const xAxis = config.axes[defaults.DEFAULT_X_SCALE];

    config.editUplotOptions = (opts) => {
        const options = {
            ...opts,
            tzDate: timeZone ? getUplotTimezoneAligner(config.chart, timeZone) : opts.tzDate,
        };

        return libraryConfig.editUplotOptions?.(options) ?? options;
    };

    if (xAxis && !xAxis.values) {
        config.axes[defaults.DEFAULT_X_SCALE] = {
            ...xAxis,
            values: getXAxisFormatter(config.chart.timeMultiplier, timeZone),
        };
    }

    if (!xAxis) {
        config.axes[defaults.DEFAULT_X_SCALE] = {
            values: getXAxisFormatter(config.chart.timeMultiplier, timeZone),
        };
    }

    config.hooks = getExportCanvasHooks(config.hooks);

    return config;
};

// Yagr can retain a detached canvas after updates, so PNG exports need the current canvas.
// TODO: Remove in the follow-up Yagr upgrade PR.
// https://github.com/gravity-ui/chartkit/issues/970
function getExportCanvasHooks(existingHooks: YagrConfig['hooks'] = {}): YagrConfig['hooks'] {
    let chart: Yagr | undefined;

    return {
        ...existingHooks,
        processed: [
            ...(existingHooks.processed || []),
            (event) => {
                chart = event.chart;
            },
        ],
        draw: [
            ...(existingHooks.draw || []),
            (u) => {
                if (chart) {
                    chart.canvas = u.ctx.canvas;
                }
            },
        ],
    };
}
