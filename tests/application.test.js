'use strict';
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { launch, BASE, ROOT } = require('./env');

(async () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'site/manifest.webmanifest'), 'utf8'));
  const versions = require('../versions.json');
  assert.equal(manifest.name, 'Atelier Khattat — Calligraphie arabe');
  assert.equal(manifest.short_name, 'Khattat');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.deepEqual(manifest.icons.map(icon => icon.sizes), ['192x192', '512x512', '512x512']);
  for (const icon of manifest.icons.concat([{ src: 'icons/apple-touch-icon.png', sizes: '180x180' }])) {
    const png = fs.readFileSync(path.join(ROOT, 'site', icon.src));
    assert.equal(png.toString('ascii', 1, 4), 'PNG');
    assert.equal(png.readUInt32BE(16), parseInt(icon.sizes, 10));
    assert.equal(png.readUInt32BE(20), parseInt(icon.sizes.split('x')[1], 10));
  }
  const sw = fs.readFileSync(path.join(ROOT, 'site/sw.js'), 'utf8');
  assert(sw.includes('khattat-' + versions[0].v));
  const fontCount = fs.readdirSync(path.join(ROOT, 'site/fonts')).filter(file => file.endsWith('.ttf')).length;

  const browser = await launch();
  try {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(BASE + 'index.html');
    await page.waitForSelector('#stage svg path');
    await page.evaluate(() => navigator.serviceWorker.ready);
    assert.equal(await page.evaluate(() => navigator.serviceWorker.controller?.scriptURL.endsWith('/sw.js')), true);

    await page.selectOption('#spaceSel', 'install');
    assert.equal(await page.$eval('#installDlg', dialog => dialog.open), true);
    await page.evaluate(() => {
      const event = new Event('beforeinstallprompt', { cancelable: true });
      event.prompt = () => Promise.resolve();
      event.userChoice = Promise.resolve({ outcome: 'accepted', platform: 'web' });
      window.dispatchEvent(event);
    });
    assert.equal(await page.isVisible('#installNow'), true);
    await page.click('#installNow');
    await page.waitForFunction(() => document.querySelector('#offlineState').textContent.includes('Tous les styles sont prêts'), null, { timeout: 60000 });
    const cachedFonts = await page.evaluate(async () => {
      const names = await caches.keys();
      const cache = await caches.open(names.find(name => name.startsWith('khattat-')));
      return (await cache.keys()).filter(request => request.url.endsWith('.ttf')).length;
    });
    assert.equal(cachedFonts, fontCount);

    await ctx.setOffline(true);
    await page.reload();
    await page.waitForSelector('#stage svg path');
    assert.equal(await page.textContent('#verNum'), 'Version ' + versions[0].v);
    await page.click('#tool-styles');
    await page.fill('#q', 'amiri gras');
    await page.click('#grid .card[data-id="amiri-bold"]');
    await page.waitForFunction(() => document.querySelector('#benchFont').textContent === 'Amiri Gras');
    assert.deepEqual(errors, []);
    console.log('Manifeste, icônes, installation et ' + cachedFonts + ' polices hors connexion vérifiés.');
    await ctx.close();

    const ios = await browser.newContext({
      viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1'
    });
    const iphone = await ios.newPage();
    await iphone.goto(BASE + 'index.html');
    await iphone.selectOption('#spaceSel', 'install');
    assert((await iphone.textContent('#installHelp')).includes('Partager'));
    assert((await iphone.textContent('#installHelp')).includes('Ajouter à l’écran d’accueil'));
    await ios.close();
    console.log('Instructions iPhone vérifiées.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
