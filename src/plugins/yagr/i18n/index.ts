import {addKeysets} from '../../../i18n';

import en from './en.json';
import ru from './ru.json';

/**
 * Texts of the chartkit tooltip of Yagr charts. Registered with the plugin entry, so that an app can
 * override them after importing it.
 */
export const i18n = addKeysets('ChartKitYagr', {en, ru});
