import type {RawSerieData, SupportedLocales, YagrChartOptions} from '@gravity-ui/yagr';
import {expectTypeOf} from 'vitest';

import {getUplotTimezoneAligner, prepareSeries, shapeYagrConfig} from '../renderer/utils';
import type {MinimalValidConfig, YagrGraph, YagrWidgetData} from '../types';

import {getEnglishTooltipTexts} from './helpers';

const DATA: YagrWidgetData['data'] = {
    timeline: [1],
    graphs: [{data: [45]}],
};

vi.mock('@gravity-ui/date-utils', async () => {
    const originalModule =
        await vi.importActual<typeof import('@gravity-ui/date-utils')>('@gravity-ui/date-utils');
    return {
        ...originalModule,
        dateTime: ({input, timeZone}: {input: number; timeZone?: string}) => {
            const browserMockedTimezone = 'Europe/Moscow';
            return originalModule.dateTime({
                input,
                timeZone: timeZone || browserMockedTimezone,
            });
        },
    };
});

describe('plugins/yagr/utils', () => {
    describe('shapeYagrConfig > check chart property', () => {
        test.each<[Partial<MinimalValidConfig['chart']>, Partial<MinimalValidConfig['chart']>]>([
            [{}, {appearance: {locale: 'en', theme: 'dark'}}],
            [{appearance: {locale: 'ru'}}, {appearance: {locale: 'ru', theme: 'dark'}}],
            [{appearance: {theme: 'light'}}, {appearance: {locale: 'en', theme: 'light'}}],
            [
                {series: {type: 'dots'}, select: {zoom: false}, timeMultiplier: 1},
                {
                    appearance: {locale: 'en', theme: 'dark'},
                    series: {type: 'dots'},
                    select: {zoom: false},
                    timeMultiplier: 1,
                },
            ],
        ])('(args: %j)', (chart, expected) => {
            const config = shapeYagrConfig({
                data: DATA,
                series: prepareSeries(DATA.graphs),
                libraryConfig: {chart},
                theme: 'dark',
                tooltipTexts: getEnglishTooltipTexts(),
                locale: 'en',
            });
            expect(config.chart).toEqual(expected);
        });

        test.each<[Partial<MinimalValidConfig['chart']>, SupportedLocales, unknown]>([
            [{}, 'ru', 'ru'],
            [{appearance: {theme: 'light'}}, 'ru', 'ru'],
            [{appearance: {locale: 'en'}}, 'ru', 'en'],
            [{appearance: {locale: {'hide-all': 'Hide'}}}, 'ru', {'hide-all': 'Hide'}],
        ])(
            'the locale of the chart language is the default (chart: %j, locale: %s)',
            (chart, locale, expected) => {
                const config = shapeYagrConfig({
                    data: DATA,
                    series: prepareSeries(DATA.graphs),
                    libraryConfig: {chart},
                    theme: 'dark',
                    tooltipTexts: getEnglishTooltipTexts(),
                    locale,
                });

                expect(config.chart?.appearance?.locale).toEqual(expected);
            },
        );
    });

    describe('shapeYagrConfig > check tooltip property', () => {
        function shapeConfig(
            libraryConfig: YagrWidgetData['libraryConfig'],
            tooltipTexts = getEnglishTooltipTexts(),
        ) {
            return shapeYagrConfig({
                data: DATA,
                series: prepareSeries(DATA.graphs),
                libraryConfig,
                theme: 'light',
                tooltipTexts,
                locale: 'en',
            });
        }

        test('every config gets a renderer with its texts, the config of the app stays as is', () => {
            const libraryConfig = {tooltip: {show: true}};

            const enConfig = shapeConfig(libraryConfig);
            const ruConfig = shapeConfig(libraryConfig, {sum: 'Сумма', rest: 'Остальные'});

            expect(libraryConfig).toEqual({tooltip: {show: true}});
            expect(enConfig.tooltip?.render).toEqual(expect.any(Function));
            expect(ruConfig.tooltip?.render).toEqual(expect.any(Function));
            expect(ruConfig.tooltip?.render).not.toBe(enConfig.tooltip?.render);
        });

        test('keeps the renderer of the app', () => {
            const render = vi.fn(() => '');

            expect(shapeConfig({tooltip: {show: true, render}}).tooltip?.render).toBe(render);
        });
    });

    describe('data labels preparation', () => {
        test('keeps graph types compatible with Yagr series', () => {
            expectTypeOf<YagrGraph>().toExtend<RawSerieData>();
            expectTypeOf<RawSerieData>().toExtend<YagrGraph>();
        });

        const cases: {
            name: string;
            graph: YagrGraph;
            expected: (number | string | null)[];
        }[] = [
            {
                name: 'legacy values',
                graph: {data: [10, '020', null, 0]},
                expected: [10, '020', null, 0],
            },
            {
                name: 'labeled points',
                graph: {
                    data: [],
                    _data: [
                        {value: 10, label: 'Plan'},
                        {value: '020'},
                        {value: 15, label: ''},
                        {value: 0, label: null},
                        {value: null, label: 'Missing'},
                    ],
                },
                expected: [10, '020', 15, 0, null],
            },
            {
                name: 'labeled points override legacy values',
                graph: {data: [99], _data: [{value: 10}]},
                expected: [10],
            },
            {
                name: 'empty labeled points fall back to legacy values',
                graph: {data: [99], _data: []},
                expected: [99],
            },
        ];

        test.each(cases)('prepares $name', ({graph, expected}) => {
            const series = prepareSeries([graph]);

            expect(series[0].data).toEqual(expected);
        });

        test('does not mutate input data when preparing series', () => {
            const graphs: YagrGraph[] = [
                {data: [10, null, 0]},
                {
                    data: [],
                    _data: [{value: 20, label: 'Plan'}, {value: null}],
                    dataLabels: {enabled: true, padding: 0},
                },
            ];
            const original = structuredClone(graphs);

            prepareSeries(graphs);

            expect(graphs).toEqual(original);
        });

        test('assigns unique ids without colliding with consumer ids or names', () => {
            const graphs: YagrGraph[] = [
                {data: [10]},
                {id: 'chartkit-yagr-series-0', data: [20]},
                {name: 'Named', data: [], _data: [{value: 10, label: 'Plan'}]},
                {name: 'Named', data: [], _data: [{value: 30, label: 'Actual'}]},
                {name: 'Explicit', data: [40]},
                {id: 'Explicit', data: [50]},
                {name: 'chartkit-yagr-series-3', data: [60]},
            ];
            const series = prepareSeries(graphs);

            expect(new Set(series.map((graph) => graph.id)).size).toBe(graphs.length);
            expect(series[0].id).toBe('_chartkit-yagr-series-0');
            expect(series[1].id).toBe('chartkit-yagr-series-0');
            expect(series[2].id).toBe('Named');
            expect(series[5].id).toBe('Explicit');
            expect(series[6].id).toBe('chartkit-yagr-series-3');
        });

        test('preserves caller plugins and handlers', () => {
            const draw = vi.fn();
            const processed = vi.fn();
            const plugin = vi.fn(() => ({uplot: {hooks: {}}}));
            const editUplotOptions = vi.fn((options) => options);
            const libraryConfig = {
                plugins: {custom: plugin},
                hooks: {draw: [draw], processed: [processed]},
                editUplotOptions,
            };
            const config = shapeYagrConfig({
                data: DATA,
                series: prepareSeries(DATA.graphs),
                libraryConfig,
                theme: 'light',
                tooltipTexts: getEnglishTooltipTexts(),
                locale: 'en',
            });

            expect(config.plugins?.custom).toBe(plugin);
            expect(config.hooks?.draw).toContain(draw);
            expect(config.hooks?.processed).toContain(processed);
            expect(libraryConfig.hooks).toEqual({draw: [draw], processed: [processed]});

            const options = {width: 400, height: 300, series: []};
            expect(config.editUplotOptions?.(options)).toEqual(options);
            expect(editUplotOptions).toHaveBeenCalledOnce();
        });
    });

    describe('GetUplotTimezoneAligner', () => {
        test.each<[YagrChartOptions | undefined, string | undefined, number, number]>([
            // UTC
            [{}, 'UTC', 1706659878000, 1706649078000],
            // UTC + 1
            [{}, 'Europe/Belgrade', 1706659878000, 1706652678000],
            // UTC - 1
            [{}, 'America/Scoresbysund', 1706659878000, 1706645478000],
            // UTC + 4
            [{}, 'Asia/Muscat', 1706659878000, 1706663478000],
        ])(
            'should return timestamp with subtracted timezone diff',
            (chart, timeZone, timestamp, expectedResult) => {
                const uplotTimezoneAligener = getUplotTimezoneAligner(chart, timeZone);

                // timestamp is UTC Wed Jan 31 2024 00:11:18
                const result = uplotTimezoneAligener(timestamp);

                expect(result.getTime()).toEqual(expectedResult);
            },
        );
    });
});
