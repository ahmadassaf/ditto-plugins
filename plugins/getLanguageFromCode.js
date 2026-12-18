'use strict';

const languages = require('./data/languages.json');

const byCode = new Map(languages.map(language => [language.code, language.name]));

/**
 * @function getLanguageFromCode
 * @description English name of a language from its ISO 639-1 code: `fr` → `French`.
 * @param {String} source the language code (case and surrounding whitespace are ignored)
 * @returns {String|null}
 */
function getLanguageFromCode(source) {
    if (typeof source !== 'string') return null;
    return byCode.get(source.trim().toLowerCase()) || null;
}

module.exports = getLanguageFromCode;
