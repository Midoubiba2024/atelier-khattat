require('./atelier-base')(async ({ page, ok, settle, PV, tool, OUT, fs }) => {
  await tool('styles');

  // --- recherche, favoris, couleurs
  await page.fill('#q', 'thuluth'); await settle(300);
  const vis = await page.$$eval('#grid .cw', ws => ws.filter(w => !w.hidden).length);
  ok(vis >= 1 && vis < 10, 'recherche thuluth : ' + vis);
  await page.fill('#q', ''); await settle(200);
  const favs = await page.$$('#grid .cw .fav');
  await favs[0].click(); await favs[5].click(); await settle(200);
  ok((await page.$eval('#filters .chip[data-fam="fav"] .n', n => n.textContent)) === '2', 'deux favoris');
  await page.check('#cardColors'); await settle(800);
  await page.screenshot({ path: OUT + '/cards-colors.png', clip: { x: 82, y: 60, width: 410, height: 900 } });
  await page.uncheck('#cardColors');

  // --- tashkīl : éditeur
  await tool('texte');
  await page.fill('#txt', 'كتب'); await settle(400);
  await page.click('#tkEdit'); await settle(300);
  const letters = await page.$$('#tkLetters .tkl');
  ok(letters.length === 3, 'éditeur : 3 lettres');
  await page.click('#tkMarks .tkm[data-m="َ"]'); await settle(200);
  await page.click('#tkMarks .tkm[data-m="َ"]'); await settle(200);
  await page.click('#tkMarks .tkm[data-m="َ"]'); await settle(200);
  const tv = await page.$eval('#txt', t => t.value);
  ok(tv === 'كَتَبَ', 'tashkīl lettre par lettre : ' + tv);
  await page.screenshot({ path: OUT + '/tashkil.png', clip: { x: 82, y: 60, width: 410, height: 900 } });
  ok(await page.$eval('#tkToggle', b => b.hidden), 'texte vocalisé : pas de bouton à côté des niveaux');
  // niveau « Aucun » : le texte garde son tashkīl, seul le dessin change ; « Complet » le fait revenir
  await page.click('#tkLevels .chip[data-v="none"]'); await settle(300);
  ok((await page.$eval('#txt', t => t.value)) === 'كَتَبَ' && (await page.$eval('#tkLvNote .tk-sample', e => e.textContent)) === 'كتب', 'niveau Aucun : texte gardé, signes cachés');
  await page.click('#tkLevels .chip[data-v="full"]'); await settle(300);
  ok((await page.$eval('#tkLvNote .tk-sample', e => e.textContent)) === 'كَتَبَ', 'niveau Complet : signes revenus');
  await page.click('#tkEdit');
  // texte de la bibliothèque sans tashkīl : « Ajouter » le vocalise d'après le catalogue de l'atelier
  await page.fill('#txt', 'الخط\nالعربي'); await settle(400);
  ok((await page.$eval('#tkToggle', b => b.textContent)) === 'Ajouter le tashkīl', 'bouton : Ajouter (texte connu)');
  await page.click('#tkToggle'); await settle(300);
  ok((await page.$eval('#txt', t => t.value)) === 'الْخَطُّ\nالْعَرَبِيُّ', 'tashkīl ajouté, retour à la ligne gardé');
  // texte inconnu : « Ajouter » le vocalise sur l'appareil, sans changer ses lettres
  await page.fill('#txt', 'قلم أزرق'); await settle(400);
  await page.click('#tkToggle');
  await page.waitForFunction(() => /[\u064E-\u0650]/.test(document.querySelector('#txt').value), null, { timeout: 40000 }).catch(() => {});
  ok(/^قَلَم/.test(await page.$eval('#txt', t => t.value)) && (await page.$eval('#txt', t => t.value.replace(/[ً-ْ]/g, ''))) === 'قلم أزرق', 'texte inconnu : vocalisé, lettres gardées');

  // --- bibliothèque
  await page.click('#libBtn'); await settle(300);
  await page.click('#libCats .chip[data-v="versets"]'); await settle(200);
  await page.screenshot({ path: OUT + '/library.png' });
  await page.click('#libGrid .libitem >> nth=0'); await settle(500);
  ok((await page.$eval('#txt', t => t.value)).startsWith('إِنَّ'), 'texte de la bibliothèque');

  // --- créations
  await page.click('#saveBtn'); await page.waitForTimeout(1200);
  await page.click('#designsBtn'); await settle(500);
  ok((await page.$$eval('#dgrid .dcard', d => d.length)) >= 1, 'création enregistrée');
  await page.screenshot({ path: OUT + '/designs.png' });
  await page.click('#designsClose');

  // --- plein écran
  await page.click('#fullBtn'); await page.waitForTimeout(800);
  ok(await page.$eval('#viewer', d => d.open), 'plein écran ouvert');
  await page.click('#vzIn'); await page.click('#vzIn'); await settle(300);
  await page.screenshot({ path: OUT + '/viewer-zoom.png' });
  await page.click('#vt-mock'); await page.waitForTimeout(800);
  await page.screenshot({ path: OUT + '/viewer-mock.png' });
  await page.click('#mockChips .chip[data-v="tshirt"]'); await page.waitForTimeout(500);
  await page.click('#vt-cmp'); await page.waitForTimeout(5000);
  ok((await page.$$eval('#cmpGrid .cmpcell .art svg', s => s.length)) >= 2, 'comparaison dessinée');
  await page.screenshot({ path: OUT + '/viewer-cmp.png' });
  await page.click('#viewerClose');

  // --- zoom de l'aperçu
  await page.click('#zoomIn'); await page.click('#zoomIn'); await settle(200);
  ok(await page.$eval('#preview', p => p.classList.contains('zoomed')), 'aperçu zoomé');
  await page.click('#dimsBtn'); await settle(300);
  await page.screenshot({ path: OUT + '/zoom-dims.png', clip: PV });
  await page.click('#zoomFit'); await page.click('#dimsBtn');

  // --- exports (tiroir « Télécharger »)
  await page.click('#dlOpen'); await settle(300);
  for (const x of ['svg', 'pdf', 'png', 'jpg', 'webp', 'cut', 'zip', 'sheet', 'batch']) {
    const btn = await page.$('#exportBox button[data-x="' + x + '"]');
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 90000 }).catch(() => null), btn.click()]);
    if (!dl) { ok(false, 'export ' + x); continue; }
    const p = OUT + '/' + dl.suggestedFilename();
    await dl.saveAs(p);
    ok(fs.statSync(p).size > 200, 'export ' + x + ' → ' + dl.suggestedFilename() + ' (' + fs.statSync(p).size + ' o)');
    await page.waitForTimeout(300);
  }
  await page.click('#exportClose');
}).catch(e => { console.error('TEST FAIL', e); process.exit(1); });
