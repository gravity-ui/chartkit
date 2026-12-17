import type {i18n as HighchartsI18n} from '../plugins/highcharts/i18n';
import type {i18n as YagrI18n} from '../plugins/yagr/i18n';

/**
 * Built-in ChartKit texts that an app may override, by keyset name and key: `ChartKitHighcharts`
 * (registered by `@gravity-ui/chartkit/highcharts`) and `ChartKitYagr` (registered by
 * `@gravity-ui/chartkit/yagr`).
 *
 * Pass it to `addLanguageKeysets` from `@gravity-ui/uikit/i18n` to register every text of a keyset
 * for a language.
 */
export type ChartKitKeysets = typeof HighchartsI18n.keysetData & typeof YagrI18n.keysetData;

/**
 * Built-in ChartKit texts where every keyset and key is optional.
 *
 * Pass it to `addLanguageKeysets` from `@gravity-ui/uikit/i18n` to register some texts for a
 * language: missing keys fall back to the fallback language.
 */
export type ChartKitPartialKeysets = {
    [Name in keyof ChartKitKeysets]?: Partial<ChartKitKeysets[Name]>;
};
