import React from 'react';

import type {ChartKitPlugin} from '../../types';

// Register the texts now, not when the lazy renderer loads: the last registration wins, so a late
// one would overwrite the texts the app has set with `addLanguageKeysets`.
import './i18n';

export * from './types';
export {HighchartsReact} from './renderer/components/HighchartsReact';

export const HighchartsPlugin: ChartKitPlugin = {
    type: 'highcharts',
    renderer: React.lazy(() =>
        import('./renderer/HighchartsWidget.js').then((module) => ({
            default: module.HighchartsWidget,
        })),
    ),
};
