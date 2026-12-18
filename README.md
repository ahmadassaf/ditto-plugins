[![npm](https://img.shields.io/npm/v/ditto-plugins.svg)](https://www.npmjs.com/package/ditto-plugins)
[![CI](https://github.com/ahmadassaf/ditto-plugins/actions/workflows/ci.yml/badge.svg)](https://github.com/ahmadassaf/ditto-plugins/actions/workflows/ci.yml)
[![License: ISC](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)

# ditto-plugins

Plugins for [Ditto](https://github.com/ahmadassaf/json-ditto) 👻, the declarative JSON and HTML mapper.

Since json-ditto 2.0, its built-in plugins ship with it as `json-ditto/plugins`, and you don't need this package for them. Use ditto-plugins only if your mappings call one of the five legacy plugins below, which json-ditto no longer includes. Version 2 re-exports every json-ditto plugin unchanged and adds those five, so the code cannot drift apart again.

```sh
npm install json-ditto ditto-plugins
```

```javascript
const Ditto = require('json-ditto');
const plugins = require('ditto-plugins');

const mapper = new Ditto({
    language: '@getLanguageFromCode(lang)',
    linkId: '@generateIdForLinks(url)'
}, plugins);

mapper.unify({ lang: 'fr', url: 'ahmadassaf.com' }).then(console.log);
// { language: 'French', linkId: '05d6c6c022a21e9bb169754b78c1e289' }
```

## Legacy plugins

| Plugin | Returns |
| --- | --- |
| `generateCleanId(...values)` | MD5 hex of the string arguments after removing punctuation and line breaks, trimming surrounding commas, dots and spaces, collapsing whitespace and lower-casing. Arrays are flattened one level |
| `generateIdForLinks(source, service)` | MD5 hex of the link after `cleanURI`, so `AHMADASSAF.com`, `http://ahmadassaf.com ` and `ahmadassaf.com` share one id |
| `getLanguageFromCode(code)` | English name for an ISO 639-1 code: `fr` → `French` |
| `generateIdFromLanguageCode(code)` | `generateId` of that language name, so `en` and `English` map to the same id |
| `generateFacebookImageLink(id)` | `https://graph.facebook.com/<id>/picture?type=large`. Facebook needs an access token for most profiles, so resolve the link rather than embedding it |

Each returns `null` for missing or invalid input. The ids are identical to 1.x, so stored keys stay valid.

For the other 24 plugins (strings, emails, URLs, ids, dates, countries, languages, collections) see the [json-ditto plugin reference](https://github.com/ahmadassaf/json-ditto/blob/main/ditto/plugins/README.md).

## Upgrading from 1.x

- Install `json-ditto` 2.x alongside: it is a peer dependency and provides the shared plugins.
- `generateFacebookImageLink` returns an `https://` URL and URL-encodes the id.
- The shared plugins carry json-ditto 2.0's fixes, for example `getCountryCode` and `getCountryName` return `null` for non-string input instead of throwing. See the [json-ditto changelog](https://github.com/ahmadassaf/json-ditto/blob/main/CHANGELOG.md).
- Node.js 20 or later.

## Development

```sh
npm install
npm test
npm run coverage     # 100% thresholds, enforced in CI
npm run test:types
npm run lint
```

Report vulnerabilities through the [json-ditto security policy](https://github.com/ahmadassaf/json-ditto/security/policy).

## License

[ISC](LICENSE)
