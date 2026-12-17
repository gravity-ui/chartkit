// Highcharts texts follow the language of the chart's React context. No screenshots: the tests check
// the texts that Highcharts gets, the axis labels and the tooltips.

import React from 'react';

import {LangProvider, configure, getConfig} from '@gravity-ui/uikit';
import Highcharts from 'highcharts';
import highchartsMore from 'highcharts/highcharts-more';

import {render, renderHook} from '../../../../test-utils/utils';
import {ChartKit} from '../../../components/ChartKit';
import {settings} from '../../../libs';
import {useHighchartsTexts} from '../i18n/texts';
import {HighchartsPlugin} from '../index';
import type {HighchartsWidgetData} from '../types';

// Bubble series.
highchartsMore(Highcharts);

settings.set({plugins: [HighchartsPlugin]});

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

const EN_SHORT_MONTHS = [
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
];

// Points on the first day of every month of 2024: the x axis gets month labels such as "Jan '24",
// and the tooltip of two series shows their sum.
function getDatetimeData(): HighchartsWidgetData {
    const getSeriesData = (shift: number) =>
        Array.from({length: 12}, (_, month) => ({x: Date.UTC(2024, month, 1), y: month + shift}));

    return {
        data: {
            graphs: [
                {name: 'Sales', data: getSeriesData(1)},
                {name: 'Profit', data: getSeriesData(2)},
            ],
        },
        config: {enableSum: true},
        libraryConfig: {
            chart: {type: 'line'},
            xAxis: {type: 'datetime'},
        },
    };
}

function getStackedData(): HighchartsWidgetData {
    return {
        data: {
            graphs: [
                {name: 'First', data: [1, 2, 3]},
                {name: 'Second', data: [4, 5, 6]},
            ],
            categories: ['A', 'B', 'C'],
        },
        config: {enableSum: true},
        libraryConfig: {
            chart: {type: 'area'},
            plotOptions: {area: {stacking: 'normal'}},
        },
    };
}

function getBubbleData(config: HighchartsWidgetData['config'] = {}): HighchartsWidgetData {
    return {
        data: {
            graphs: [
                {
                    name: 'Bubbles',
                    type: 'bubble',
                    data: [
                        {x: 1, y: 2, z: 3},
                        {x: 2, y: 3, z: 5},
                        {x: 3, y: 1, z: 4},
                    ],
                },
            ],
        },
        config,
        libraryConfig: {chart: {type: 'bubble'}},
    };
}

function Chart({data}: {data: HighchartsWidgetData}) {
    return (
        <div style={{width: 400, height: 280}}>
            <ChartKit type="highcharts" data={data} />
        </div>
    );
}

function RuLangProvider({children}: {children: React.ReactNode}) {
    return <LangProvider lang="ru">{children}</LangProvider>;
}

// The chart created last: every render of the widget creates a new one.
function getChart() {
    const chart = Highcharts.charts.filter(Boolean).at(-1);

    if (!chart) {
        throw new Error('No chart is rendered');
    }

    return chart;
}

function getXAxisLabels() {
    return Array.from(
        getChart().container.querySelectorAll('.highcharts-xaxis-labels text'),
        (label) => label.textContent ?? '',
    );
}

async function waitForXAxisLabels(shortMonths: string[]) {
    await vi.waitFor(() => {
        const labels = getXAxisLabels();

        expect(labels).toContain(`${shortMonths[0]} '24`);
        expect(labels.every((label) => shortMonths.includes(label.split(' ')[0]))).toBe(true);
    });
}

// Shows the tooltip of the points and returns its container: the tooltip is rendered outside the chart.
function showTooltip(points: Highcharts.Point | Highcharts.Point[]) {
    const chart = getChart();
    chart.tooltip.refresh(points);

    return (chart.tooltip as unknown as {container: HTMLElement}).container;
}

async function waitForChart(seriesCount: number) {
    await vi.waitFor(() => {
        expect(getChart().series).toHaveLength(seriesCount);
    });

    return getChart();
}

