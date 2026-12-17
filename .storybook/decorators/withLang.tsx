import React from 'react';

import {settings as dateUtilsSettings} from '@gravity-ui/date-utils';
import {Lang, configure} from '@gravity-ui/uikit';
import type {Decorator} from '@storybook/react';

import {settings as chartkitSettings} from '../../src/libs';

const setDateUtilsLocale = async (lang: string) => {
    await dateUtilsSettings.loadLocale(lang);
    dateUtilsSettings.setLocale(lang);
};

export const withLang: Decorator = (Story, context) => {
    const lang = context.globals.lang;
    // The texts follow the `lang` of the uikit Provider (preview.tsx); the settings still give the
    // language of numbers.
    chartkitSettings.set({lang});
    setDateUtilsLocale(lang);
    configure({lang: lang as Lang});

    return <Story key={lang} {...context} />;
};
