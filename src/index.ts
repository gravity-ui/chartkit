import {ChartKit} from './components/ChartKit';
import {settings} from './libs';

export * from './libs/chartkit-error/chartkit-error';
export {SplitTooltip, SplitTooltipLayout} from './components/SplitTooltip';
export type {SplitTooltipProps, SplitTooltipRenderProps} from './components/SplitTooltip';

export type {
    ChartKitKeysets,
    ChartKitLang,
    ChartKitOnLoadData,
    ChartKitOnRenderData,
    ChartKitOnChartLoad,
    ChartKitOnError,
    ChartKitPartialKeysets,
    ChartKitPlugin,
    ChartKitProps,
    ChartKitRef,
    ChartKitWidgetRef,
    ChartKitType,
    ChartKitWidget,
} from './types';

export {settings};

export default ChartKit;
