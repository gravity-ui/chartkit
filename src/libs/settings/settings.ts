import {configure} from '@gravity-ui/uikit';
import get from 'es-toolkit/compat/get';

import type {ChartKitHolidays, ChartKitLang, ChartKitPlugin} from '../../types';
import {mergeWith} from '../../utils/merge';

import {mergeSettingStrategy} from './mergeSettingStrategy';

interface Settings {
    plugins: ChartKitPlugin[];
    /**
     * Language of numbers in `indicator` values and Yagr data labels without their own `lang`.
     * Defaults to `en`.
     *
     * Setting it also calls `configure({lang})` of `@gravity-ui/uikit`: the global language of uikit
     * components and of the chart texts. A language set on `Provider` or `LangProvider` takes
     * precedence for the texts (except those of `highcharts` charts), but does not change the
     * language of numbers.
     */
    lang: ChartKitLang;
    extra?: {
        holidays?: ChartKitHolidays;
    };
}

type SettingKey = keyof Settings;

const removeUndefinedValues = <T extends Record<string, any>>(data: T) => {
    return Object.entries(data).reduce((acc, [key, value]) => {
        if (typeof value !== 'undefined') {
            acc[key as keyof T] = value;
        }

        return acc;
    }, {} as T);
};

class ChartKitSettings {
    private settings: Settings = {
        plugins: [],
        lang: 'en',
    };

    get<T extends SettingKey>(key: T) {
        return get(this.settings, key);
    }

    set(updates: Partial<Settings>) {
        const filteredUpdates = removeUndefinedValues(updates);

        this.settings = mergeWith(this.settings, filteredUpdates, mergeSettingStrategy);

        if (filteredUpdates.lang) {
            configure({lang: filteredUpdates.lang});
        }
    }
}

export const settings = new ChartKitSettings();
