import {addKeysets} from '../index';

import en from './en.json';
import ru from './ru.json';

// Internal: not part of the public keyset types.
export const i18n = addKeysets('ChartKitErrors', {en, ru});

export type ErrorsTranslate = ReturnType<(typeof i18n)['useTranslation']>['t'];
