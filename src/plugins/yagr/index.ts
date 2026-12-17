import React from 'react';

import {ChartKitPlugin} from '../../types';

// Registers the texts with the entry, not with the lazy renderer: a registration replaces the whole
// keyset, so a registration on the first render would drop the texts an app has given it.
import './i18n';

export * from './types';

export const YagrPlugin: ChartKitPlugin = {
    type: 'yagr',
    renderer: React.lazy(() =>
        import('./renderer/YagrWidget.js').then((module) => ({default: module.YagrWidget})),
    ),
};
