// Yagr texts follow the language of the chart's React context. No screenshots: the tests check the
// locale of Yagr, the texts of its legend and the chartkit tooltip.

import React from 'react';

import {LangProvider, Provider, configure, getConfig} from '@gravity-ui/uikit';

import {render, renderHook} from '../../../../test-utils/utils';
import {ChartKit} from '../../../components/ChartKit';
import {settings} from '../../../libs';
import {useYagrTooltipTexts} from '../i18n/texts';
import {YagrPlugin} from '../index';
import type {Yagr, YagrWidgetData} from '../types';

settings.set({plugins: [YagrPlugin]});

const EN = {locale: 'en', toggle: 'Hide all', sum: 'Sum', rest: 'Rest 2'};
const RU = {locale: 'ru', toggle: 'Скрыть все', sum: 'Сумма', rest: 'Остальные 2'};

// Four lines: the legend gets the item that hides them all, a text of Yagr itself. The tooltip shows
// two of them, a row with the other two, and the sum.
function getData(libraryConfig: YagrWidgetData['libraryConfig'] = {}): YagrWidgetData {
    return {
        data: {
            timeline: [1, 2, 3],
            graphs: ['A', 'B', 'C', 'D'].map((name, index) => ({
                id: name,
                name,
                data: [index + 1, index + 2, index + 3],
            })),
        },
        libraryConfig: {
            legend: {show: true},
            tooltip: {show: true, sum: true, maxLines: 2},
            ...libraryConfig,
        },
    };
}

function RuProvider({children}: {children: React.ReactNode}) {
    return (
        <Provider theme="light" lang="ru">
            {children}
        </Provider>
    );
}

function Chart({data, onLoad}: {data: YagrWidgetData; onLoad: (chart: Yagr) => void}) {
    return (
        <div style={{width: 400, height: 280}}>
            <ChartKit
                type="yagr"
                data={data}
                onChartLoad={({widget}) => {
                    if (widget) {
                        onLoad(widget);
                    }
                }}
            />
        </div>
    );
}

async function renderChart(
    data: YagrWidgetData,
    wrapper?: React.JSXElementConstructor<{children: React.ReactNode}>,
) {
    let chart: Yagr | undefined;
    const handleLoad = (widget: Yagr) => {
        chart = widget;
    };

    await render(<Chart data={data} onLoad={handleLoad} />, {wrapper});
    await vi.waitFor(() => expect(chart?.uplot).toBeDefined());

    return chart as Yagr;
}

function getToggleText(chart: Yagr) {
    return chart.root.querySelector('.yagr-legend__all-series')?.textContent?.trim();
}

// Shows the tooltip of the second point and returns its text, its whitespace collapsed.
function getTooltipText(chart: Yagr) {
    chart.plugins.tooltip?.display({left: 100, top: 50, idx: 1});

    const tooltips = document.querySelectorAll('.chartkit-yagr-tooltip');
    const text = tooltips[tooltips.length - 1]?.textContent ?? '';

    return text.replace(/\s+/g, ' ');
}

async function expectTexts(chart: Yagr, texts: typeof EN) {
    await vi.waitFor(() => {
        expect(chart.config.chart.appearance?.locale).toBe(texts.locale);
        expect(getToggleText(chart)).toBe(texts.toggle);
    });

    const tooltip = getTooltipText(chart);
    expect(tooltip).toContain(texts.sum);
    expect(tooltip).toContain(texts.rest);
}

describe('yagr language', () => {
    afterEach(() => {
        settings.set({lang: 'en'});
    });

    test('a chart in English by default', async () => {
        const chart = await renderChart(getData());

        await expectTexts(chart, EN);
    });

    test('a chart in the language of the provider', async () => {
        const chart = await renderChart(getData(), RuProvider);

        await expectTexts(chart, RU);
        expect(getConfig().lang).toBe('en');
        expect(getTooltipText(chart)).not.toContain('Sum');
    });

    test('a mounted chart follows the new language of the provider', async () => {
        // The same data: only the language changes.
        const data = getData();
        let chart: Yagr | undefined;
        const handleLoad = (widget: Yagr) => {
            chart = widget;
        };
        const renderLangChart = (lang: string) => (
            <LangProvider lang={lang}>
                <Chart data={data} onLoad={handleLoad} />
            </LangProvider>
        );

        const screen = await render(renderLangChart('ru'));
        await vi.waitFor(() => expect(chart?.uplot).toBeDefined());
        const ruChart = chart as Yagr;
        await expectTexts(ruChart, RU);

        await screen.rerender(renderLangChart('en'));

        expect(chart).toBe(ruChart);
        await expectTexts(ruChart, EN);
    });

    test('a language unknown to Yagr gives Yagr the fallback language', async () => {
        // The tooltip texts have no `es` either and fall back too.
        const chart = await renderChart(getData(), ({children}) => (
            <LangProvider lang="es" fallbackLang="ru">
                {children}
            </LangProvider>
        ));

        await expectTexts(chart, RU);
    });

    test('the locale of the app wins over the language of the provider', async () => {
        const chart = await renderChart(getData({chart: {appearance: {locale: 'en'}}}), RuProvider);

        await vi.waitFor(() => {
            expect(chart.config.chart.appearance?.locale).toBe('en');
            expect(getToggleText(chart)).toBe(EN.toggle);
        });
        // The chartkit tooltip follows the provider.
        expect(getTooltipText(chart)).toContain(RU.sum);
    });

    test('a chart without a provider follows settings.set({lang})', async () => {
        settings.set({lang: 'ru'});

        const chart = await renderChart(getData());

        await expectTexts(chart, RU);
    });

    test('the tooltip texts keep their reference while they stay the same', async () => {
        const {result, rerender} = await renderHook(() => useYagrTooltipTexts(), {
            wrapper: RuProvider,
        });
        const texts = result.current;

        // `t` changes with the global language; the texts of the provider stay the same.
        configure({lang: 'ru'});
        await rerender();

        expect(result.current).toBe(texts);
        expect(result.current).toEqual({sum: 'Сумма', rest: 'Остальные'});
    });
});
