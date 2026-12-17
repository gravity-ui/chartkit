import React from 'react';

import type {ChartKitPlugin} from '../../types';

// Registers the texts with the entry, not with the lazy renderer: a registration replaces the whole
// keyset, so a registration on the first render would drop the texts an app has given it.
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
