// Error messages follow the language of the chart's React context. No screenshots: the tests check
// the texts and the errors that `renderError` and `onError` get.

import React from 'react';

import {LangProvider, Provider, getConfig} from '@gravity-ui/uikit';

import {render} from '../../../../test-utils/utils';
import {CHARTKIT_ERROR_CODE, ChartKitError, settings} from '../../../libs';
import {HighchartsPlugin} from '../../../plugins/highcharts';
import {IndicatorPlugin} from '../../../plugins/indicator';
import {YagrPlugin} from '../../../plugins/yagr';
import type {YagrWidgetData} from '../../../plugins/yagr/types';
import type {ChartKitOnError, RenderError} from '../../../types';
import {ChartKit} from '../../ChartKit';

settings.set({plugins: [HighchartsPlugin, IndicatorPlugin, YagrPlugin]});

type ErrorHandlers = {onError?: ChartKitOnError; renderError?: RenderError};

type ErrorCase = {
    name: string;
    renderChart: (handlers: ErrorHandlers) => React.ReactElement;
    code: string;
    messageKey: string;
    messageParams?: Record<string, unknown>;
    en: string;
    ru: string;
};

const NO_DATA = {
    code: CHARTKIT_ERROR_CODE.NO_DATA,
    messageKey: 'label_no-data',
    en: 'No data',
    ru: 'Нет данных',
};

const EMPTY_YAGR_DATA: YagrWidgetData = {
    // A runtime data source can return an empty object instead of the timeline and graphs.
    data: {} as YagrWidgetData['data'],
    libraryConfig: {},
};

const ERROR_CASES: ErrorCase[] = [
    {
        name: 'indicator without data',
        renderChart: (handlers) => <ChartKit type="indicator" data={{data: []}} {...handlers} />,
        ...NO_DATA,
    },
    {
        name: 'yagr without data',
        renderChart: (handlers) => <ChartKit type="yagr" data={EMPTY_YAGR_DATA} {...handlers} />,
        ...NO_DATA,
    },
    {
        name: 'highcharts without data',
        renderChart: (handlers) => (
            <ChartKit
                type="highcharts"
                data={{data: {graphs: []}, config: {}, libraryConfig: {}}}
                {...handlers}
            />
        ),
        ...NO_DATA,
    },
    {
        name: 'an unknown plugin type',
        renderChart: (handlers) => (
            <ChartKit
                // A plugin type that is not registered in the settings.
                type={'unknown' as 'indicator'}
                data={{data: [{value: {value: 1}}]}}
                {...handlers}
            />
        ),
        code: CHARTKIT_ERROR_CODE.UNKNOWN_PLUGIN,
        messageKey: 'label_unknown-plugin',
        messageParams: {type: 'unknown'},
        en: 'Unknown plugin type "unknown"',
        ru: 'Неизвестный тип плагина "unknown"',
    },
];

function RuProvider({children}: {children: React.ReactNode}) {
    return (
        <Provider theme="light" lang="ru">
            {children}
        </Provider>
    );
}

function getHandlers() {
    const onError = vi.fn<ChartKitOnError>();
    const renderError = vi.fn<RenderError>(({message}) => <div>{message}</div>);

    return {onError, renderError};
}

describe('ErrorBoundary', () => {
    test.each(ERROR_CASES)('$name: shows the English message by default', async (errorCase) => {
        const {onError} = getHandlers();

        const screen = await render(errorCase.renderChart({onError}));

        await expect.element(screen.getByText(errorCase.en)).toBeVisible();
        expect(onError).toHaveBeenCalledTimes(1);
        expect(onError.mock.lastCall?.[0].error).toMatchObject({message: errorCase.en});
    });

    test.each(ERROR_CASES)(
        '$name: translates the error into the language of the provider',
        async (errorCase) => {
            const {onError, renderError} = getHandlers();

            const screen = await render(errorCase.renderChart({onError, renderError}), {
                wrapper: RuProvider,
            });

            await expect.element(screen.getByText(errorCase.ru)).toBeVisible();
            expect(getConfig().lang).toBe('en');

            expect(onError).toHaveBeenCalledTimes(1);
            const {error} = onError.mock.lastCall?.[0] ?? {};
            expect(error).toBeInstanceOf(ChartKitError);
            expect(error).toMatchObject({
                code: errorCase.code,
                message: errorCase.ru,
                messageKey: errorCase.messageKey,
                messageParams: errorCase.messageParams,
            });
            // `renderError` and `onError` get the same translated error.
            expect(renderError.mock.lastCall?.[0].error).toBe(error);
            expect(renderError.mock.lastCall?.[0].message).toBe(errorCase.ru);
        },
    );

    test('translates a shown error again when the language changes', async () => {
        const {onError} = getHandlers();
        // The same data: new data resets the error and renders the chart again.
        const data = {data: []};
        const renderChart = (lang: string) => (
            <LangProvider lang={lang}>
                <ChartKit type="indicator" data={data} onError={onError} />
            </LangProvider>
        );

        const screen = await render(renderChart('ru'));
        await expect.element(screen.getByText('Нет данных')).toBeVisible();

        await screen.rerender(renderChart('en'));

        await expect.element(screen.getByText('No data')).toBeVisible();
        expect(onError).toHaveBeenCalledTimes(1);
    });

    test('highcharts with hoistConfigError: false passes the translated error to onError', async () => {
        const {onError} = getHandlers();

        await render(
            <ChartKit
                type="highcharts"
                data={{data: {graphs: []}, config: {}, libraryConfig: {}}}
                hoistConfigError={false}
                onError={onError}
            />,
            {wrapper: RuProvider},
        );

        await vi.waitFor(() => expect(onError).toHaveBeenCalled());
        const {error} = onError.mock.lastCall?.[0] ?? {};
        expect(error).toBeInstanceOf(ChartKitError);
        expect(error).toMatchObject({
            code: CHARTKIT_ERROR_CODE.NO_DATA,
            message: 'Нет данных',
            messageKey: 'label_no-data',
        });
    });

    describe('without a language provider', () => {
        afterEach(() => {
            settings.set({lang: 'en'});
        });

        test.each(ERROR_CASES)('$name: follows settings.set({lang})', async (errorCase) => {
            settings.set({lang: 'ru'});
            const {onError} = getHandlers();

            const screen = await render(errorCase.renderChart({onError}));

            await expect.element(screen.getByText(errorCase.ru)).toBeVisible();
            expect(onError.mock.lastCall?.[0].error).toMatchObject({
                code: errorCase.code,
                message: errorCase.ru,
                messageKey: errorCase.messageKey,
            });
        });
    });
});
