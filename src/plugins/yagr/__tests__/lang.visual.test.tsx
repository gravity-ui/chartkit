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

const LABELED_DATA: YagrWidgetData['data'] = {
    ...DATA.data,
    graphs: DATA.data.graphs.map((graph) => ({
        ...graph,
        dataLabels: {enabled: true, format: {precision: 2}},
    })),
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
        vi.restoreAllMocks();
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

    describe('a series hidden through the legend stays hidden', () => {
        // Without `lang` in the format, the numbers take the locale of the app.
        const getLabeledData = (locale: 'ru' | 'en'): YagrWidgetData => ({
            data: LABELED_DATA,
            libraryConfig: {...DATA.libraryConfig, chart: {appearance: {locale}}},
        });

        const getHiddenSeries = () =>
            chart?.uplot.series.filter(({show}) => show === false).map(({id}) => id);

        async function hideSeries(id: string) {
            await vi.waitFor(() => {
                const item = chart?.root.querySelector<HTMLElement>(`[data-serie-id="${id}"]`);
                expect(item).toBeTruthy();
                item?.click();
            });
            await vi.waitFor(() => expect(getHiddenSeries()).toEqual([id]));
        }

        test('when the language of the provider changes', async () => {
            const data = {...DATA, data: LABELED_DATA};
            const screen = await render(<LangProvider lang="ru">{renderChart(data)}</LangProvider>);
            await hideSeries('B');

            await screen.rerender(<LangProvider lang="en">{renderChart(data)}</LangProvider>);

            await expectTexts({...EN, rest: 'Rest 1'});
            expect(getHiddenSeries()).toEqual(['B']);
        });

        test('when the locale of the app changes', async () => {
            const fillText = vi.spyOn(CanvasRenderingContext2D.prototype, 'fillText');
            const getDrawnTexts = () => fillText.mock.calls.map(([text]) => text);

            const screen = await render(renderChart(getLabeledData('ru')));
            await hideSeries('B');
            expect(getDrawnTexts()).toContain('1,00');
            fillText.mockClear();

            await screen.rerender(renderChart(getLabeledData('en')));

            await vi.waitFor(() => expect(getDrawnTexts()).toContain('1.00'));
            expect(getDrawnTexts()).not.toContain('1,00');
            expect(getHiddenSeries()).toEqual(['B']);
        });
    });
});
