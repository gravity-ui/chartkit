# Localization

ChartKit has a few built-in texts, such as the totals row of a tooltip and error messages. They ship in English and Russian and follow the language of `@gravity-ui/uikit`, the same way uikit components do. You can switch the language, add your own one or change the built-in texts.

> **Error messages** follow the language of the chart at the moment the error occurs, both on the screen and in the error that `onError` and `renderError` receive. ChartKit's own messages, such as "No data", are in English and Russian; for invalid `gravity-charts` data, only some messages have a Russian translation and the rest are in English. Error messages are not part of `ChartKitKeysets` and `ChartKitPartialKeysets` and cannot be overridden; to show your own text, use `renderError` and check `error.code`.

> **Number formatting** does not follow this language. It depends on the plugin:
>
> - `indicator` uses `numberFormat.lang`, else the `lang` of the ChartKit settings.
> - Yagr data labels use `dataLabels.format.lang`, else a string `libraryConfig.chart.appearance.locale`, else the `lang` of the ChartKit settings.
> - `gravity-charts` uses the `lang` of the number format, else `formats.number.lang` of the chart data, else `'ru'`. See [Number language](https://gravity-ui.github.io/charts/pages/guides/value-formatting.html#number-language) in the charts guide.
>
> The `lang` of the ChartKit settings is `'en'` until you call `settings.set({lang})`; a provider or `configure()` does not change it. When you choose the language with a provider, call `settings.set({lang})` as well to format the numbers of `indicator` and Yagr data labels in the same language.

## Choose the language

Set `lang` on the uikit `Provider` or `LangProvider` that wraps the chart:

```tsx
import ChartKit from '@gravity-ui/chartkit';
import {Provider} from '@gravity-ui/uikit';

<Provider theme="light" lang="ru">
  <ChartKit type="yagr" data={data} />
</Provider>;
```

Without a language on a provider, the chart uses the global language of uikit, English by default. Both calls below set it, for uikit components too:

```ts
import {settings} from '@gravity-ui/chartkit';
import {configure} from '@gravity-ui/uikit';

settings.set({lang: 'ru'}); // 'en' or 'ru'; also the language of numbers in `indicator` and Yagr data labels
configure({lang: 'ru'}); // any language
```

A language set on a provider takes precedence over the global one.

The texts of `highcharts` charts, including the "No data" message, follow only the global language (`settings.set({lang})` or `configure()`), not a provider.

### Fallback language

A text that is missing in the chosen language is taken from the fallback language, `'en'` by default. Set `fallbackLang` in the same place as `lang`: a top-level provider with `lang` or `fallbackLang` ignores the values set with `configure()` and uses `'en'` for the one it does not set. A nested provider inherits them from its parent.

## Add a language

Register the texts of a new language with `addLanguageKeysets` from `@gravity-ui/uikit/i18n`. Type the call with `ChartKitPartialKeysets` to check the keyset names and keys:

```ts
import type {ChartKitPartialKeysets} from '@gravity-ui/chartkit';
import {addLanguageKeysets} from '@gravity-ui/uikit/i18n';

addLanguageKeysets<ChartKitPartialKeysets>('es', {
  ChartKitYagr: {
    'label_tooltip-sum': 'Suma',
    'label_tooltip-rest': 'Resto',
  },
});
```

Then set `lang="es"` on a provider. Keys you leave out are shown in the fallback language. Register all the texts of a keyset in one call: a later call for the same language replaces the whole keyset.

TypeScript finds `@gravity-ui/uikit/i18n` with `moduleResolution` set to `bundler`, `node16` or `nodenext`, not with the legacy `node`.

## Change built-in texts

To change English or Russian texts, register the keyset for that language again. Type the call with `Pick<ChartKitKeysets, ...>`, so that every key is required:

```ts
import {settings, type ChartKitKeysets} from '@gravity-ui/chartkit';
import {YagrPlugin} from '@gravity-ui/chartkit/yagr';
import {addLanguageKeysets} from '@gravity-ui/uikit/i18n';

settings.set({plugins: [YagrPlugin]});

addLanguageKeysets<Pick<ChartKitKeysets, 'ChartKitYagr'>>('en', {
  ChartKitYagr: {
    'label_tooltip-sum': 'Total',
    'label_tooltip-rest': 'Others',
  },
});
```

- The call replaces the whole keyset for that language, so list every key, not only the changed ones.
- Make the call after the plugin entry (`@gravity-ui/chartkit/yagr`) is imported: the entry registers its own texts when it loads, and the latest registration wins. Importing the entry in the same module, as above, is enough.

## Plugin specifics

### Yagr

Yagr has its own texts, such as "Hide all" in the legend and "No data", in English and Russian only. For any other language ChartKit takes the fallback language when it is `en` or `ru`, else English. To set them yourself, pass `'en'`, `'ru'` or an object with the texts in `libraryConfig.chart.appearance.locale`; it takes precedence over the language of the chart.

The date in the tooltip header uses the locale of `@gravity-ui/date-utils`, not the language of the chart.

### Gravity Charts

The texts of `gravity-charts` belong to `@gravity-ui/charts` and follow the same language. Add a language the same way, with the `PartialKeysets` type of the plugin entry:

```ts
import type {PartialKeysets} from '@gravity-ui/chartkit/gravity-charts';
import {addLanguageKeysets} from '@gravity-ui/uikit/i18n';

addLanguageKeysets<PartialKeysets>('es', {
  ChartsLegend: {label_legend: 'Leyenda'},
});
```

The keys are listed in the [charts localization guide](https://gravity-ui.github.io/charts/pages/guides/localization.html). `@gravity-ui/charts` registers its English and Russian texts when it loads. A bundler may load it only with the first `gravity-charts` chart, and then it replaces the English or Russian texts you registered before that. Texts of other languages are not affected.

## One module format per process

The texts live in one dictionary inside `@gravity-ui/uikit`. Load ChartKit and uikit in one format, CommonJS or ESM: each format has its own copy of the dictionary, and texts registered in one are missing in the other.
