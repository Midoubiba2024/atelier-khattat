// Tests de l'interface v5 : modèles, effets, cadres, motifs, formes, tashkīl, bibliothèque, créations, plein écran, exports
const { launch, BASE } = require('./env');
const fs = require('fs');
const OUT = 'out/v5';
fs.mkdirSync(OUT, { recursive: true });
module.exports = async function atelier(run) {
  const browser = await launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, acceptDownloads: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/favicon/.test(m.text()) && !/404/.test(m.text())) errors.push('console: ' + m.text()); });
  page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message + ' ' + (e.stack || '').split('\n').slice(1, 3).join(' ')));
  const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FAIL ') + msg); if (!c) errors.push('FAIL ' + msg); };
  await page.goto(BASE + 'index.html');
  await page.waitForSelector('#stage svg', { timeout: 20000 });
  await page.waitForFunction(() => !!window.ClipperLib, null, { timeout: 15000 });
  const svgLen = () => page.evaluate(() => (document.querySelector('#stage svg') || { outerHTML: '' }).outerHTML.length);
  const settle = (ms) => page.waitForTimeout(ms || 350);
  // zone de l'aperçu dans l'atelier (barre d'outils, panneau, puis la scène)
  const PV = { x: 500, y: 110, width: 930, height: 690 };
  const tool = id => page.click('#tool-' + id);

  await run({ page, ok, svgLen, settle, PV, tool, OUT, fs });
  console.log(errors.length ? '\nERREURS :\n' + errors.join('\n') : '\naucune erreur');
  await browser.close();
  process.exitCode = errors.length ? 1 : 0;
};
