import {getHighchartsTexts} from '../i18n/texts';

import en from '../i18n/en.json';

/** Texts of a chart in English, built from `en.json` without a language context. */
export function getEnglishTexts() {
    return getHighchartsTexts((key) => en[key]);
}
