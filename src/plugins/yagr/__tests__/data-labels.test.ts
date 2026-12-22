import {configure} from '@gravity-ui/uikit';

import {renderInLang} from '../../../i18n/__tests__/utils';
import {settings} from '../../../libs';
import {useYagrLocale} from '../i18n/locale';
import {YagrDataLabelsPlugin as createDataLabelsPlugin} from '../plugins/YagrDataLabelsPlugin';
import {prepareSeries, shapeYagrConfig} from '../renderer/utils';
import type {SupportedLocales, Yagr, YagrGraph, YagrWidgetData} from '../types';

import {getEnglishTooltipTexts} from './helpers';

type ConfigOptions = {
    libraryConfig?: YagrWidgetData['libraryConfig'];
    /** The locale of the chart language. */
    locale?: SupportedLocales;
};

// Prepares the series with the string locale of the app, as `useWidgetData` does.
function createConfig(graphs: YagrGraph[], {libraryConfig = {}, locale = 'en'}: ConfigOptions) {
    const appLocale = libraryConfig.chart?.appearance?.locale;

    return shapeYagrConfig({
        data: {timeline: [1], graphs},
        series: prepareSeries(graphs, typeof appLocale === 'string' ? appLocale : undefined),
        libraryConfig,
        theme: 'light',
        tooltipTexts: getEnglishTooltipTexts(),
        locale,
    });
}

function createChartMock(
    graphs: YagrGraph[] = [
        {id: 'a', data: [], _data: [{value: 20, label: 'Plan'}], dataLabels: {enabled: true}},
    ],
    configOptions: ConfigOptions = {},
) {
    const config = createConfig(graphs, configOptions);
    const ctx = {
        canvas: {width: 800},
        font: '',
        fillStyle: '',
        textAlign: '',
        textBaseline: '',
        save: vi.fn(),
        restore: vi.fn(),
        beginPath: vi.fn(),
        rect: vi.fn(),
        clip: vi.fn(),
        fillText: vi.fn(),
        measureText: vi.fn(() => ({
            width: 40,
            actualBoundingBoxAscent: 18,
            actualBoundingBoxDescent: 2,
        })),
    };
    const u = {
        ctx,
        width: 400,
        bbox: {left: 20, top: 20, width: 760, height: 480},
        series: [
            {},
            ...config.series.map((series) => ({
                id: series.id,
                type: 'line',
                show: true,
                scale: 'y',
            })),
        ],
        data: [[1], ...graphs.map(() => [30])],
        valToPos: vi.fn((value, scale) => (scale === 'x' ? value * 200 : value * 2)),
    } as unknown as Yagr['uplot'];
    const chart = {
        config,
        root: {},
        utils: {colors: {parse: vi.fn(() => 'rgb(1, 2, 3)')}},
    } as unknown as Yagr;
    const hooks = createDataLabelsPlugin(chart).uplot.hooks.draw;
    const hook = Array.isArray(hooks) ? hooks[0] : hooks;
    if (typeof hook !== 'function') throw new Error('Missing draw hook');

    return {ctx, u, chart, draw: () => hook(u)};
}

