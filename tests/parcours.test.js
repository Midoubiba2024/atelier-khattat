'use strict';
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { inflateRawSync } = require('node:zlib');
const { launch, BASE } = require('./env');
const old = require('./parcours-764.json');

async function checkFilters(p, id) {
  const box = p.locator('#' + id);
  await box.locator('button').first().press('End');
  assert(await box.evaluate(e => {
    const buttons = [...e.children], last = buttons.at(-1), r = last.getBoundingClientRect();
    return new Set(buttons.map(b => b.offsetTop)).size === 1 && e.scrollLeft > 0 &&
      r.right <= e.getBoundingClientRect().right + 1 && document.activeElement === last &&
      last.getAttribute('aria-pressed') === 'true';
  }), id + ' sur une ligne, dernier filtre actif et visible');
  await p.keyboard.press('Home');
  assert(await box.evaluate(e => e.scrollLeft === 0 && e.firstElementChild.getAttribute('aria-pressed') === 'true'));
}

async function compatibility(p) {
  // Création et lien produits dans Chrome par la version 7.64 (92a0f15).
  await p.evaluate(async record => {
    const db = await new Promise(resolve => { indexedDB.open('khattat').onsuccess = e => resolve(e.target.result); });
    const tx = db.transaction('designs', 'readwrite');
    tx.objectStore('designs').put(record);
    await new Promise(resolve => { tx.oncomplete = resolve; });
    db.close();
  }, old.design);
  await p.reload();
  await p.waitForFunction(() => document.querySelector('#designsCount').textContent === '1');
  await p.click('#designsBtn');
  await p.click('#dgrid [data-a=open]');
  for (const source of ['création', 'lien']) {
    if (source === 'lien') {
      await p.fill('#txt', 'سلام');
      await p.waitForFunction(() => !document.querySelector('#stage svg[viewBox="0 0 722 258"]'));
      await p.goto(BASE + 'index.html' + new URL(old.link).hash);
    }
    const svg = await p.waitForSelector('#stage svg[viewBox="0 0 722 258"]');
    assert.equal(await p.inputValue('#txt'), JSON.parse(old.design.state).text);
    assert.equal(createHash('sha256').update(await svg.evaluate(e => e.outerHTML)).digest('hex'), old.svgHash, source + ' 7.64');
    console.log(source + ' 7.64, SVG identique');
  }
}

async function shortcut(p, metaKey = false) {
  return p.evaluate(meta => !document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {
    key: 's', ctrlKey: !meta, metaKey: meta, bubbles: true, cancelable: true
  })), metaKey);
}

