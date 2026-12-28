'use strict';

const fs = require('fs');
const path = require('path');
const { lintApp } = require('../tools/lint');

const file = 'src/app/01-base.js';
const original = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const messages = lintApp({ [file]: 'variableInconnueDuTestDeLint;\n' + original });
const error = messages.find(m => m.ruleId === 'no-undef' && m.message.includes('variableInconnueDuTestDeLint'));
if (!error) throw new Error('La variable inconnue injectée n’a pas été détectée.');
if (!error.filePath.replace(/\\/g, '/').endsWith(file) || error.line !== 1) {
  throw new Error(`Ligne d’origine incorrecte : ${error.filePath}:${error.line}`);
}
console.log('lint.node.js : variable inconnue détectée à src/app/01-base.js:1');
