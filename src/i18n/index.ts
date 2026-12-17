import type {I18NFn, KeysetData} from '@gravity-ui/i18n';
import {I18N} from '@gravity-ui/i18n';
import {addComponentKeysets} from '@gravity-ui/uikit/i18n';

import type {ChartKitLang} from '../types';

import en from './keysets/en.json';
import ru from './keysets/ru.json';

type TranslateParams = Record<string, unknown>;

/**
 * Keyset registered in the shared `@gravity-ui/uikit` dictionary: a plain translate function with
 * `useTranslation` and the `keysetData` type of the keyset.
 *
 * It is described with its own types, so declaration files do not import `@gravity-ui/uikit/i18n`:
 * consumers resolving with `moduleResolution: "node"` cannot resolve that subpath, which exists
 * only in the package `exports`.
 */
export interface ComponentKeyset<Name extends string, Key extends string> {
    (key: Key, params?: TranslateParams): string;
    useTranslation: () => {t: (key: Key, params?: TranslateParams) => string};
    /** Type of the keyset for `addLanguageKeysets`; the value is always `undefined`. */
    keysetData: {[K in Name]: Record<Key, string>};
}

/**
 * Registers the `en` and `ru` texts of a keyset. The keys come from `en`; `ru` must have every key.
 */
export function addKeysets<Name extends string, Keys extends Record<string, string>>(
    name: Name,
    data: {en: Keys; ru: Record<keyof Keys, string>},
): ComponentKeyset<Name, Extract<keyof Keys, string>> {
    // uikit types `keysetData` with plural forms; it is type-only, and these texts are plain strings.
    return addComponentKeysets(data, name) as ComponentKeyset<Name, Extract<keyof Keys, string>>;
}

const i18nFactory = new I18N();
const EN: ChartKitLang = 'en';
const RU: ChartKitLang = 'ru';

i18nFactory.registerKeysets(EN, en);
i18nFactory.registerKeysets(RU, ru);

// The keyset type is inferred from the argument, so declaration files inline it instead of
// importing the JSON: in the declarations of an ES module TypeScript requires an import
// attribute for that, and consumers without `resolveJsonModule` reject it altogether.
function bindI18n<T extends KeysetData>(_keysets: T) {
    return i18nFactory.i18n.bind(i18nFactory) as I18NFn<T>;
}

const i18n = bindI18n(en);

export {i18nFactory, i18n};
