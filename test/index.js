'use strict';

require('./package');

for (const name of ['generateCleanId', 'generateFacebookImageLink', 'generateIdForLinks', 'generateIdFromLanguageCode', 'getLanguageFromCode']) {
    require(`./plugins/${name}`);
}
