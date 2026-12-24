import {addKeysets} from '../index';

import en from './en.json';
import ru from './ru.json';

/** Error messages of ChartKit and its plugins. Internal: not part of the public keyset types. */
export const i18n = addKeysets('ChartKitErrors', {en, ru});

/** Translates error messages: `t` of `i18n.useTranslation()`. */
export type ErrorsTranslate = ReturnType<(typeof i18n)['useTranslation']>['t'];
