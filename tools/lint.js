'use strict';

const fs = require('fs');
const path = require('path');
const { Linter } = require('eslint');
const baseConfig = require('../eslint.config.js')[0];

const ROOT = path.join(__dirname, '..');
const APP_DIR = path.join(ROOT, 'src/app');
const linter = new Linter({ configType: 'flat' });

function verify(code, filename) {
  return linter.verify(code, baseConfig, { filename });
}

function lintApp(overrides) {
  const files = fs.readdirSync(APP_DIR).filter(f => f.endsWith('.js')).sort();
  const ranges = [];
  let code = "(function () {\n  'use strict';\n";
  for (const file of files) {
    const rel = 'src/app/' + file;
    const text = overrides && Object.prototype.hasOwnProperty.call(overrides, rel) ? overrides[rel] : fs.readFileSync(path.join(APP_DIR, file), 'utf8');
    const startLine = code.split('\n').length;
    ranges.push({ rel, startLine, endLine: startLine + text.split('\n').length - 1 });
    code += text;
    if (!text.endsWith('\n')) code += '\n';
  }
  code += '\n})();\n';
  return verify(code, 'src/app.js').map(msg => {
    const range = ranges.find(r => msg.line >= r.startLine && msg.line <= r.endLine);
    if (!range) return Object.assign({}, msg, { filePath: path.join(ROOT, 'src/app.js') });
    return Object.assign({}, msg, {
      filePath: path.join(ROOT, range.rel),
      line: msg.line - range.startLine + 1
    });
  });
}

function jsFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) return jsFiles(p);
    return entry.isFile() && entry.name.endsWith('.js') ? [p] : [];
  });
}

function lintProject() {
  const app = new Set(fs.readdirSync(APP_DIR).filter(f => f.endsWith('.js')).map(f => path.join(APP_DIR, f)));
  const files = [path.join(ROOT, 'build.js'), ...jsFiles(path.join(ROOT, 'src')), ...jsFiles(path.join(ROOT, 'tools')), ...jsFiles(path.join(ROOT, 'tests'))]
    .filter(file => !app.has(file));
  const messages = lintApp();
  for (const file of files) {
    for (const msg of verify(fs.readFileSync(file, 'utf8'), file)) messages.push(Object.assign({}, msg, { filePath: file }));
  }
  return messages;
}

function report(messages) {
  for (const msg of messages) {
    const file = path.relative(ROOT, msg.filePath).replace(/\\/g, '/');
    console.log(`${file}:${msg.line}:${msg.column} ${msg.severity === 2 ? 'erreur' : 'avertissement'} ${msg.message} (${msg.ruleId || 'syntaxe'})`);
  }
  const errors = messages.filter(m => m.severity === 2).length;
  const warnings = messages.filter(m => m.severity === 1).length;
  console.log(`Lint : ${errors} erreur(s), ${warnings} avertissement(s).`);
  return errors ? 1 : 0;
}

if (require.main === module) process.exitCode = report(lintProject());

module.exports = { lintApp, lintProject, report, verify };
