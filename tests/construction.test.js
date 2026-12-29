'use strict';
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { assemble, styles } = require('../build');
const { ROOT, launch, BASE } = require('./env');

(async () => {
  const cssDir = path.join(ROOT, 'src/css');
  const order = ['jetons', 'structure', 'texte', 'galeries', 'atelier', 'fenetres',
    'apprendre', 'documents', 'export-visionneuse', 'telephone', 'parcours'];
  assert.deepEqual(styles, order);
  assert.deepEqual(fs.readdirSync(cssDir).filter(f => f.endsWith('.css')).sort(), order.map(n => n + '.css').sort());
  const css = order.map(n => fs.readFileSync(path.join(cssDir, n + '.css'), 'utf8').replace(/\r\n?/g, '\n')).join('');
  const dev = assemble(true), prod = assemble();
  assert(dev.artifact.includes('<style>\n' + css + '</style>'));
  assert(dev.site.includes('// ===== 14-start.js'));
  const minCss = require('esbuild').transformSync(css, {
    loader: 'css', minify: true, legalComments: 'inline', charset: 'utf8',
    target: ['es2018', 'chrome80', 'firefox78', 'safari13']
  }).code;
  assert(prod.artifact.includes('<style>\n' + minCss + '</style>'));
  assert.deepEqual(assemble(), prod);
  assert(prod.site.length < dev.site.length && !prod.site.includes('// ===== 14-start.js'));
  assert.equal(prod.site, fs.readFileSync(path.join(ROOT, 'site/index.html'), 'utf8'));
  const browser = await launch();
  try {
    const page = await browser.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route(BASE + 'index.html', route => route.fulfill({ contentType: 'text/html; charset=utf-8', body: prod.site }));
    await page.goto(BASE + 'index.html');
    await page.waitForSelector('#stage svg path');
    assert(await page.evaluate(() => window.Khatt && typeof window.KhattExport.sceneToSVG === 'function'));
    assert.deepEqual(errors, []);
    console.log('CSS complet et ordonné, construction reproductible, démarrage minifié réussi.');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
