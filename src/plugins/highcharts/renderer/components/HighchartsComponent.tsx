import React from 'react';

import get from 'es-toolkit/compat/get';
import Highcharts, {Chart, ChartCallbackFunction, Options} from 'highcharts';

import {settings} from '../../../../libs';
import type {ChartKitProps} from '../../../../types';
import {getChartPerformanceDuration, getRandomCKId, markChartPerformance} from '../../../../utils';
import type {HighchartsTexts} from '../../i18n/texts';
import type {HighchartsWidgetData, StringParams} from '../../types';
import {getGraph} from '../helpers/graph';
import {initHighchartsLangOptions} from '../helpers/highcharts/highcharts';

import HighchartsReact from './HighchartsReact';
import {withSplitPane} from './withSplitPane/withSplitPane';

import './HighchartsComponent.scss';

const HighcharsReactWithSplitPane = withSplitPane(HighchartsReact);

type Props = ChartKitProps<'highcharts'> & {
    /** Texts in the language of the chart, from `useHighchartsTexts`. */
    texts: HighchartsTexts;
    /** Message of the no-data error in the language of the chart. */
    noDataMessage: string;
};

type State = {
    prevData: HighchartsWidgetData | null;
    prevTexts: HighchartsTexts | null;
    options: (Options & {useHighStock: boolean}) | null;
    callback: ChartCallbackFunction | null;
    isError: boolean;
};

export class HighchartsComponent extends React.PureComponent<Props, State> {
    static defaultProps: Partial<Props> = {
        hoistConfigError: true,
    };

    static getDerivedStateFromProps(nextProps: Props, prevState: State) {
        // Every render creates the chart anew, so the chart rendered last sets the global texts of
        // Highcharts for every chart on the page.
        initHighchartsLangOptions(nextProps.texts.lang);

        const isCurrentTooltipSplitted = get(prevState, 'options.tooltip.splitTooltip');
        const tooltipTypeWasChanged = isCurrentTooltipSplitted !== nextProps.splitTooltip;
        const textsWereChanged = nextProps.texts !== prevState.prevTexts;

        if (nextProps.data === prevState.prevData && !tooltipTypeWasChanged && !textsWereChanged) {
            return null;
        }

        try {
            const {
                nonBodyScroll,
                data: {data, libraryConfig, config, comments},
                isMobile,
            } = nextProps;
            const entryId = get(nextProps, 'data.entryId');

            const configOptions = Object.assign(
                {
                    nonBodyScroll,
                    drillDownData: nextProps.data.config?.drillDown,
                    splitTooltip: nextProps.splitTooltip,
                    highcharts: libraryConfig,
                    entryId,
                },
                config,
            );

            const {config: options, callback} = getGraph({
                options: configOptions,
                holidays: settings.get('extra')?.holidays,
                data,
                comments,
                isMobile,
                tooltipTexts: nextProps.texts.tooltip,
                noDataMessage: nextProps.noDataMessage,
            });

            return {
                prevData: nextProps.data,
                prevTexts: nextProps.texts,
                options,
                callback,
                isError: false,
            };
        } catch (error) {
            const {hoistConfigError, onError} = nextProps;

            if (onError && !hoistConfigError) {
                onError({error});
            }

            if (hoistConfigError) {
                throw error;
            }

            return {isError: true};
        }
    }

    state: State = {
        prevData: null,
        prevTexts: null,
        options: null,
        callback: null,
        isError: false,
    };

    private id?: string;

    private chartComponent = React.createRef<{
        chart: Highcharts.Chart;
        container: React.RefObject<HTMLDivElement>;
    }>();

    componentDidMount() {
        if (!this.props.onChartLoad) {
            this.onLoad();
            return;
        }

        const needCallbacks = !this.state.isError && !this.props.splitTooltip;
        if (!needCallbacks) {
            return;
        }
        const widget = this.chartComponent.current ? this.chartComponent.current.chart : null;

        if (this.state.callback && widget) {
            this.state.callback(widget);
        }

        this.props.onChartLoad?.({
            widget,
        });
    }

    componentDidUpdate() {
        if (this.needRenderCallback()) {
            const widget = this.chartComponent.current ? this.chartComponent.current.chart : null;

            if (this.state.callback && widget) {
                this.state.callback(widget);
            }

            return;
        }
        this.onLoad();
    }

    render() {
        const {isError, options} = this.state;
        const Component = this.props.splitTooltip ? HighcharsReactWithSplitPane : HighchartsReact;

        if (isError) {
            return null;
        }

        markChartPerformance(this.getId(true));

        return (
            <Component
                key={Math.random()}
                options={options}
                highcharts={Highcharts}
                onSplitPaneMountCallback={this.state.callback || undefined}
                onSplitPaneOrientationChange={this.props.onSplitPaneOrientationChange}
                paneSplitOrientation={this.props.paneSplitOrientation}
                callback={this.extendChartInstance}
                constructorType={options?.useHighStock ? 'stockChart' : 'chart'}
                containerProps={{className: 'chartkit-graph'}}
                ref={this.chartComponent}
                onRender={this.needRenderCallback() ? this.props.onRender : undefined}
            />
        );
    }

    reflow = () => {
        if (this.chartComponent.current) {
            this.chartComponent.current.chart.reflow();
        }
    };

    extendChartInstance = (chart: Chart) => {
        chart.updateParams = this.updateParams;
        chart.getParams = this.getParams;
    };

    getParams = () => {
        return this.props.data.params || {};
    };

    updateParams = (params: StringParams) => {
        if (this.props.onChange) {
            this.props.onChange(
                {type: 'PARAMS_CHANGED', data: {params}},
                {forceUpdate: true},
                true,
            );
        }
    };

    private getId(refresh = false) {
        if (refresh) {
            this.id = getRandomCKId();
        }
        return `${this.props.id}_${this.id}`;
    }

    private onLoad() {
        if (!this.state.isError && !this.props.splitTooltip) {
            const data = {
                widget: this.chartComponent.current ? this.chartComponent.current.chart : null,
                widgetData: this.state.options,
                loadedData: this.state.prevData,
            };

            if (this.state.callback && data.widget) {
                this.state.callback(data.widget);
            }

            const widgetRendering = getChartPerformanceDuration(this.getId());

            if (this.props.onLoad) {
                this.props.onLoad({widget: data.widget, widgetRendering});
            }

            window.requestAnimationFrame(this.reflow);
        }
    }

    private needRenderCallback() {
        const {splitTooltip, onRender} = this.props;
        const {isError} = this.state;
        return !splitTooltip && onRender && !isError;
    }
}