describe('highcharts language', () => {
    afterEach(() => {
        settings.set({lang: 'en'});
    });

    test('a chart in English by default', async () => {
        await render(<Chart data={getDatetimeData()} />);

        await waitForXAxisLabels(EN_SHORT_MONTHS);
        expect(Highcharts.getOptions().lang).toMatchObject({
            months: expect.arrayContaining(['January', 'December']),
            shortMonths: EN_SHORT_MONTHS,
            weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            decimalPoint: '.',
            thousandsSep: ' ',
            resetZoomTitle: 'Reset zoom',
        });
    });

    test('a chart in the language of the provider', async () => {
        await render(<Chart data={getDatetimeData()} />, {wrapper: RuLangProvider});

        await waitForXAxisLabels(RU_SHORT_MONTHS);
        expect(getConfig().lang).toBe('en');
        expect(Highcharts.getOptions().lang).toMatchObject({
            months: expect.arrayContaining(['Январь', 'Май', 'Декабрь']),
            shortMonths: RU_SHORT_MONTHS,
            weekdays: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
            decimalPoint: ',',
            thousandsSep: ' ',
            resetZoomTitle: 'Сбросить увеличение',
        });
    });

    test('a mounted chart is rebuilt in the new language of the provider', async () => {
        // The same data: only the language changes.
        const data = getDatetimeData();
        const renderChart = (lang: string) => (
            <LangProvider lang={lang}>
                <Chart data={data} />
            </LangProvider>
        );

        const screen = await render(renderChart('ru'));
        await waitForXAxisLabels(RU_SHORT_MONTHS);
        const ruChart = getChart();
        expect(showTooltip(ruChart.series.map((series) => series.points[0])).textContent).toContain(
            'Сумма',
        );

        await screen.rerender(renderChart('en'));

        await waitForXAxisLabels(EN_SHORT_MONTHS);
        expect(Highcharts.getOptions().lang?.shortMonths).toEqual(EN_SHORT_MONTHS);
        const enChart = getChart();
        expect(enChart).not.toBe(ruChart);
        expect(showTooltip(enChart.series.map((series) => series.points[0])).textContent).toContain(
            'Sum',
        );
    });

    test('a chart without a provider follows settings.set({lang})', async () => {
        settings.set({lang: 'ru'});

        await render(<Chart data={getDatetimeData()} />);

        await waitForXAxisLabels(RU_SHORT_MONTHS);
        expect(Highcharts.getOptions().lang?.decimalPoint).toBe(',');
    });

    test('the tooltip sum in the language of the provider', async () => {
        await render(<Chart data={getStackedData()} />, {wrapper: RuLangProvider});
        const chart = await waitForChart(2);

        const tooltip = showTooltip(chart.series.map((series) => series.points[0]));

        expect(tooltip.textContent).toContain('Сумма');
        expect(tooltip.textContent).not.toContain('Sum');
    });

    test('the bubble tooltip format in the language of the provider', async () => {
        await render(<Chart data={getBubbleData()} />, {wrapper: RuLangProvider});
        const chart = await waitForChart(1);

        expect(showTooltip(chart.series[0].points[1]).textContent).toContain('Размер: 5');
    });

    test('a bubble point keeps the default tooltip row in the language of the provider', async () => {
        // With manageTooltipConfig the chartkit tooltip renders the bubble point: a series format
        // other than the default one of the chart would be rendered as a custom row.
        const data = getBubbleData({manageTooltipConfig: (config) => config});
        await render(<Chart data={data} />, {wrapper: RuLangProvider});
        const chart = await waitForChart(1);

        const tooltip = showTooltip(chart.series[0].points[1]);

        expect(tooltip.textContent).not.toContain('Размер');
        expect(tooltip.querySelector('._tooltip-rows__value-td')?.textContent?.trim()).toBe('3');
    });

    test('the texts keep their reference while they stay the same', async () => {
        const {result, rerender} = await renderHook(() => useHighchartsTexts(), {
            wrapper: RuLangProvider,
        });
        const texts = result.current;

        // `t` changes with the global language; the texts of the provider stay the same.
        configure({lang: 'ru'});
        await rerender();

        expect(result.current).toBe(texts);
        expect(result.current.tooltip.sum).toBe('Сумма');
    });
});
