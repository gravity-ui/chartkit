// Gravity Charts texts follow the language of the chart's React context. No screenshots: the tests
// check the accessible name of the legend, a text of @gravity-ui/charts itself.

import React from 'react';

import type {ChartData} from '@gravity-ui/charts';
import {LangProvider, Provider, getConfig} from '@gravity-ui/uikit';

import {render} from '../../../../test-utils/utils';
import {settings} from '../../../libs';
import {GravityChartsPlugin} from '../index';

import {ChartTestStory} from './ChartTestStory';

settings.set({plugins: [GravityChartsPlugin]});

const EN_LEGEND = 'Legend';
const RU_LEGEND = 'Легенда';

const DATA: ChartData = {
    legend: {enabled: true},
    series: {
        data: [
            {type: 'line', name: 'Sales', data: [{x: 0, y: 1}]},
            {type: 'line', name: 'Profit', data: [{x: 0, y: 2}]},
        ],
    },
};

function RuProvider({children}: {children: React.ReactNode}) {
    return (
        <Provider theme="light" lang="ru">
            {children}
        </Provider>
    );
}

function Chart({splitted}: {splitted?: boolean}) {
    return <ChartTestStory data={DATA} styles={{width: 400, height: 280}} tooltip={{splitted}} />;
}

describe('gravity-charts language', () => {
    afterEach(() => {
        settings.set({lang: 'en'});
    });

    test('a chart in English by default', async () => {
        const screen = await render(<Chart />);

        await expect.element(screen.getByLabelText(EN_LEGEND, {exact: true})).toBeInTheDocument();
    });

    test.each([false, true])(
        'a chart in the language of the provider (split tooltip: %s)',
        async (splitted) => {
            const screen = await render(<Chart splitted={splitted} />, {wrapper: RuProvider});

            await expect
                .element(screen.getByLabelText(RU_LEGEND, {exact: true}))
                .toBeInTheDocument();
            expect(getConfig().lang).toBe('en');
        },
    );

    test('a mounted chart follows the new language of the provider', async () => {
        const renderLangChart = (lang: string) => (
            <LangProvider lang={lang}>
                <Chart />
            </LangProvider>
        );

        const screen = await render(renderLangChart('ru'));
        await expect.element(screen.getByLabelText(RU_LEGEND, {exact: true})).toBeInTheDocument();

        await screen.rerender(renderLangChart('en'));

        await expect.element(screen.getByLabelText(EN_LEGEND, {exact: true})).toBeInTheDocument();
    });

    test('a chart without a provider follows settings.set({lang})', async () => {
        settings.set({lang: 'ru'});

        const screen = await render(<Chart />);

        await expect.element(screen.getByLabelText(RU_LEGEND, {exact: true})).toBeInTheDocument();
    });
});
