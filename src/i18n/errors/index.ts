import {ChartKitError} from '../../libs/chartkit-error/chartkit-error';
import {addKeysets} from '../index';

import en from './en.json';
import ru from './ru.json';

/** Error messages of ChartKit and its plugins. Internal: not part of the public keyset types. */
export const i18n = addKeysets('ChartKitErrors', {en, ru});

/** Translates error messages: `t` of `i18n.useTranslation()`. */
export type ErrorsTranslate = ReturnType<(typeof i18n)['useTranslation']>['t'];

/** Key of an error message in the `ChartKitErrors` keyset. */
export type ErrorKey = Parameters<typeof i18n>[0];

const PARAM_REGEXP = /{{(.*?)}}/g;

/**
 * Replaces the `{{name}}` placeholders of `text` that have a value in `params`, as `@gravity-ui/i18n`
 * does: any other placeholder is left as is.
 */
function replaceParams(text: string, params?: Record<string, unknown>) {
    if (!params) {
        return text;
    }

    return text.replace(PARAM_REGEXP, (placeholder, name: string) =>
        name && Object.prototype.hasOwnProperty.call(params, name)
            ? String(params[name])
            : placeholder,
    );
}

/**
 * Creates an error with a message of the `ChartKitErrors` keyset. The message is the English text
 * with the parameters substituted, independent of any language setting; the key and the parameters
 * let `translateChartKitError` translate it into the language of the chart.
 */
export function createChartKitError(
    code: ChartKitError['code'],
    key: ErrorKey,
    params?: Record<string, unknown>,
): ChartKitError {
    return new ChartKitError({
        code,
        message: replaceParams(en[key], params),
        messageKey: key,
        messageParams: params,
    });
}

/**
 * Translates the message of an error created by `createChartKitError` with `t`, keeping its code,
 * key, parameters and stack. When neither the language of `t` nor its fallback language has the
 * message, the original English message is kept. Any other error is returned unchanged, including
 * errors of other libraries that only look like a `ChartKitError`, such as `ChartError` of
 * `@gravity-ui/charts`: their keys belong to other keysets.
 */
export function translateChartKitError<T>(error: T, t: ErrorsTranslate): T | ChartKitError {
    if (!(error instanceof ChartKitError) || error.messageKey === undefined) {
        return error;
    }

    const {code, messageKey, messageParams} = error;
    // A message key of this keyset is set only by `createChartKitError`; for any other key `t`
    // finds no text.
    const translated = t(messageKey as ErrorKey, messageParams);

    return new ChartKitError({
        code,
        // `t` returns the key itself when no language has the text.
        message: translated === messageKey ? error.message : translated,
        messageKey,
        messageParams,
        // Keeps the name and the stack of the original error.
        originalError: error,
    });
}
