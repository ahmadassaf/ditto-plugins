'use strict';

const crypto = require('crypto');

/**
 * @function generateCleanId
 * @description MD5 hash of the string arguments after removing punctuation, line breaks and
 * surrounding commas, dots and spaces, collapsing whitespace and lower-casing. Arrays are flattened one level, as in 1.x.
 * @returns {String|null}
 */
function generateCleanId(...args) {
    const fields = args.flat().filter(value => typeof value === 'string');
    if (!fields.length) return null;

    const cleaned = fields.join(' ')
        .replace(/[`~$^*¦_|+=?;:'"<>{}[\]\\/]/g, '')
        .replace(/[\n\t\r]/g, '')
        .replace(/^[,.\s]+|[,.\s]+$/g, '')
        .replace(/\s\s+/g, ' ')
        .toLowerCase()
        .trim();

    return crypto.createHash('md5').update(cleaned).digest('hex');
}

module.exports = generateCleanId;
