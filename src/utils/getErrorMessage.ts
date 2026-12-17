import type {ErrorsTranslate} from '../i18n/errors';
import type {ChartKitError} from '../libs';

/** Text of an error to show; `t` gives the fallback text in the language of the chart. */
export function getErrorMessage(error: ChartKitError | Error, t: ErrorsTranslate) {
    const code = 'code' in error && error.code;
    return (error.message || code || t('label_unknown-error')).toString();
}
