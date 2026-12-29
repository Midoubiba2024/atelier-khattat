'use strict';
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { launch, BASE } = require('./env');
const old = require('./confort-865.json');

(async () => {
  const browser = await launch();
  try {
    const p = await browser.newPage({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark', reducedMotion: 'reduce' });
    p.setDefaultTimeout(7500);
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    const click = s => p.click(s);
    const svg = () => p.$eval('#stage svg', el => el.outerHTML);
    const saved = () => p.waitForFunction(() => document.querySelector('#workState').textContent === 'Enregistrée');
    const records = () => p.evaluate(async () => {
      const db = await new Promise(resolve => { indexedDB.open('khattat').onsuccess = e => resolve(e.target.result); });
      const q = db.transaction('designs').objectStore('designs').getAll();
      db.close();
      return new Promise(resolve => { q.onsuccess = () => resolve(q.result); });
    });
    await p.goto(BASE + 'index.html');
    await p.waitForSelector('#stage svg path');
    assert.equal(await p.locator('#fxCards svg').count(), 0);
    await click('#tool-effets');
    await p.waitForFunction(() => document.querySelectorAll('#fxCards svg').length === 9);
    const first = '#fxCards button:first-child', before = await svg();
    await click(first);
    await p.waitForFunction(s => document.querySelector('#stage svg').outerHTML !== s, before);
    await click('#undoBtn');
    await p.waitForFunction(s => document.querySelector('#stage svg').outerHTML === s, before);
    await click('#fxMoods summary');
    for (const card of await p.$$('#fxMoods button')) {
      await card.scrollIntoViewIfNeeded();
      await card.waitForSelector('svg');
    }
    assert.equal(await p.locator('#fxMoods svg').count(), await p.locator('#moods button').count());
    await click('#tool-styles');
    assert(await p.isHidden('#recent'));
    assert.equal(await p.textContent('#styleCount'), '195 styles, 93 familles');
    await p.fill('#q', 'amiri gras');
    const sel = '[aria-label="Variante de Amiri"]';
    assert.equal(await p.inputValue(sel), 'amiri-bold');
    await p.focus(sel);
    await p.keyboard.press('End');
    await p.waitForSelector('.card[data-id=amiri-bolditalic][aria-pressed=true]');
    await click('#activeStyleFav');
    await click('#filters [data-fam=fav]');
    assert.equal(await p.inputValue(sel), 'amiri-bolditalic');
    await click('#activeStyleGo');
    assert.equal(await p.evaluate(() => document.activeElement.dataset.id), 'amiri-bolditalic');
    await p.evaluate(() => [...document.querySelectorAll('#grid .card[data-id]')].slice(0, 10).forEach(b => b.click()));
    await click('#recent button');
    const ids = await p.$$eval('#recent button', bs => bs.map(b => b.dataset.id));
    assert.equal(new Set(ids).size, 8);
    await click('#tool-texte');
    assert(await p.isHidden('#latin'));
    await p.fill('#txt', 'اب');
    await p.press('#txt', 'Home');
    await p.$eval('#txt', e => { e.setSelectionRange(1, 1); e.dispatchEvent(new Event('select')); });
    await click('#phonetic summary');
    for (const [latin, arabic] of Object.entries({ salam: 'السلام عليكم', bismillah: 'بسم الله الرحمن الرحيم', alhamdulillah: 'الحمد لله', mashallah: 'ما شاء الله', 379: 'عحق' })) {
      await p.fill('#latin', latin);
      assert((await p.textContent('#suggestions')).includes(arabic));
      assert.equal(await p.inputValue('#txt'), 'اب');
    }
    await p.fill('#latin', '379');
    await click('#suggestions button');
    assert.equal(await p.inputValue('#txt'), 'اعحقب');
    await p.waitForFunction(() => document.querySelector('#preview').getAttribute('aria-label').includes('اعحقب'));
    const art = await svg();
    await p.selectOption('#appearance', 'light');
    assert.equal(await svg(), art);
    await p.waitForTimeout(400);
    await p.reload();
    await p.waitForSelector('#stage svg path');
    assert.equal(await p.inputValue('#appearance'), 'light');
    assert.deepEqual(await p.$$eval('#recent button', bs => bs.map(b => b.dataset.id)), ids);
    const scheme = () => p.evaluate(() => getComputedStyle(document.documentElement).colorScheme);
    assert.equal(await scheme(), 'light');
    await p.selectOption('#appearance', 'auto');
    assert.equal(await scheme(), 'dark');
    await p.evaluate(() => { document.documentElement.dataset.theme = 'light'; });
    assert.equal(await scheme(), 'light');
    console.log('Effets, variantes, favoris, saisie, thème et récents vérifiés');
    await p.evaluate(async d => {
      const db = await new Promise(resolve => { indexedDB.open('khattat').onsuccess = e => resolve(e.target.result); });
      const tx = db.transaction('designs', 'readwrite');
      tx.objectStore('designs').add(d);
      await new Promise(resolve => { tx.oncomplete = resolve; });
      db.close();
    }, old.design);
    await p.reload();
    await p.waitForSelector('#designsCount:not(:empty)');
    await click('#designsBtn');
    await click('[data-a=open]');
    await p.waitForFunction(() => document.querySelector('#activeStyleName').textContent === 'Amiri Gras');
    await p.waitForTimeout(450);
    assert.equal(createHash('sha256').update(await svg()).digest('hex'), old.hash);
    await p.fill('#txt', 'نور');
    await click('#saveBtn');
    await saved();
    const [rec] = await records();
    assert.equal(rec.name, old.design.name);
    assert.equal(JSON.parse(rec.state).text, 'نور');
    assert(!/openId|appearance|recent/.test(rec.state));
    await p.reload();
    await saved();
    await p.fill('#txt', 'قلم');
    await p.keyboard.press('Control+s');
    await saved();
    assert.equal((await records()).length, 1);
    await click('#designsBtn');
    await p.fill('#dname', 'Copie');
    await click('#saveCopy');
    await p.waitForSelector('#dgrid .dcard:nth-child(2)');
    await click('#designsClose');
    await p.evaluate(() => {
      const put = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function (...args) {
        if (this.name === 'designs') { this.transaction.abort(); IDBObjectStore.prototype.put = put; return; }
        return put.apply(this, args);
      };
    });
    await p.fill('#txt', 'حب');
    await click('#saveBtn');
    await p.waitForFunction(() => document.querySelector('#toastStatus').textContent.includes('stockage indisponible'));
    assert.equal(JSON.parse((await records()).find(r => r.name === 'Copie').state).text, 'قلم');
    await click('#designsBtn');
    await click('#dgrid [data-a=del]'); await click('#dgrid [data-a=del]');
    await p.waitForFunction(() => document.querySelectorAll('.dcard').length === 1);
    await click('#designsClose');
    await click('#saveBtn'); await saved();
    assert.equal((await records()).length, 2);
    // Suppression concurrente, sans passer par l’interface de cet onglet.
    const removed = (await records()).find(r => r.id !== old.design.id).id;
    await p.evaluate(async id => {
      const db = await new Promise(resolve => { indexedDB.open('khattat').onsuccess = e => resolve(e.target.result); });
      const tx = db.transaction('designs', 'readwrite');
      tx.objectStore('designs').delete(id);
      await new Promise(resolve => { tx.oncomplete = resolve; });
      db.close();
    }, removed);
    await p.fill('#txt', 'ورد');
    await p.waitForFunction(() => document.querySelector('#workState').textContent.startsWith('Modifiée'));
    await click('#saveBtn'); await saved();
    const recreated = await records();
    assert.equal(recreated.length, 2);
    assert(!recreated.some(r => r.id === removed));
    assert(recreated.some(r => JSON.parse(r.state).text === 'ورد'));
    const code = 'KHATTAT0:' + Buffer.from(old.design.state).toString('base64url');
    for (const source of ['code', 'lien']) {
      await p.fill('#txt', 'س');
      if (source === 'code') await p.$eval('#dcodeIn', (e, v) => { e.value = v; e.dispatchEvent(new Event('input')); }, code);
      else await p.goto(BASE + 'index.html#' + code);
      await p.waitForFunction(() => document.querySelector('#txt').value === 'السلام عليكم');
      assert.equal(await p.getAttribute('#grid .card[aria-pressed=true]', 'data-id'), 'amiri-bold');
      await click('#saveBtn'); await saved();
      assert.equal((await records()).length, source === 'code' ? 3 : 4);
    }
    await p.setViewportSize({ width: 320, height: 680 });
    await click('#tool-modeles');
    await p.waitForSelector('#mgrid .mc');
    assert(await p.evaluate(() => document.querySelector('#rail').getBoundingClientRect().top - document.querySelector('#mgrid .mc').getBoundingClientRect().top > 50));
    await click('#tool-plus');
    assert.equal(await p.$$eval('#rail button', bs => bs.filter(b => getComputedStyle(b).backgroundColor === getComputedStyle(bs.at(-1)).backgroundColor).length), 1);
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(errors, []);
    console.log('Création 8.65, mises à jour, copie, échec, suppression, code, lien et téléphone vérifiés');
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
