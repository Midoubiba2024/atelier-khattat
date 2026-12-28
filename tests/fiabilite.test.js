// Tests du lot 1 « Fiabilité »
'use strict';
const { launch, BASE, out } = require('./env');
const fs = require('fs');
const path = require('path');
const os = require('os');

const FAIL = [];
function ok(cond, msg) { if (cond) console.log('  OK ' + msg); else { console.log('  FAIL ' + msg); FAIL.push(msg); } }

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

const TMP_PNG = path.join(os.tmpdir(), 'khattat-test-bg.png');
const PNG_B64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

(async () => {
  fs.writeFileSync(TMP_PNG, Buffer.from(PNG_B64, 'base64'));

  const browser = await launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page = await ctx.newPage();
  await page.goto(BASE + 'index.html', { waitUntil: 'networkidle' });
  await page.waitForSelector('#stage svg', { timeout: 30000 });

  const click = sel => page.click(sel).then(() => sleep(150));
  const hasImg = () => page.evaluate(() => !!document.querySelector('#stage svg image'));

  // 4. Photo de fond du brouillon
  await click('#tool-fond');
  await page.locator('#bgFile').setInputFiles(TMP_PNG);
  await page.waitForFunction(() => {
    try { const bg = JSON.parse(localStorage.getItem('khattat:v1') || '{}').bg; return bg && bg.type === 'image'; }
    catch (e) { return false; }
  }, null, { timeout: 8000 });
  await sleep(400);
  ok(await hasImg(), 'image de fond appliquée');

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForSelector('#stage svg', { timeout: 30000 });
  const afterReload = await hasImg();
  ok(afterReload, 'photo de fond restaurée au rechargement');

  // Lien partagé : pas de photo
  // Ouvrir "Mes créations" pour obtenir le code de la création actuelle
  await page.evaluate(() => {
    const d = document.getElementById('designs');
    if (d && typeof d.showModal === 'function') d.showModal();
  });
  await page.waitForSelector('#designs[open]');
  const codeBtn = await page.locator('#dcodeCopy');
  await codeBtn.evaluateHandle(e => e.scrollIntoView());
  await codeBtn.click();
  await sleep(300);
  const hash = await page.evaluate(() => {
    const out = document.getElementById('dcodeOut');
    return (out && out.value) ? out.value : window.__lastCreationCode || location.hash.slice(1);
  });
  await page.evaluate(() => { const d = document.getElementById('designs'); if (d && typeof d.close === 'function') d.close(); });
  const ctx2 = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  const page2 = await ctx2.newPage();
  await page2.goto(BASE + 'index.html#' + (hash || ''), { waitUntil: 'networkidle' });
  await page2.waitForSelector('#stage svg', { timeout: 30000 });
  const other = await page2.evaluate(() => ({
    bgType: (() => { try { return JSON.parse(localStorage.getItem('khattat:v1') || '{}').bg.type; } catch (e) { return null; } })(),
    hasImage: !!document.querySelector('#stage svg image')
  }));
  // L'import depuis un hash efface la photo du brouillon
  ok(!other.hasImage || other.bgType !== 'image', 'lien partagé n\'emporte pas la photo du brouillon');
  await page2.close();
  await ctx2.close();

  // Retirer la photo
  await click('#tool-fond');
  await page.click('#bgType button[data-v="none"]');
  await sleep(500);
  const removed = await page.evaluate(() => {
    try { const bg = JSON.parse(localStorage.getItem('khattat:v1') || '{}').bg; return bg ? bg.type : null; }
    catch (e) { return null; }
  });
  ok(removed !== 'image', 'photo retirée du stockage');

  // 5. Notifications annoncées
  const toastStatus = await page.evaluate(() => {
    const el = document.getElementById('toastStatus');
    return el && el.getAttribute('role') === 'status';
  });
  ok(toastStatus, 'region role=status présente');
  await click('#dlOpen');
  await page.waitForSelector('#exportDlg');
  const countInDlg = await page.evaluate(() => document.querySelectorAll('#exportDlg [role="status"]').length);
  await page.evaluate(() => { const d = document.getElementById('exportDlg'); if (d && d.open) d.close(); });
  ok(countInDlg === 1, 'une seule region role=status dans la boîte d\'export');

  // 6. aria-label de #dlOpen
  const ariaLabel = await page.evaluate(() => document.getElementById('dlOpen').getAttribute('aria-label'));
  ok(ariaLabel && ariaLabel.includes('Télécharger'), '#dlOpen a un aria-label explicite');

  // 7. #pvDl masqué sur ordinateur
  const pvDlDisplay = await page.evaluate(() => getComputedStyle(document.getElementById('pvDl')).display);
  ok(pvDlDisplay === 'none', '#pvDl masqué sur ordinateur');

  // 8. Contrastes : region ver et .garrow lisibles (variables CSS)
  const vars = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    return { ver: cs.getPropertyValue('--gold').trim(), garrowInk: cs.getPropertyValue('--bench-ink').trim(), garrowBg: cs.getPropertyValue('--bench-2').trim(), sthumbSelText: cs.getPropertyValue('--bench-gold').trim(), sthumbSelBg: cs.getPropertyValue('--bench-2').trim() };
  });
  function lum(hex) {
    const [r, g, b] = [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
    const a = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
    const bg = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
    const c = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);
    return 0.2126 * a + 0.7152 * bg + 0.0722 * c;
  }
  function c(a, b) { return (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05); }
  ok(c(vars.ver.replace('#', ''), 'F7F6F2') >= 4.5, 'contraste version clair ; gold sur papier ≥ 4,5:1');
  ok(c(vars.garrowInk.replace('#', ''), vars.garrowBg.replace('#', '')) >= 4.5, 'contraste .garrow ≥ 4,5:1');
  ok(c(vars.sthumbSelText.replace('#', ''), vars.sthumbSelBg.replace('#', '')) >= 4.5, 'contraste .sthumb sélectionnée ≥ 4,5:1');

  // 9. Vignette Écriture répétée
  await click('#tool-fond');
  await page.waitForSelector('#patThumbs');
  const wordsIcon = await page.evaluate(() => { const b = document.querySelector('#patThumbs button[data-v="words"] .ico'); return b ? b.innerHTML : 'none'; });
  ok(wordsIcon !== 'none' && !wordsIcon.includes('M6.5 17.5l11-11'), 'vignette Écriture répétée avec icône distincte');
  const circlesIcon = await page.evaluate(() => { const b = document.querySelector('#patThumbs button[data-v="circles"] .ico'); return b ? b.innerHTML : 'none'; });
  ok(circlesIcon !== 'none', 'vignette Cercles présente');

  // 10. Sélecteur Fond
  await click('#tool-fond');
  const bgTypeInfo = await page.evaluate(() => ({ w: Math.round(document.getElementById('bgType').getBoundingClientRect().width), n: document.getElementById('bgType').children.length }));
  ok(bgTypeInfo.n === 4, 'sélecteur Fond a 4 choix');
  ok(bgTypeInfo.w < 400, 'sélecteur Fond tient en largeur');

  // 11. Fin contour discret autour de l'œuvre dans l'aperçu
  const previewShadow = await page.evaluate(() => getComputedStyle(document.querySelector('.preview')).boxShadow);
  ok(previewShadow && previewShadow !== 'none', 'contour discret autour de l\'aperçu');

  // 12. Apprendre en sombre : figure Mesurer
  await click('#spLearn');
  await page.waitForSelector('#learn');
  await click('#lt-etude');
  await page.waitForSelector('#lnMeasure svg');
  const measure = await page.evaluate(() => document.getElementById('lnMeasure').innerHTML);
  ok(measure.includes('svg'), 'figure Mesurer en points du calame rendue');

  // 13. Actions masquées dans Apprendre
  const hidden = await page.evaluate(() => {
    const ids = ['undoBtn', 'redoBtn', 'saveBtn', 'dlOpen'];
    return ids.every(id => {
      const r = document.getElementById(id).getBoundingClientRect();
      return r.width === 0 && r.height === 0;
    });
  });
  ok(hidden, 'Annuler, Rétablir, Enregistrer, Télécharger masqués dans Apprendre');

  // 14. <bdi> dans le panneau Texte
  await click('#spStudio');
  await page.waitForSelector('#studio');
  await click('#tool-texte');
  const bdis = await page.evaluate(() => document.querySelectorAll('#pn-texte bdi').length);
  ok(bdis >= 1, '<bdi> présent dans le panneau Texte');

  await page.screenshot({ path: path.join(out('fiabilite'), 'capture.png'), fullPage: false });
  await browser.close();
  try { fs.unlinkSync(TMP_PNG); } catch (e) {}
  if (FAIL.length) { console.log('\nÉCHECS : ' + FAIL.join(', ')); process.exit(1); }
  console.log('fiabilite.test.js : OK');
})().catch(e => { console.error('ERREUR', e); process.exit(1); });
