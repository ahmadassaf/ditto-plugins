'use strict';

const assert = require('assert');
const Ditto = require('json-ditto');
const shared = require('json-ditto/plugins');

const plugins = require('../index');

const LEGACY = ['generateCleanId', 'generateFacebookImageLink', 'generateIdForLinks', 'generateIdFromLanguageCode', 'getLanguageFromCode'];

describe('ditto-plugins package', function () {

    it('re-exports every json-ditto plugin unchanged', function () {
        for (const [name, plugin] of Object.entries(shared)) {
            assert.strictEqual(plugins[name], plugin, name);
        }
    });

    it('adds the five legacy plugins and nothing else', function () {
        const extra = Object.keys(plugins).filter(name => !Object.hasOwn(shared, name)).sort();
        assert.deepStrictEqual(extra, [...LEGACY].sort());
    });

    it('is frozen so callers cannot change the shared set', function () {
        assert.ok(Object.isFrozen(plugins));
    });

    it('works as a json-ditto plugin set', async function () {
        const result = await new Ditto({
            language: '@getLanguageFromCode(lang)',
            languageId: '@generateIdFromLanguageCode(lang)',
            linkId: '@generateIdForLinks(url)',
            email: '@cleanEmail(email)'
        }, plugins).unify({ lang: 'fr', url: 'ahmadassaf.com', email: ' A@B.COM ' });

        assert.deepStrictEqual(result, {
            language: 'French',
            languageId: shared.generateId('French'),
            linkId: '05d6c6c022a21e9bb169754b78c1e289',
            email: 'a@b.com'
        });
    });
});
