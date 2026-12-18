# Changelog

## 2.0.0

- ditto-plugins now re-exports `json-ditto/plugins` (json-ditto 2.x, a peer dependency) and adds the five plugins json-ditto no longer ships: `generateCleanId`, `generateIdForLinks`, `getLanguageFromCode`, `generateIdFromLanguageCode` and `generateFacebookImageLink`. The two packages can no longer diverge.
- **Breaking:** `generateFacebookImageLink` returns `https://` URLs and URL-encodes the id.
- **Breaking:** Node.js 20 or later.
- Ids from `generateCleanId`, `generateIdForLinks` and `generateIdFromLanguageCode` are unchanged from 1.x: their 1.x tests, and the getLanguageFromCode tests, run unmodified.
- The shared plugins include json-ditto 2.0's fixes and drop the `joi` and `uuid` dependencies; ditto-plugins itself has no runtime dependencies.
- Removed `node_modules` from the repository; added a lockfile, TypeScript declarations, 100% coverage thresholds, GitHub Actions CI on Node.js 20/22/24, Dependabot and a release workflow with npm provenance.

## 1.0.0

Initial release: the plugin set extracted from json-ditto 1.2.