(async () => {
  const browser = await launch(), errors = [];
  try {
    const p = await browser.newPage({ viewport: { width: 320, height: 640 }, reducedMotion: 'reduce' });
    p.on('pageerror', e => errors.push(e.message));
    p.setDefaultTimeout(10000);
    await p.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: async t => { window.link = t; } } }));
    await p.goto(BASE + 'index.html');
    await p.waitForSelector('#stage svg');
    const ids = selector => p.$$eval(selector, els => els.map(e => e.id.slice(5)));
    assert.deepEqual(await ids('#rail .rt'), ['texte', 'styles', 'modeles', 'couleurs', 'plus']);
    await p.click('#tool-plus');
    assert.deepEqual(await ids('#moreMenu .rt'), ['forme', 'effets', 'cadre', 'fond', 'format']);
    assert(await p.$$eval('.rt', buttons => buttons.every(b => b.offsetWidth >= 44 && b.offsetHeight >= 44)));
    await p.keyboard.press('Escape');
    assert(await p.evaluate(() => document.activeElement.id === 'tool-plus' && document.activeElement.getAttribute('aria-expanded') === 'false'));
    await p.keyboard.press('Enter');
    await p.click('#tool-forme');
    assert.equal(await p.getAttribute('#tool-plus', 'data-active'), 'true');
    assert(await p.isVisible('#pn-forme h2'));
    assert(await p.evaluate(() => {
      const q = s => document.querySelector(s), a = q('#mobileFont'), b = q('#mobileDims');
      return a.offsetWidth && a.offsetTop === b.offsetTop && a.textContent === q('#benchFont').textContent &&
        b.textContent.includes('×') && q('#meta').textContent.includes(b.textContent) &&
        q('#preview').offsetHeight >= innerHeight * .38 - 28 && q('.top').scrollWidth <= innerWidth;
    }));
    await p.getByRole('button', { name: 'Enregistrer dans Mes créations' }).click();
    await p.waitForFunction(() => document.querySelector('#workStateMobile').textContent === 'Enregistrée');
    await p.click('#tool-styles');
    await p.click('#activeStyleGo');
    await p.waitForFunction(() => {
      const card = document.activeElement.getBoundingClientRect();
      return document.activeElement.matches('.card[aria-pressed=true]') &&
        card.top >= document.querySelector('.active-style').getBoundingClientRect().bottom &&
        card.bottom <= document.querySelector('#panels').getBoundingClientRect().bottom;
    });
    await p.click('#tool-texte');
    console.log('1–3 · menu, dimensions et enregistrement à 320 px');
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.waitForFunction(() => document.querySelectorAll('#rail .rt').length === 9);
    await p.click('#tool-styles');
    assert.equal(await p.$eval('#panels', e => e.scrollTop), 0);
    await p.click('#activeStyleFav');
    assert.equal(await p.getAttribute('#grid .card[aria-pressed=true] + .fav', 'aria-pressed'), 'true');
    await checkFilters(p, 'filters');
    await p.fill('#q', 'zzzzzzz');
    await p.click('#activeStyleGo');
    assert(await p.evaluate(() => {
      const c = document.activeElement, r = c.getBoundingClientRect();
      return c.matches('.card[aria-pressed=true]') && r.bottom <= innerHeight && r.top >= document.querySelector('.active-style').getBoundingClientRect().bottom &&
        c.querySelector('.card-name').textContent === document.querySelector('#activeStyleName').textContent &&
        c.querySelector('.card-fam').textContent === document.querySelector('#activeStyleFam').textContent;
    }));
    await p.click('#tool-modeles');
    assert(await p.evaluate(() => !document.querySelector('#modelBlocks').open &&
      [...document.querySelectorAll('#mgrid .mc')].slice(0, 2).every(e => e.getBoundingClientRect().bottom < innerHeight)));
    await checkFilters(p, 'mdFilters');
    await p.click('#modelBlocks summary');
    await p.waitForFunction(() => JSON.parse(localStorage.getItem('khattat:v1'))?.mdOptionsOpen);
    assert.equal(await p.textContent('#workState'), 'Enregistrée');
    assert(await p.isDisabled('#undoBtn'));
    await p.reload();
    await p.waitForSelector('#variBtn');
    await p.click('#modelBlocks summary');
    assert.match(await p.textContent('.mc-import strong'), /couleurs/);
    await p.setInputFiles('.mc-import input', require('path').join(__dirname, 'fixtures', 'tableau-test.png'));
    await p.waitForSelector('#imApply:enabled');
    assert.match(await p.textContent('#imNote'), /Seules ses couleurs/);
    await p.click('#imClose');
    // Les couleurs d'une image ne changent ni la forme, ni le format, ni les effets.
    const saved = () => p.evaluate(() => JSON.parse(localStorage.getItem('khattat:v1')));
    await p.click('#mgrid .mc[data-id="' + await p.evaluate(() => {
      const c = [...document.querySelectorAll('#mgrid .mc')].find(e => e._m && e._m.look.shape && e._m.look.shape.type === 'circle');
      return c.dataset.id;
    }) + '"] .mc-apply');
    await p.waitForFunction(() => JSON.parse(localStorage.getItem('khattat:v1')).shape.type === 'circle');
    await p.waitForTimeout(800);
    const compo = await saved();
    await p.setInputFiles('.mc-import input', require('path').join(__dirname, 'fixtures', 'tableau-test.png'));
    await p.waitForSelector('#imApply:enabled');
    await p.click('#imApply');
    await p.waitForFunction(b => JSON.stringify(JSON.parse(localStorage.getItem('khattat:v1')).bg) !== b, JSON.stringify(compo.bg));
    const colored = await saved();
    for (const k of ['text', 'fontId', 'size', 'shape', 'format', 'fx', 'frame', 'pattern', 'stroke', 'shadow']) assert.deepEqual(colored[k], compo[k], k);
    await p.click('#undoBtn');
    await p.click('#undoBtn');
    console.log('4–7 · style, filtres, options persistantes et import local');
    await p.click('#tool-texte');
    await p.waitForFunction(() => document.querySelector('#workState').textContent === 'Enregistrée');
    assert(await p.isHidden('#tkLevels') && await p.isVisible('#tkToggle'));
    await p.click('#tkLevelsToggle');
    assert.equal(await p.locator('#tkLevels button:visible').count(), 8);
    await p.click('#tkLevelsToggle');
    await p.fill('#txt', 'سَلَام');
    await p.waitForSelector('#tkLevels');
    await p.fill('#txt', 'سلام');
    await p.waitForSelector('#tkLevels', { state: 'hidden' });
    await p.waitForFunction(() => document.querySelectorAll('#quickGrid svg').length === 6);
    const art = '#quickGrid .mc:first-child .mc-art svg';
    const before = await p.$eval(art, e => [...e.querySelectorAll('path')].map(path => path.getAttribute('d')).join('|'));
    const shortStage = await p.$eval('#stage svg', e => e.outerHTML);
    await p.fill('#txt', 'بسم الله الرحمن الرحيم');
    await p.waitForFunction(([s, value]) => [...document.querySelectorAll(s + ' path')].map(path => path.getAttribute('d')).join('|') !== value, [art, before]);
    // Les vignettes peuvent être redessinées avant la scène : attendre aussi la scène de la nouvelle phrase.
    await p.waitForFunction(s => { const svg = document.querySelector('#stage svg'); return svg && svg.outerHTML !== s; }, shortStage);
    const initial = await p.$eval('#stage svg', e => e.outerHTML);
    await p.click('#quickGrid [data-id=shamsa] button');
    await p.waitForFunction(s => document.querySelector('#stage svg')?.outerHTML !== s, initial);
    await p.waitForTimeout(600);
    await p.click('#undoBtn');
    await p.waitForFunction(s => document.querySelector('#stage svg')?.outerHTML === s, initial);
    await p.click('#quickModelsAll');
    assert(await p.isVisible('#pn-modeles'));
    console.log('8–9 · niveaux, six vignettes actualisées et annulation');
    assert.equal(await p.locator('#qdl button').count(), 1);
    await p.click('#qdlMore');
    assert(!(await shortcut(p)));
    for (const ext of ['png', 'pdf', 'svg', 'dxf']) {
      const [d] = await Promise.all([p.waitForEvent('download'), p.locator('.usage-choices button').nth(['png', 'pdf', 'svg', 'dxf'].indexOf(ext)).click()]);
      assert(d.suggestedFilename().endsWith('.' + ext) && !(await d.failure()));
    }
    await p.click('#shareLink');
    await p.waitForFunction(() => window.link);
    const code = new URL(await p.evaluate(() => window.link)).hash.split(':');
    const bytes = Buffer.from(code[1], 'base64url');
    assert(!('mdOptionsOpen' in JSON.parse(code[0].endsWith('1') ? inflateRawSync(bytes) : bytes)));
    await p.click('#exportClose');
    await p.click('#spLearn');
    assert(!(await shortcut(p)));
    await p.click('#spStudio');
    await p.click('#tool-texte');
    await p.focus('#txt');
    for (const meta of [false, true]) {
      await p.fill('#txt', meta ? 'قَلَم' : 'قلم');
      await p.waitForFunction(() => document.querySelector('#workState').textContent.startsWith('Modifiée'));
      assert(await shortcut(p, meta));
      await p.waitForFunction(() => document.querySelector('#workState').textContent === 'Enregistrée');
      await p.waitForFunction(n => document.querySelector('#designsCount').textContent === String(n), 2); // autre phrase : nouvelle création ; tashkīl seul : mise à jour
    }
    assert.equal(await p.textContent('#workState'), 'Enregistrée');
    await p.fill('#txt', 'سلام');
    await p.waitForFunction(() => document.querySelector('#workState').textContent.startsWith('Modifiée'));
    console.log('10–12 · quatre téléchargements, partage, Ctrl/Cmd+S et modification');

    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const legacy = await ctx.newPage();
    legacy.on('pageerror', e => errors.push(e.message));
    await legacy.goto(BASE + 'index.html');
    await legacy.waitForSelector('#stage svg');
    await compatibility(legacy);
    await ctx.close();
    await p.addInitScript(() => {
      for (const k of ['indexedDB', 'localStorage']) Object.defineProperty(window, k, { get() { throw new DOMException('Refus', 'SecurityError'); } });
    });
    await p.reload();
    await p.waitForSelector('#stage svg');
    await p.fill('#txt', 'نور');
    await p.waitForFunction(() => document.querySelector('#preview').getAttribute('aria-label').includes('نور'));
    await p.click('#saveBtn');
    await p.waitForFunction(() => document.querySelector('#toastStatus').textContent.includes('stockage indisponible'));
    await p.waitForFunction(() => document.querySelector('#workState').textContent === 'Brouillon non gardé sur cet appareil');
    assert.deepEqual(errors, []);
    console.log('Stockage refusé, aperçu fonctionnel et aucun faux succès');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
