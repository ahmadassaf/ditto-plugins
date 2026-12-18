'use strict';

const shared = require('json-ditto/plugins');

/**
 * Every json-ditto plugin plus five legacy plugins that json-ditto no longer ships.
 * Register them with `new Ditto(mappings, require('ditto-plugins'))`.
 */
module.exports = Object.freeze({
    ...shared,
    generateCleanId: require('./plugins/generateCleanId'),
    generateFacebookImageLink: require('./plugins/generateFacebookImageLink'),
    generateIdForLinks: require('./plugins/generateIdForLinks'),
    generateIdFromLanguageCode: require('./plugins/generateIdFromLanguageCode'),
    getLanguageFromCode: require('./plugins/getLanguageFromCode')
});
