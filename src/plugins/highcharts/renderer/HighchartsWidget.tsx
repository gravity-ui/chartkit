import React from 'react';

import {i18n as errorsI18n} from '../../../i18n/errors';
import type {ChartKitProps, ChartKitWidgetRef} from '../../../types';
import {useHighchartsTexts} from '../i18n/texts';

import {HighchartsComponent} from './components/HighchartsComponent';

export const HighchartsWidget = React.forwardRef<
    ChartKitWidgetRef | undefined,
    ChartKitProps<'highcharts'>
>(function HighchartsWidgetInner(props, ref) {
    // Resolved during render: a `t` kept for later calls would bring back a stale language.
    const texts = useHighchartsTexts();
    const {t} = errorsI18n.useTranslation();

    return (
        <HighchartsComponent
            ref={ref as React.LegacyRef<HighchartsComponent>}
            {...props}
            texts={texts}
            noDataMessage={t('label_no-data')}
        />
    );
});
