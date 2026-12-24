import {addKeysets} from '../../../i18n';

import en from './en.json';
import ru from './ru.json';

/**
 * Texts of Highcharts charts: month and weekday names, number separators, the reset zoom button and
 * the tooltip. Registered with the plugin entry, so that an app can override them after importing it.
 */
export const i18n = addKeysets('ChartKitHighcharts', {en, ru});
