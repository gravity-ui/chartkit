import React from 'react';

import {LangProvider} from '@gravity-ui/uikit';
import {renderToString} from 'react-dom/server';

/**
 * Returns what the hook `useValue` gives to a component rendered under `LangProvider` with `lang`
 * and `fallbackLang` (`'en'` by default): what a chart in that language gets.
 */
export function renderInLang<T>(useValue: () => T, lang: string, fallbackLang?: string): T {
    let captured: {value: T} | undefined;

    function Capture() {
        captured = {value: useValue()};
        return null;
    }

    renderToString(
        <LangProvider lang={lang} fallbackLang={fallbackLang}>
            <Capture />
        </LangProvider>,
    );

    if (!captured) {
        throw new Error('The value was not captured');
    }

    return captured.value;
}
