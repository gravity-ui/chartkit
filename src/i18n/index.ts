import {addComponentKeysets} from '@gravity-ui/uikit/i18n';

type TranslateParams = Record<string, unknown>;

/**
 * Described with its own types, so declaration files do not import `@gravity-ui/uikit/i18n`:
 * consumers resolving with `moduleResolution: "node"` cannot resolve that subpath, which exists
 * only in the package `exports`.
 */
export interface ComponentKeyset<Name extends string, Key extends string> {
    (key: Key, params?: TranslateParams): string;
    useTranslation: () => {t: (key: Key, params?: TranslateParams) => string};
    /** Type of the keyset for `addLanguageKeysets`; the value is always `undefined`. */
    keysetData: {[K in Name]: Record<Key, string>};
}

export function addKeysets<Name extends string, Keys extends Record<string, string>>(
    name: Name,
    data: {en: Keys; ru: Record<keyof Keys, string>},
): ComponentKeyset<Name, Extract<keyof Keys, string>> {
    // uikit types `keysetData` with plural forms; it is type-only, and these texts are plain strings.
    return addComponentKeysets(data, name) as ComponentKeyset<Name, Extract<keyof Keys, string>>;
}