describe('YagrDataLabelsPlugin', () => {
    beforeEach(() => vi.stubGlobal('getComputedStyle', () => ({fontFamily: 'Arial'})));
    afterEach(() => vi.unstubAllGlobals());

    const pixelRatioCases = [
        {ratio: 1, font: 'bold 11px Arial', labelY: 55},
        {ratio: 1.5, font: 'bold 16.5px Arial', labelY: 52.5},
        {ratio: 2, font: 'bold 22px Arial', labelY: 50},
    ];

    test.each(pixelRatioCases)(
        'draws source text at prepared coordinates with pixel ratio $ratio',
        ({ratio, font, labelY}) => {
            const {ctx, u, draw} = createChartMock();
            ctx.canvas.width = 400 * ratio;
            draw();

            expect(ctx.fillText).toHaveBeenCalledWith('Plan', 200, labelY);
            expect(u.valToPos).toHaveBeenCalledWith(30, 'y', true);
            expect(ctx.font).toBe(font);
            expect(ctx.fillStyle).toBe('rgb(1, 2, 3)');
        },
    );

    const disabledCases: YagrGraph[] = [
        {data: [], _data: [{value: 20, label: 'Plan'}]},
        {data: [], _data: [{value: 20, label: 'Plan'}], dataLabels: {enabled: false}},
    ];
    test.each(disabledCases)('ignores disabled labels: %j', (graph) => {
        const {ctx, draw} = createChartMock([{...graph, id: 'a'}]);
        draw();
        expect(ctx.fillText).not.toHaveBeenCalled();
    });

    test('uses the effective uPlot series type', () => {
        const {u, ctx, draw} = createChartMock();
        u.series[1].type = 'column';
        draw();
        expect(ctx.fillText).not.toHaveBeenCalled();
    });

    const labelFormatCases = [
        {format: undefined, expected: ['Plan', '20', '0']},
        {
            format: {precision: 2, postfix: ' USD'},
            expected: ['Plan', '20.00 USD', '0.00 USD'],
        },
        {
            format: {precision: 2, lang: 'ru', postfix: ' USD'},
            expected: ['Plan', '20,00 USD', '0,00 USD'],
        },
    ];

    test.each(labelFormatCases)(
        'handles explicit labels, missing labels and gaps with format $format',
        ({format, expected}) => {
            const graph: YagrGraph = {
                id: 'a',
                data: [],
                _data: [
                    {value: 10, label: 'Plan'},
                    {value: 20},
                    {value: 15, label: ''},
                    {value: null, label: 'Missing'},
                    {value: 0, label: null},
                ],
                dataLabels: {enabled: true, format},
            };
            const {u, ctx, draw} = createChartMock([graph]);
            u.data[0] = [1, 1.5, 2, 2.5, 3];
            u.data[1] = [30, 30, 30, 30, 30];
            draw();
            expect(ctx.fillText.mock.calls.map(([text]) => text)).toEqual(expected);
        },
    );

    const pointOverlapCases = [
        {allowOverlap: undefined, expected: ['Upper', 'Left']},
        {allowOverlap: true, expected: ['Lower', 'Right', 'Upper', 'Left']},
    ];

    test.each(pointOverlapCases)(
        'filters labels by y then x unless overlap is allowed: $allowOverlap',
        ({allowOverlap, expected}) => {
            const graph: YagrGraph = {
                id: 'a',
                data: [],
                _data: [
                    {value: 1, label: 'Lower'},
                    {value: 1, label: 'Right'},
                    {value: 1, label: 'Upper'},
                    {value: 1, label: 'Left'},
                ],
                dataLabels: {enabled: true, allowOverlap},
            };
            const {ctx, u, draw} = createChartMock([graph]);
            u.data[0] = [200, 220, 200, 200];
            u.data[1] = [212, 200, 180, 200];
            vi.mocked(u.valToPos).mockImplementation((value) => value);

            draw();
            expect(ctx.fillText.mock.calls.map(([text]) => text)).toEqual(expected);

            ctx.fillText.mockClear();
            draw();
            expect(ctx.fillText.mock.calls.map(([text]) => text)).toEqual(expected);
        },
    );

    const overlappingSeries: YagrGraph[] = [
        {
            id: 'first',
            data: [],
            _data: [{value: 1, label: 'First'}, {value: null}, {value: null}],
        },
        {
            id: 'middle',
            data: [],
            _data: [{value: null}, {value: 1, label: 'Middle'}, {value: null}],
        },
        {
            id: 'last',
            data: [],
            _data: [{value: null}, {value: null}, {value: 1, label: 'Last'}],
        },
    ];
    const seriesOverlapCases = [
        {allowOverlap: undefined, expected: ['Last', 'First']},
        {allowOverlap: true, expected: ['Last', 'Middle']},
    ];

    test.each(seriesOverlapCases)(
        'prioritizes later series and keeps allowed overlaps as obstacles: $allowOverlap',
        ({allowOverlap, expected}) => {
            const graphs = overlappingSeries.map((graph) => ({
                ...graph,
                dataLabels: {
                    enabled: true,
                    allowOverlap: graph.id === 'middle' ? allowOverlap : undefined,
                },
            }));
            const {ctx, u, draw} = createChartMock(graphs);
            u.data[0] = [1, 1.1, 1.2];
            u.data[1] = [30, null, null];
            u.data[2] = [null, 30, null];
            u.data[3] = [null, null, 30];
            draw();
            expect(ctx.fillText.mock.calls.map(([text]) => text)).toEqual(expected);
        },
    );

    test('keeps text inside the bottom boundary with zero padding', () => {
        const {ctx, u, draw} = createChartMock([
            {
                id: 'a',
                data: [],
                _data: [{value: 20, label: 'Plan'}],
                dataLabels: {enabled: true, padding: 0},
            },
        ]);
        vi.mocked(u.valToPos).mockImplementation((_value, scale) =>
            scale === 'x' ? 200 : u.bbox.top + u.bbox.height,
        );

        draw();

        expect(ctx.fillText).toHaveBeenCalledWith('Plan', 200, 498);
    });

    test('reads replacement config by id on every draw, including padding zero', () => {
        const {ctx, draw, chart} = createChartMock();
        draw();
        const graphs: YagrGraph[] = [
            {
                id: 'a',
                data: [],
                _data: [{value: 4, label: 'Updated'}],
                dataLabels: {enabled: true, padding: 0},
            },
        ];
        chart.config.series = prepareSeries(graphs);
        ctx.fillText.mockClear();
        draw();
        expect(ctx.fillText).toHaveBeenCalledWith('Updated', 200, 60);
    });

    test('resolves series by id with independent padding when uPlot order differs', () => {
        const graphs: YagrGraph[] = [
            {id: 'a', data: [20], dataLabels: {enabled: true, padding: 0}},
            {id: 'b', data: [10], dataLabels: {enabled: true, padding: 8}},
        ];
        const {ctx, u, draw} = createChartMock(graphs);
        [u.series[1], u.series[2]] = [u.series[2], u.series[1]];
        u.data[1] = [150];
        u.data[2] = [100];
        draw();
        expect(ctx.fillText.mock.calls).toEqual([
            ['10', 200, 284],
            ['20', 200, 200],
        ]);
    });

    test('skips hidden series and missing prepared values', () => {
        const {ctx, u, draw} = createChartMock();
        u.series[1].show = false;
        draw();
        u.series[1].show = true;
        u.series[1].showInGraph = false;
        draw();
        u.series[1].showInGraph = true;
        u.data[1][0] = null;
        draw();
        u.data[1][0] = NaN;
        draw();
        expect(ctx.fillText).not.toHaveBeenCalled();
    });

    test('moves text inside boundaries and skips points outside the viewport', () => {
        const graph: YagrGraph = {
            id: 'a',
            data: [1, 1, 1, 1, 1, 1, 1, 1],
            dataLabels: {enabled: true},
        };
        const {ctx, u, draw} = createChartMock([graph]);
        u.data[0] = [20, 780, 400, 400, 19, 781, 400, 400];
        u.data[1] = [200, 200, 20, 500, 200, 200, 19, 501];
        vi.mocked(u.valToPos).mockImplementation((value) => value);
        draw();
        expect(ctx.fillText.mock.calls).toEqual([
            ['1', 400, 48],
            ['1', 40, 190],
            ['1', 760, 190],
            ['1', 400, 490],
        ]);
    });

    describe('number language', () => {
        const graphs: YagrGraph[] = [
            {id: 'a', data: [20], dataLabels: {enabled: true, format: {precision: 2}}},
        ];

        function drawText(configOptions: ConfigOptions, labeledGraphs = graphs) {
            const {ctx, chart, draw} = createChartMock(labeledGraphs, configOptions);
            draw();

            return {text: ctx.fillText.mock.calls[0]?.[0], chart};
        }

        afterEach(() => {
            settings.set({lang: 'en'});
            configure({lang: 'en', fallbackLang: 'en'});
        });

        test('does not follow the language of the chart', () => {
            const {text, chart} = drawText({locale: renderInLang(useYagrLocale, 'ru')});

            expect(chart.config.chart.appearance?.locale).toBe('ru');
            expect(text).toBe('20.00');
        });

        test('follows the locale the app has set', () => {
            expect(drawText({libraryConfig: {chart: {appearance: {locale: 'ru'}}}}).text).toBe(
                '20,00',
            );
        });

        test('follows the language of the settings without a locale of the app', () => {
            settings.set({lang: 'ru'});

            expect(drawText({locale: 'en'}).text).toBe('20,00');
            expect(
                drawText({libraryConfig: {chart: {appearance: {locale: {'hide-all': 'Hide'}}}}})
                    .text,
            ).toBe('20,00');
        });

        test('prefers the language of the format', () => {
            const {text} = drawText({libraryConfig: {chart: {appearance: {locale: 'ru'}}}}, [
                {
                    id: 'a',
                    data: [20],
                    dataLabels: {enabled: true, format: {precision: 2, lang: 'en'}},
                },
            ]);

            expect(text).toBe('20.00');
        });

        test('follows a locale of the app changed by a config update', () => {
            // Yagr keeps the hooks of the first config, and the plugin reads the series on every draw.
            const {ctx, chart, draw} = createChartMock(graphs, {
                libraryConfig: {chart: {appearance: {locale: 'ru'}}},
            });
            draw();
            chart.config.series = createConfig(graphs, {
                libraryConfig: {chart: {appearance: {locale: 'en'}}},
            }).series;
            draw();

            expect(ctx.fillText.mock.calls.map(([text]) => text)).toEqual(['20,00', '20.00']);
        });

        test('does not change the graphs of the app', () => {
            const series = prepareSeries(graphs, 'ru');

            expect(graphs[0].dataLabels?.format).toEqual({precision: 2});
            expect(series[0].dataLabels?.format).toEqual({precision: 2, lang: 'ru'});
        });

        test('the config gets the prepared series as they are', () => {
            // Yagr keeps the hidden state of a series on its object.
            const series = prepareSeries(graphs, 'ru');
            const config = shapeYagrConfig({
                data: {timeline: [1], graphs},
                series,
                libraryConfig: {chart: {appearance: {locale: 'ru'}}},
                theme: 'light',
                tooltipTexts: getEnglishTooltipTexts(),
                locale: 'en',
            });

            expect(config.series).toBe(series);
        });
    });

    test('centers labels wider than the plot', () => {
        const {ctx, draw} = createChartMock();
        ctx.measureText.mockReturnValue({
            width: 800,
            actualBoundingBoxAscent: 18,
            actualBoundingBoxDescent: 2,
        });
        draw();
        expect(ctx.fillText).toHaveBeenCalledWith('Plan', 400, 50);
    });
});
