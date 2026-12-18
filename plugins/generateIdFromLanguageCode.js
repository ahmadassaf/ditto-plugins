'use strict';

const { generateId } = require('json-ditto/plugins');
const getLanguageFromCode = require('./getLanguageFromCode');

/**
 * @function generateIdFromLanguageCode
 * @description The id `generateId` would give the language's English name, looked up from
 * its ISO 639-1 code, so `en` and `English` map to the same id.
 * @param {String} languageCode
 * @returns {String|null}
 */
function generateIdFromLanguageCode(languageCode) {
    return generateId(getLanguageFromCode(languageCode));
}

module.exports = generateIdFromLanguageCode;
