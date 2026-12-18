'use strict';

const crypto = require('crypto');
const { cleanURI } = require('json-ditto/plugins');

/**
 * @function generateIdForLinks
 * @description MD5 hash of a link after `cleanURI` normalisation, so variants of the same
 * link (case, whitespace, missing protocol, LinkedIn locale) share one id.
 * @param {String} source the link
 * @param {String} [service] passed to cleanURI (`messaging` keeps the value as is)
 * @returns {String|null}
 */
function generateIdForLinks(source, service) {
    const cleaned = cleanURI(source, service);
    return cleaned ? crypto.createHash('md5').update(cleaned.toLowerCase()).digest('hex') : null;
}

module.exports = generateIdForLinks;
