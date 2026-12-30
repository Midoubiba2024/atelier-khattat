// Niveaux du tashkīl dans l'atelier : chaque niveau dessine exactement le texte filtré par le moteur,
// le texte garde sa vocalisation, « Compléter le tashkīl » vocalise un texte « de presse », les anciens réglages sont repris
const { launch, BASE, out } = require('./env');
(async () => {
  const browser = await launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/favicon|404/.test(m.text())) errors.push('console: ' + m.text()); });
  const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) errors.push('FAIL ' + m); };
  const settle = ms => page.waitForTimeout(ms || 600);
  await page.goto(BASE + 'index.html');
  await page.waitForSelector('#stage svg', { timeout: 20000 });
  await settle(800);
  const paths = () => page.$eval('#stage svg', s => [...s.querySelectorAll('path')].map(p => p.getAttribute('d')).join('|'));
  const levels = await page.$$eval('#tkLevels .chip', b => b.map(x => x.dataset.v));
  ok(levels.length === 8, 'niveaux proposés : ' + levels.join(', '));

  // 1. chaque niveau dessine le texte filtré par le moteur (comparaison avec ce texte filtré tapé tel quel, niveau Complet)
  const T = 'إِنَّ مَعَ الْعُسْرِ يُسْرًا\nالْكِتَابُ مُفِيدٌ جِدًّا';
  const bad = [];
  for (const l of levels) {
    await page.fill('#txt', T); await settle(300);
    await page.click('#tkLevels .chip[data-v="' + l + '"]'); await settle();
    const a = await paths();
    const pressed = await page.$eval('#tkLevels .chip[data-v="' + l + '"]', b => b.getAttribute('aria-pressed') === 'true');
    const kept = (await page.$eval('#txt', t => t.value)) === T;
    const filtered = await page.evaluate(([t, lv]) => window.Khatt.tashkilLevel(t, lv), [T, l]);
    await page.click('#tkLevels .chip[data-v="full"]'); await settle(200);
    await page.fill('#txt', filtered); await settle();
    const b = await paths();
    if (a !== b || !pressed || !kept) bad.push(l + (a !== b ? ' (dessin différent)' : '') + (!pressed ? ' (bouton)' : '') + (!kept ? ' (texte modifié)' : ''));
  }
  ok(!bad.length, 'les 8 niveaux dessinent exactement le texte filtré, sans toucher au texte' + (bad.length ? ' — ' + bad.join(', ') : ''));
  await page.fill('#txt', T); await settle(300);
  await page.click('#tkLevels .chip[data-v="partial"]'); await settle();
  await page.screenshot({ path: out('niveaux') + '/partiel.png' });
  // le niveau suit l'annulation
  await page.click('#tkLevels .chip[data-v="ends"]'); await settle(700);
  await page.click('#undoBtn'); await settle(500);
  ok(await page.$eval('#tkLevels .chip[data-v="partial"]', b => b.getAttribute('aria-pressed') === 'true'), 'Annuler revient au niveau précédent');

  // 2. texte « de presse » (tanwīn seul) : partiel signalé, « Compléter le tashkīl » le vocalise d'après la bibliothèque
  await page.click('#tkLevels .chip[data-v="full"]'); await settle(200);
  await page.fill('#txt', 'أهلاً وسهلاً'); await settle(500);
  ok((await page.$eval('#tkToggle', b => !b.hidden && b.textContent)) === 'Compléter le tashkīl' && !!(await page.$('#tkLvNote .tk-warn')), 'tashkīl partiel signalé, bouton Compléter');
  await page.click('#tkToggle'); await settle(500);
  ok((await page.$eval('#txt', t => t.value)) === 'أَهْلًا وَسَهْلًا' && !(await page.$('#tkLvNote .tk-warn')), 'tashkīl complété : أَهْلًا وَسَهْلًا');

  // 3. phrase inconnue de l'atelier : les niveaux sont repliés ; en choisir un la vocalise sur l'appareil, puis l'applique
  const status = () => page.textContent('#tkStatus');
  const vocDone = () => page.waitForFunction(() => document.querySelector('#tkStop').hidden, null, { timeout: 40000 });
  await page.fill('#txt', 'ذهب الولد إلى المدرسة'); await settle(400);
  ok(await page.isHidden('#tkLevels'), 'sans signes, les niveaux sont repliés');
  await page.click('#tkLevelsToggle');
  ok(await page.$eval('#tkLevels .chip[data-v="none"]', b => b.getAttribute('aria-pressed') === 'true'), 'sans signes : « Aucun » affiché');
  await page.click('#tkLevels .chip[data-v="nosukun"]'); await vocDone(); await settle(300);
  let val = await page.$eval('#txt', t => t.value);
  ok(val === 'ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ' && await page.$eval('#tkLevels .chip[data-v="nosukun"]', b => b.getAttribute('aria-pressed') === 'true') && /relisez/.test(await status()), 'phrase inconnue vocalisée sur l’appareil : ' + val);
  await page.click('#undoBtn'); await settle(400);
  ok((await page.$eval('#txt', t => t.value)) === 'ذهب الولد إلى المدرسة' && await page.isHidden('#tkVoc'), 'Annuler rend la phrase nue');
  // tashkīl demandé dès la frappe, moteur déjà chargé : « Annuler » rend quand même la phrase tapée
  for (const [t, sel] of [['كتب الولد', '#tkToggle'], ['كتب الرجل', '#tkLevels .chip[data-v="nosukun"]'], ['الخط العربي', '#tkToggle']]) {
    await page.evaluate(([t, sel]) => { const x = document.querySelector('#txt'); x.value = t; x.dispatchEvent(new Event('input')); document.querySelector(sel).click(); }, [t, sel]);
    await vocDone(); await settle(100);
    const got = await page.$eval('#txt', x => x.value);
    await page.click('#undoBtn'); await settle(300);
    ok(/[\u064E-\u0650]/.test(got) && (await page.$eval('#txt', x => x.value)) === t, 'tashkīl demandé aussitôt : Annuler rend « ' + t + ' »');
  }
  // Coran : exact, même sans hamza ; les lettres ne changent qu'à la demande
  await page.fill('#txt', 'ان مع العسر\nيسرا'); await settle(300);
  await page.click('#tkToggle'); await vocDone(); await settle(300);
  val = await page.$eval('#txt', t => t.value);
  ok(val.replace(/[ً-ْ]/g, '') === 'ان مع العسر\nيسرا' && /sourate 94, verset 6/.test(await page.textContent('#tkVoc')) && !!(await page.$('#tkVoc a[href="https://tanzil.net/"]')), 'verset sans hamza reconnu, lettres gardées, source citée');
  await page.click('#tkVoc .chip[lang="ar"]'); await settle(400);
  val = await page.$eval('#txt', t => t.value);
  ok(val.normalize('NFC') === 'إِنَّ مَعَ الْعُسْرِ\nيُسْرًا'.normalize('NFC') && await page.isVisible('#tkVoc'), 'hamza écrite à la demande : ' + val.replace(/\n/g, ' / '));
  // lettres douteuses : signalées, puis réglées une à une dans l'éditeur
  await page.fill('#txt', 'بيتنا الجميل'); await settle(300);
  await page.click('#tkToggle'); await vocDone(); await settle(300);
  await page.click('#tkVoc .chip'); await settle(300);
  const doubts = await page.$$eval('#tkLetters .doubt', b => b.length);
  ok(doubts > 0 && await page.$eval('#tkLetters .tkl[aria-selected="true"]', b => b.classList.contains('doubt')) && !!(await page.$('#tkMarks .propose')), 'lettres à vérifier montrées dans l’éditeur : ' + doubts);
  await page.click('#tkMarks .propose'); await settle(300);
  ok((await page.$$eval('#tkLetters .doubt', b => b.length)) === doubts - 1, 'une lettre réglée n’est plus signalée');
  await page.click('#tkEdit'); await settle(200);
  // moteur inaccessible : expliqué, éditeur ouvert, texte intact ; un nouvel essai repart
  await page.evaluate(() => { window.__W = window.Worker; window.Worker = function () { throw new Error('interdit'); }; });
  const p2 = await ctx.newPage();
  await p2.addInitScript(() => { delete window.Worker; });
  await p2.goto(BASE + 'index.html'); await p2.waitForSelector('#stage svg', { timeout: 20000 });
  await p2.fill('#txt', 'مرحبا بكم في بيتنا'); await p2.waitForTimeout(300);
  await p2.click('#tkToggle');
  await p2.waitForFunction(() => /بَيْتِنَا/.test(document.querySelector('#txt').value), null, { timeout: 40000 }).catch(() => {});
  ok((await p2.$eval('#txt', t => t.value)) === 'مَرْحَبًا بِكُمْ فِي بَيْتِنَا', 'sans Worker : le calcul se fait dans la page');
  await p2.close();
  const cut = await browser.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: 'block' }), p3 = await cut.newPage();
  await p3.route('**/voc/**', r => r.abort());
  await p3.goto(BASE + 'index.html'); await p3.waitForSelector('#stage svg', { timeout: 20000 });
  await p3.fill('#txt', 'مرحبا بكم في بيتنا'); await p3.waitForTimeout(300);
  await p3.click('#tkToggle'); await p3.waitForFunction(() => document.querySelector('#tkStatus').classList.contains('err'), null, { timeout: 20000 });
  ok(/connexion/.test(await p3.textContent('#tkStatus')) && await p3.isVisible('#tkPanel') && (await p3.$eval('#txt', t => t.value)) === 'مرحبا بكم في بيتنا', 'fichiers inaccessibles : expliqué, éditeur ouvert, texte intact');
  await p3.unroute('**/voc/**'); await p3.click('#tkToggle');
  await p3.waitForFunction(() => /بَيْتِنَا/.test(document.querySelector('#txt').value), null, { timeout: 40000 }).catch(() => {});
  ok(/بَيْتِنَا/.test(await p3.$eval('#txt', t => t.value)), 'connexion revenue : un nouvel essai aboutit');
  await cut.close();

  // 3 bis. texte sans voyelles que l'atelier connaît : chaque niveau vocalise puis s'applique, même « Complet » déjà choisi
  const PLAIN = 'بسم الله الرحمن الرحيم', VOC = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ', dead = [];
  for (const l of levels) {
    await page.fill('#txt', PLAIN); await settle(250);
    if (await page.isHidden('#tkLevels')) await page.click('#tkLevelsToggle');
    const before = await paths();
    await page.click('#tkLevels .chip[data-v="' + l + '"]'); await settle();
    const a = await paths(), v = await page.$eval('#txt', t => t.value), want = await page.evaluate(([t, lv]) => window.Khatt.tashkilLevel(t, lv), [VOC, l]);
    if (l === 'none' ? (a !== before || v !== PLAIN) : (a === before || v !== VOC)) dead.push(l);
    await page.fill('#txt', want); await settle(300);
    await page.evaluate(() => { const c = document.querySelector('#tkLevels .chip[data-v="full"]'); if (c.getAttribute('aria-pressed') !== 'true' && window.Khatt.hasTashkil(document.querySelector('#txt').value)) c.click(); }); await settle(400);
    if (l !== 'none' && (await page.$eval('#txt', t => t.value)) === want && (await paths()) !== a) dead.push(l + ' (dessin)');
  }
  ok(!dead.length, 'texte connu sans voyelles : les 8 niveaux agissent' + (dead.length ? ' — ' + dead.join(', ') : ''));
  // ponctuation, versets entre ﴿ ﴾, plusieurs lignes : reconnus, ponctuation intacte
  for (const [t, w] of [[PLAIN + '.', VOC + '.'], ['﴿' + PLAIN + '﴾', '﴿' + VOC + '﴾'], ['الخط العربي!\n' + PLAIN, 'الْخَطُّ الْعَرَبِيُّ!\n' + VOC], ['أهلاً وسهلاً!', 'أَهْلًا وَسَهْلًا!']]) {
    await page.fill('#txt', t); await settle(250);
    if (await page.isHidden('#tkLevels')) await page.click('#tkLevelsToggle');
    await page.click('#tkLevels .chip[data-v="full"]'); await settle(300);
    const v = await page.$eval('#txt', x => x.value);
    ok(v === w, 'avec ponctuation : ' + v.replace(/\n/g, ' / '));
  }
  await page.fill('#txt', PLAIN); await settle(800);
  if (await page.isHidden('#tkLevels')) await page.click('#tkLevelsToggle');
  await page.click('#tkLevels .chip[data-v="ends"]'); await settle(500);
  await page.click('#undoBtn'); await settle(500);
  ok((await page.$eval('#txt', t => t.value)) === PLAIN, '« Annuler » rend le texte sans voyelles');
  // police sans voyelles : signalé
  await page.fill('#txt', VOC); await page.evaluate(() => document.querySelector('#grid .card[data-id="sole-light"], #grid .card[data-id^="sole"]').click()); await settle(1500);
  ok(await page.isVisible('#missing') && /tashkīl/.test(await page.textContent('#missing')), 'police qui ne dessine pas les voyelles : signalé');

  // 4. réglage d'une version précédente (« Afficher les voyelles » décoché) : niveau Aucun ; création enregistrée avec un niveau : repris
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('khattat:v1')); delete s.tkLevel; s.harakat = false; s.text = 'كَتَبَ'; localStorage.setItem('khattat:v1', JSON.stringify(s)); });
  await page.reload(); await page.waitForSelector('#stage svg', { timeout: 20000 }); await settle(700);
  ok(await page.$eval('#tkLevels .chip[data-v="none"]', b => b.getAttribute('aria-pressed') === 'true'), 'ancien réglage sans voyelles : niveau Aucun');
  await page.click('#tkLevels .chip[data-v="body"]'); await settle(700);
  await page.reload(); await page.waitForSelector('#stage svg', { timeout: 20000 }); await settle(700);
  ok(await page.$eval('#tkLevels .chip[data-v="body"]', b => b.getAttribute('aria-pressed') === 'true'), 'niveau gardé d’une visite à l’autre');

  await browser.close();
  console.log(errors.length ? '\n' + errors.join('\n') : '\naucune erreur');
  process.exitCode = errors.length ? 1 : 0;
})().catch(e => { console.error(e); process.exit(1); });
