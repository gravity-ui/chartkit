import {getYagrTooltipTexts} from '../i18n/texts';

import en from '../i18n/en.json';

/** Texts of the tooltip in English, built from `en.json` without a language context. */
export function getEnglishTooltipTexts() {
    return getYagrTooltipTexts((key) => en[key]);
}
