import React from 'react';

import {ChartKitPlugin} from '../../types';

// Register the texts now, not when the lazy renderer loads: the last registration wins, so a late
// one would overwrite the texts the app has set with `addLanguageKeysets`.
import './i18n';

export * from './types';

export const YagrPlugin: ChartKitPlugin = {
    type: 'yagr',
    renderer: React.lazy(() =>
        import('./renderer/YagrWidget.js').then((module) => ({default: module.YagrWidget})),
    ),
};
