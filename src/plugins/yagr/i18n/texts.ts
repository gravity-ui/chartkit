import React from 'react';

import {i18n} from './index';

/** Key of a text in the `ChartKitYagr` keyset. */
export type YagrKey = Parameters<typeof i18n>[0];

/** Texts of the chartkit tooltip of Yagr charts. */
export type YagrTooltipTexts = {
    /** Title of the row with the sum of the values. */
    sum: string;
    /** Title of the row with the values that do not fit into the tooltip. */
    rest: string;
};

/** Builds the texts of the tooltip with `t`: the hook's `t`, called during render. */
export function getYagrTooltipTexts(t: (key: YagrKey) => string): YagrTooltipTexts {
    return {
        sum: t('label_tooltip-sum'),
        rest: t('label_tooltip-rest'),
    };
}

/**
 * Texts of the tooltip in the language of the chart's React context. They are resolved during
 * render: a hook's `t` kept for the tooltip renderer would bring back a stale language. The object
 * keeps its reference while the texts stay the same, so that the config is rebuilt only when a text
 * changes: `t` itself changes on every `configure()` call.
 */
export function useYagrTooltipTexts(): YagrTooltipTexts {
    const {t} = i18n.useTranslation();
    const {sum, rest} = getYagrTooltipTexts(t);

    return React.useMemo(() => ({sum, rest}), [sum, rest]);
}
