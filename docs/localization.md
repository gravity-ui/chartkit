# Localization

ChartKit has a few built-in texts, such as the totals row of a tooltip, month names and error messages. They ship in English and Russian and follow the language of `@gravity-ui/uikit`, the same way uikit components do. You can switch the language, add your own one or change the built-in texts.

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

settings.set({lang: 'ru'}); // 'en' or 'ru'; also sets the language of numbers, see below
configure({lang: 'ru'}); // any language
```

A language set on a provider takes precedence over the global one.

### Fallback language

A text that is missing in the chosen language is taken from the fallback language, `'en'` by default. Set `fallbackLang` in the same place as `lang`: a top-level provider with `lang` or `fallbackLang` ignores the values set with `configure()` and uses `'en'` for the one it does not set. A nested provider inherits them from its parent.

## Add a language

Register the texts of a new language with `addLanguageKeysets` from `@gravity-ui/uikit/i18n`. Type the call with `ChartKitPartialKeysets` to check the keyset names and keys:

```ts
import type {ChartKitPartialKeysets} from '@gravity-ui/chartkit';
import {addLanguageKeysets} from '@gravity-ui/uikit/i18n';

addLanguageKeysets<ChartKitPartialKeysets>('es', {
  ChartKitHighcharts: {
    'label_reset-zoom': 'Restablecer zoom',
    'label_tooltip-sum': 'Suma',
  },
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
- Make the call after the plugin entry (`@gravity-ui/chartkit/yagr` or `@gravity-ui/chartkit/highcharts`) is imported: the entry registers its own texts when it loads, and the latest registration wins. Importing the entry in the same module, as above, is enough.

## Built-in texts

These are the keysets and keys with their English texts. `ChartKitHighcharts` is registered by `@gravity-ui/chartkit/highcharts`, `ChartKitYagr` by `@gravity-ui/chartkit/yagr`.

```ts
{
  ChartKitHighcharts: {
    // Title of the reset zoom button
    'label_reset-zoom': 'Reset zoom',
    // Months
    label_january: 'January',
    label_february: 'February',
    label_march: 'March',
    label_april: 'April',
    label_may: 'May',
    label_june: 'June',
    label_july: 'July',
    label_august: 'August',
    label_september: 'September',
    label_october: 'October',
    label_november: 'November',
    label_december: 'December',
    // Short months
    'label_january-short': 'Jan',
    'label_february-short': 'Feb',
    'label_march-short': 'Mar',
    'label_april-short': 'Apr',
    'label_may-short': 'May',
    'label_june-short': 'Jun',
    'label_july-short': 'Jul',
    'label_august-short': 'Aug',
    'label_september-short': 'Sep',
    'label_october-short': 'Oct',
    'label_november-short': 'Nov',
    'label_december-short': 'Dec',
    // Weekdays
    label_sunday: 'Sun',
    label_monday: 'Mon',
    label_tuesday: 'Tue',
    label_wednesday: 'Wed',
    label_thursday: 'Thu',
    label_friday: 'Fri',
    label_saturday: 'Sat',
    // Separators of the numbers that Highcharts formats itself; the thousands separator is a space
    'label_decimal-point': '.',
    'label_thousands-separator': ' ',
    // Tooltip: the sum of the values, the values that do not fit, the size of a bubble
    'label_tooltip-sum': 'Sum',
    'label_tooltip-rest': 'Rest',
    'label_tooltip-size': 'Size',
  },
  ChartKitYagr: {
    // Tooltip: the sum of the values, the values that do not fit
    'label_tooltip-sum': 'Sum',
    'label_tooltip-rest': 'Rest',
  },
}
```

## Plugin specifics

### Highcharts

Month and weekday names, number separators and the reset zoom title are global options of Highcharts: it cannot set them per chart. When charts in different languages share a page, the chart rendered last sets these texts for all of them. The tooltip texts belong to each chart.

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

## Error messages

The messages of ChartKit errors, such as "No data", follow the language of the chart too, both on the screen and in the error that `onError` and `renderError` receive. They are not part of `ChartKitKeysets` and are not meant to be overridden; a message missing in both the chosen and the fallback language is shown in English. To show your own text, use `renderError` and check `error.code`.

## Number formatting

Number formatting does not follow the language of the provider:

- `indicator` uses `numberFormat.lang`, else the `lang` of the ChartKit settings.
- Yagr data labels use `dataLabels.format.lang`, else a string `libraryConfig.chart.appearance.locale`, else the `lang` of the ChartKit settings.
- The numbers that ChartKit formats for Highcharts, such as tooltip values, always use the Russian format.

The `lang` of the settings is `'en'` until you call `settings.set({lang})`; `configure()` does not change it. When you choose the language with a provider, call `settings.set({lang})` as well to format the numbers of `indicator` and Yagr data labels in the same language.

## One module format per process

The texts live in one dictionary inside `@gravity-ui/uikit`. Load ChartKit and uikit in one format, CommonJS or ESM: each format has its own copy of the dictionary, and texts registered in one are missing in the other.
