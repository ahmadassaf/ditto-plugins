'use strict';

/**
 * @function generateFacebookImageLink
 * @description Graph API URL of a Facebook profile picture. Facebook requires an access token
 * for most profiles, so treat the result as a link to resolve, not a public image.
 * @param {String} id Facebook profile id or username
 * @returns {String|null}
 */
function generateFacebookImageLink(id) {
    if (typeof id !== 'string' || !id.trim()) return null;
    return `https://graph.facebook.com/${encodeURIComponent(id.trim())}/picture?type=large`;
}

module.exports = generateFacebookImageLink;
