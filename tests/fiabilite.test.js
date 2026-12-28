// Tests du lot 1 « Fiabilité »
'use strict';
const { launch, BASE, out } = require('./env');
const path = require('path');

const FAIL = [];
function ok(cond, msg) { if (cond) console.log('  OK ' + msg); else { console.log('  FAIL ' + msg); FAIL.push(msg); } }
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');

async function idbState(page) {
  return page.evaluate(async () => {
    const db = await new Promise((resolve, reject) => {
      const req = indexedDB.open('khattat');
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    const get = (store, id) => new Promise((resolve, reject) => {
      const req = db.transaction(store, 'readonly').objectStore(store).get(id);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    const design = await get('designs', 'creation-v2');
    const bg = await get('state', 'khattat:bg');
    const result = { version: db.version, stores: Array.from(db.objectStoreNames), design: !!design, bg: !!(bg && bg.blob) };
    db.close();
    return result;
  });
}
async function uploadPhoto(page) {
  await page.click('#tool-fond');
  await page.locator('#bgFile').setInputFiles({ name: 'fond-test.png', mimeType: 'image/png', buffer: PNG });
  await page.waitForSelector('#stage svg image', { timeout: 15000 });
  await page.waitForFunction(() => {
    try { return JSON.parse(localStorage.getItem('khattat:v1') || '{}').bg.type === 'image'; } catch (e) { return false; }
  });
}
async function exportPng(page) {
  await page.click('#dlOpen');
  await page.waitForSelector('#exportDlg[open]');
  const downloaded = page.waitForEvent('download', { timeout: 30000 });
  await page.click('#exportDlg [data-x="png"]');
  const download = await downloaded;
  await page.evaluate(() => document.getElementById('exportDlg').close());
  return download;
}
function rgb(color) {
  const m = String(color).match(/[\d.]+/g);
  if (!m || m.length < 3) throw new Error('Couleur non mesurable : ' + color);
  return m.slice(0, 3).map(Number);
}
function luminance(color) {
  const c = rgb(color).map(v => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
async function contrastSamples(page, theme) {
  await page.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
  return page.evaluate(() => {
    function background(el) {
      for (let node = el; node; node = node.parentElement) {
        const c = getComputedStyle(node).backgroundColor;
        if (c && c !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(c)) return c;
      }
      return getComputedStyle(document.body).backgroundColor;
    }
    function sample(name, selector, property) {
      const el = document.querySelector(selector);
      if (!el) return { name, missing: true };
      const css = getComputedStyle(el);
      return { name, fg: css[property || 'color'], bg: background(el) };
    }
    const out = [
      sample('version', '.ver'),
      sample('vignette choisie', '.sthumb[aria-pressed="true"]'),
      sample('flèche de direction', '.garrow')
    ];
    for (const name of ['Lapis', 'Émeraude', 'Feu', 'Océan', 'Néon', 'Arc-en-ciel', 'Argent']) {
      const el = Array.from(document.querySelectorAll('#rowInkGrad .gp-name')).find(n => n.textContent === name);
      out.push(el ? { name: 'dégradé ' + name, fg: getComputedStyle(el).color, bg: background(el) } : { name: 'dégradé ' + name, missing: true });
    }
    out.push(sample('figure Mesurer', '#lnMeasure svg text', 'fill'));
    return out;
  });
}
function checkContrasts(samples, theme) {
  for (const s of samples) {
    const ratio = s.missing ? 0 : contrast(s.fg, s.bg);
    ok(!s.missing && ratio >= 4.5, `${s.name} ${theme} : ${ratio.toFixed(2)}:1`);
  }
}
async function checkStudioLayout(page, width) {
  await page.setViewportSize({ width, height: 900 });
  if (width <= 639) await page.click('#tool-plus');
  await page.click('#tool-fond');
  const info = await page.evaluate(() => {
    const seg = document.getElementById('bgType');
    const buttons = Array.from(seg.children);
    const pv = document.getElementById('pvDl'), dl = document.getElementById('dlOpen');
    return {
      count: buttons.length,
      fits: seg.scrollWidth <= seg.clientWidth,
      labelsFit: buttons.every(b => b.scrollWidth <= b.clientWidth),
      oneLine: buttons.every(b => b.getBoundingClientRect().top === buttons[0].getBoundingClientRect().top),
      pvHidden: pv.getBoundingClientRect().width === 0 && pv.getBoundingClientRect().height === 0,
      dlVisible: dl.getBoundingClientRect().width > 0 && dl.getBoundingClientRect().height > 0,
      aria: dl.getAttribute('aria-label')
    };
  });
  ok(info.count === 4 && info.fits && info.labelsFit && info.oneLine, `sélecteur Fond complet sur une ligne à ${width} px`);
  ok(info.pvHidden && info.dlVisible, `une seule icône Télécharger à ${width} px`);
  ok(info.aria === 'Télécharger', `nom accessible de #dlOpen à ${width} px`);

  if (width <= 639) await page.selectOption('#spaceSel', 'learn');
  else await page.click('#spLearn');
  const hidden = await page.evaluate(() => ['undoBtn', 'redoBtn', 'saveBtn', 'dlOpen'].every(id => {
    const r = document.getElementById(id).getBoundingClientRect();
    return r.width === 0 && r.height === 0;
  }));
  ok(hidden, `actions de l’atelier masquées dans Apprendre à ${width} px`);
  if (width <= 639) await page.selectOption('#spaceSel', 'studio');
  else await page.click('#spStudio');
}

(async () => {
  const browser = await launch();
  const errors = [];
  try {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/index.html', route => route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Préparation v2</title>' }));
    await page.goto(BASE + 'index.html');
    await page.evaluate(async () => {
      const db = await new Promise((resolve, reject) => {
        const req = indexedDB.open('khattat', 2);
        req.onupgradeneeded = () => {
          for (const name of ['fonts', 'designs', 'models']) req.result.createObjectStore(name, { keyPath: 'id' });
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
      await new Promise((resolve, reject) => {
        const tx = db.transaction('designs', 'readwrite');
        tx.objectStore('designs').put({ id: 'creation-v2', name: 'Création conservée', date: 1, state: '{}' });
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    });
    await page.unroute('**/index.html');
    await page.goto(BASE + 'index.html', { waitUntil: 'networkidle' });
    await page.waitForSelector('#stage svg');
    const migrated = await idbState(page);
    ok(migrated.version === 3 && ['fonts', 'designs', 'models', 'state'].every(s => migrated.stores.includes(s)), 'base v2 migrée en v3 avec le magasin state');
    ok(migrated.design, 'création de la base v2 conservée après migration');

    await uploadPhoto(page);
    await page.waitForFunction(async () => {
      const db = await new Promise(resolve => { const req = indexedDB.open('khattat'); req.onsuccess = () => resolve(req.result); });
      const rec = await new Promise(resolve => { const req = db.transaction('state', 'readonly').objectStore('state').get('khattat:bg'); req.onsuccess = () => resolve(req.result); });
      db.close();
      return !!(rec && rec.blob);
    });
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('#stage svg image', { timeout: 15000 });
    ok(true, 'photo restaurée au rechargement après migration v2');

    const saved = await page.evaluate(() => localStorage.getItem('khattat:v1'));
    const code = 'KHATTAT0:' + Buffer.from(saved, 'utf8').toString('base64url');
    await page.goto(BASE + 'index.html#' + code, { waitUntil: 'networkidle' });
    await page.waitForSelector('#stage svg');
    await page.waitForFunction(() => !document.querySelector('#stage svg image'));
    const shared = await idbState(page);
    ok(!shared.bg, 'lien partagé ouvert dans le même contexte sans reprendre la photo');
    await page.click('#undoBtn');
    await sleep(600);
    const undoShare = await page.evaluate(() => ({ type: JSON.parse(localStorage.getItem('khattat:v1')).bg.type, image: !!document.querySelector('#stage svg image') }));
    ok(undoShare.type !== 'image' && !undoShare.image, 'Annuler après import ne produit pas un fond image vide');
    const download = await exportPng(page);
    ok(download.suggestedFilename().endsWith('.png'), 'export PNG réussi après import puis Annuler');

    await uploadPhoto(page);
    await page.click('#bgType button[data-v="none"]');
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('khattat:v1')).bg.type === 'none');
    const removed = await idbState(page);
    ok(!removed.bg, 'retirer la photo efface son enregistrement IndexedDB');
    await page.click('#undoBtn');
    await sleep(600);
    const undoRemove = await page.evaluate(() => ({ type: JSON.parse(localStorage.getItem('khattat:v1')).bg.type, image: !!document.querySelector('#stage svg image') }));
    ok(undoRemove.type !== 'image' && !undoRemove.image, 'Annuler après retrait ne produit pas un fond image vide');
    const downloadAfterRemove = await exportPng(page);
    ok(downloadAfterRemove.suggestedFilename().endsWith('.png'), 'export PNG réussi après retrait puis Annuler');
    await ctx.close();

    const visualCtx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, colorScheme: 'dark', acceptDownloads: true });
    const visual = await visualCtx.newPage();
    visual.on('pageerror', e => errors.push(e.message));
    await visual.goto(BASE + 'index.html', { waitUntil: 'networkidle' });
    await visual.waitForSelector('#stage svg');
    await visual.click('#spLearn');
    await visual.click('#lt-etude');
    await visual.waitForSelector('#lnMeasure svg text');
    checkContrasts(await contrastSamples(visual, 'dark'), 'sombre');
    checkContrasts(await contrastSamples(visual, 'light'), 'clair');
    const brand = await visual.evaluate(() => {
      const root = document.documentElement;
      root.dataset.theme = 'light';
      const light = getComputedStyle(root).getPropertyValue('--gold').trim();
      root.dataset.theme = 'dark';
      const dark = getComputedStyle(root).getPropertyValue('--gold').trim();
      return { light, dark };
    });
    ok(brand.light.toUpperCase() === '#94701C' && brand.dark.toUpperCase() === '#DDB75E', 'couleurs de marque claires et sombres restaurées');

    await visual.click('#spStudio');
    const ui = await visual.evaluate(() => ({
      rowAlign: getComputedStyle(document.querySelector('.row')).alignItems,
      artShadow: getComputedStyle(document.querySelector('#stage > svg')).boxShadow,
      previewShadow: getComputedStyle(document.querySelector('.preview')).boxShadow,
      benchShadow: getComputedStyle(document.querySelector('.bench.stagearea')).boxShadow,
      words: document.querySelector('#patThumbs [data-v="words"] .ico').innerHTML,
      circles: document.querySelector('#patThumbs [data-v="circles"] .ico').innerHTML,
      tkBdi: document.querySelector('#tkLbl bdi') && document.querySelector('#tkLbl bdi').textContent,
      filterBdi: document.querySelector('#filters [data-fam="naskh"] bdi') && document.querySelector('#filters [data-fam="naskh"] bdi').textContent,
      emptyStatus: document.querySelectorAll('#pn-texte > p.tk-status:not(#tkStatus)').length,
      testGlobal: typeof window.__lastCreationCode
    }));
    ok(ui.rowAlign === 'center', 'alignement vertical des curseurs rétabli');
    ok(ui.artShadow !== 'none' && ui.previewShadow === 'none' && ui.benchShadow === 'none', 'contour discret limité au SVG de l’œuvre');
    ok(!ui.words.includes('M6.5 17.5l11-11') && ui.words.includes('path'), 'vraie icône pour Écriture répétée');
    ok(ui.circles.includes('circle') && ui.circles.includes('currentColor'), 'vignette Cercles lisible avec la couleur courante');
    ok(ui.tkBdi === 'التشكيل' && ui.filterBdi === 'النسخ', 'bdi sur Tashkīl et le filtre Naskh');
    ok(ui.emptyStatus === 0, 'aucun paragraphe tk-status vide ajouté');
    ok(ui.testGlobal === 'undefined', 'aucune variable __lastCreationCode dans l’application');

    await checkStudioLayout(visual, 1440);
    await checkStudioLayout(visual, 390);

    const status = await visual.evaluate(() => {
      const el = document.getElementById('toastStatus');
      return { role: el.getAttribute('role'), outside: !el.closest('dialog') };
    });
    ok(status.role === 'status' && status.outside, 'région toastStatus toujours présente hors des boîtes de dialogue');
    await visual.setViewportSize({ width: 1440, height: 1000 });
    await visual.click('#saveBtn');
    await visual.waitForFunction(() => document.getElementById('toastStatus').textContent.includes('enregistrée'));
    ok(true, 'toastStatus contient le message après Enregistrer');

    await visual.evaluate(() => { document.getElementById('toastStatus').textContent = ''; });
    const visualDownload = exportPng(visual);
    const dl = await visualDownload;
    const announcements = await visual.evaluate(() => ({
      inside: document.querySelectorAll('#exportDlg [role="status"]').length,
      dialogText: document.getElementById('status').textContent,
      globalText: document.getElementById('toastStatus').textContent
    }));
    ok(dl.suggestedFilename().endsWith('.png') && announcements.dialogText.includes('téléchargé'), 'message de téléchargement présent dans la boîte d’export');
    ok(announcements.inside === 1 && announcements.globalText === '', 'aucune double annonce pendant l’export');

    await visual.screenshot({ path: path.join(out('fiabilite'), 'capture.png'), fullPage: false });
    await visualCtx.close();
    ok(errors.length === 0, 'aucune erreur JavaScript pendant les parcours' + (errors.length ? ' : ' + errors.join(' | ') : ''));
  } finally {
    await browser.close();
  }
  if (FAIL.length) { console.log('\nÉCHECS : ' + FAIL.join(', ')); process.exit(1); }
  console.log('fiabilite.test.js : OK');
})().catch(e => { console.error('ERREUR', e); process.exit(1); });
