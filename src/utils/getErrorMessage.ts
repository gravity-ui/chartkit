import type {ErrorsTranslate} from '../i18n/errors';
import type {ChartKitError} from '../libs';

export function getErrorMessage(error: ChartKitError | Error, t: ErrorsTranslate) {
    const code = 'code' in error && error.code;
    return (error.message || code || t('label_unknown-error')).toString();
}
