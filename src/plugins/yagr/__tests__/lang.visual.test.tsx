import React from 'react';

import {LangProvider} from '@gravity-ui/uikit';

import {render} from '../../../../test-utils/utils';
import {ChartKit} from '../../../components/ChartKit';
import {settings} from '../../../libs';
import {YagrPlugin} from '../index';
import type {Yagr, YagrWidgetData} from '../types';

settings.set({plugins: [YagrPlugin]});

const EN = {toggle: 'Hide all', sum: 'Sum', rest: 'Rest 2'};
const RU = {toggle: 'Скрыть все', sum: 'Сумма', rest: 'Остальные 2'};

// Four lines, two of them in the tooltip: the legend gets "Hide all", the tooltip gets "Rest".
const DATA: YagrWidgetData = {
    data: {
        timeline: [1, 2, 3],
        graphs: ['A', 'B', 'C', 'D'].map((id) => ({id, name: id, data: [1, 2, 3]})),
    },
    libraryConfig: {
        legend: {show: true},
        tooltip: {show: true, sum: true, maxLines: 2},
    },
};

describe('yagr language', () => {
    let chart: Yagr | undefined;

    const renderChart = (data: YagrWidgetData) => (
        <div style={{width: 400, height: 280}}>
            <ChartKit
                type="yagr"
                data={data}
                onChartLoad={({widget}) => {
                    chart = widget ?? undefined;
                }}
            />
        </div>
    );

    async function expectTexts({toggle, sum, rest}: typeof EN) {
        await vi.waitFor(() =>
            expect(chart?.root.querySelector('.yagr-legend__all-series')?.textContent).toContain(
                toggle,
            ),
        );

        chart?.plugins.tooltip?.display({left: 100, top: 50, idx: 1});
        const tooltip = Array.from(document.querySelectorAll('.chartkit-yagr-tooltip')).pop();
        const text = tooltip?.textContent?.replace(/\s+/g, ' ');
        expect(text).toContain(sum);
        expect(text).toContain(rest);
    }

    afterEach(() => {
        chart = undefined;
        settings.set({lang: 'en'});
    });

    test('a mounted chart follows the language of the provider', async () => {
        const screen = await render(<LangProvider lang="ru">{renderChart(DATA)}</LangProvider>);
        await expectTexts(RU);

        await screen.rerender(<LangProvider lang="en">{renderChart(DATA)}</LangProvider>);
        await expectTexts(EN);
    });

    test('a chart without a provider follows settings.set({lang})', async () => {
        settings.set({lang: 'ru'});
        await render(renderChart(DATA));

        await expectTexts(RU);
    });

    test('a series hidden through the legend stays hidden when the language changes', async () => {
        // The number format takes the locale of the app: that must not give the config new series.
        const data: YagrWidgetData = {
            data: {
                ...DATA.data,
                graphs: DATA.data.graphs.map((graph) => ({
                    ...graph,
                    dataLabels: {enabled: true, format: {precision: 2}},
                })),
            },
            libraryConfig: {...DATA.libraryConfig, chart: {appearance: {locale: 'ru'}}},
        };
        const getHiddenSeries = () =>
            chart?.uplot.series.filter(({show}) => show === false).map(({id}) => id);

        const screen = await render(<LangProvider lang="ru">{renderChart(data)}</LangProvider>);
        await vi.waitFor(() => {
            const item = chart?.root.querySelector<HTMLElement>('[data-serie-id="B"]');
            expect(item).toBeTruthy();
            item?.click();
        });
        await vi.waitFor(() => expect(getHiddenSeries()).toEqual(['B']));
        const tooltipConfig = chart?.config.tooltip;

        await screen.rerender(<LangProvider lang="en">{renderChart(data)}</LangProvider>);

        // Every rebuilt config has its own tooltip config.
        await vi.waitFor(() => expect(chart?.config.tooltip).not.toBe(tooltipConfig));
        expect(getHiddenSeries()).toEqual(['B']);
    });
});
