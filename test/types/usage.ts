// Compiled with `npm run test:types` (tsc --noEmit). Not executed.
import Ditto = require('json-ditto');
import plugins = require('ditto-plugins');

const id: string | null = plugins.generateCleanId('a', ['b']);
const name: string | null = plugins.getLanguageFromCode('fr');
new Ditto({ language: '@getLanguageFromCode(lang)' }, plugins);
void id; void name;
