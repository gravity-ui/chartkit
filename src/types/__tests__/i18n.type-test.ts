// Type-level checks of the public keyset types, run by `npm run typecheck` (`tsc --noEmit`).
import {addLanguageKeysets} from '@gravity-ui/uikit/i18n';

import type {ChartKitKeysets, ChartKitPartialKeysets} from '../i18n';

import type highchartsEn from '../../plugins/highcharts/i18n/en.json';
import type yagrEn from '../../plugins/yagr/i18n/en.json';

type IsEqual<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;

// Never called: the checks are type-level only, so nothing is registered at runtime.
export function checkPartialKeysets() {
    addLanguageKeysets<ChartKitPartialKeysets>('es', {
        ChartKitHighcharts: {'label_reset-zoom': 'Restablecer zoom'},
        ChartKitYagr: {'label_tooltip-sum': 'Suma'},
    });
    addLanguageKeysets<ChartKitPartialKeysets>('es', {
        // @ts-expect-error A keyset has only its own keys.
        ChartKitYagr: {label_unknown: 'Desconocido'},
    });
    addLanguageKeysets<ChartKitPartialKeysets>('es', {
        // @ts-expect-error Error messages are not a public keyset.
        ChartKitErrors: {'label_no-data': 'Sin datos'},
    });
}

// A full keyset replaces the built-in texts of a language: every key is required.
export function checkKeysets() {
    addLanguageKeysets<Pick<ChartKitKeysets, 'ChartKitYagr'>>('es', {
        ChartKitYagr: {'label_tooltip-sum': 'Suma', 'label_tooltip-rest': 'Resto'},
    });
    addLanguageKeysets<Pick<ChartKitKeysets, 'ChartKitYagr'>>('es', {
        // @ts-expect-error A full keyset has every key.
        ChartKitYagr: {'label_tooltip-sum': 'Suma'},
    });
}

// The public keysets have exactly the keys of their English texts.
export function checkKeysetKeys() {
    const highcharts: IsEqual<
        keyof typeof highchartsEn,
        keyof ChartKitKeysets['ChartKitHighcharts']
    > = true;
    const yagr: IsEqual<keyof typeof yagrEn, keyof ChartKitKeysets['ChartKitYagr']> = true;
    const names: IsEqual<keyof ChartKitKeysets, 'ChartKitHighcharts' | 'ChartKitYagr'> = true;
    return [highcharts, yagr, names];
}
