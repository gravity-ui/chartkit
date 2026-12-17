import React from 'react';

import {i18n as errorsI18n, translateChartKitError} from '../../../i18n/errors';
import type {ChartKitOnError, ChartKitProps, ChartKitWidgetRef} from '../../../types';

import {HighchartsComponent} from './components/HighchartsComponent';

export const HighchartsWidget = React.forwardRef<
    ChartKitWidgetRef | undefined,
    ChartKitProps<'highcharts'>
>(function HighchartsWidgetInner(props, ref) {
    const {onError} = props;
    const {t} = errorsI18n.useTranslation();

    // With `hoistConfigError: false` a config error reaches `onError` without the error boundary,
    // so it is translated here. `HighchartsComponent` rebuilds the chart on every render, so the
    // callback keeps its reference until `onError` or the language changes.
    const handleError = React.useCallback<ChartKitOnError>(
        ({error}) => onError?.({error: translateChartKitError(error, t)}),
        [onError, t],
    );

    return (
        <HighchartsComponent
            ref={ref as React.LegacyRef<HighchartsComponent>}
            {...props}
            onError={onError ? handleError : undefined}
        />
    );
});
