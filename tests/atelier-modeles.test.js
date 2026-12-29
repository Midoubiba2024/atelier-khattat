require('./atelier-base')(async ({ page, ok, settle, PV, tool, OUT }) => {
  // --- modèles
  await tool('modeles'); await settle(1500);
  const nCards = await page.$$eval('#mgrid .mc', c => c.length);
  ok(nCards >= 60, 'cartes de modèles : ' + nCards);
  // les aperçus sont dessinés à la demande : on fait défiler toute la grille
  const nModels = await page.$$eval('#mgrid .mc[data-id]', c => c.length);
  for (const h of await page.$$('#mgrid .mc[data-id]')) { await h.scrollIntoViewIfNeeded(); await page.waitForTimeout(15); }
  await page.waitForFunction(n => document.querySelectorAll('#mgrid .mc[data-id] .mc-art svg').length >= n, nModels, { timeout: 90000 }).catch(() => {});
  const rendered = await page.$$eval('#mgrid .mc[data-id] .mc-art svg', s => s.length);
  ok(rendered === nModels, 'aperçus de modèles dessinés : ' + rendered + ' / ' + nModels);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: OUT + '/models.png', fullPage: false });
  await page.click('#modelBlocks summary');
  await page.click('#mdSrc button[data-v="ex"]'); await page.waitForTimeout(3500);
  await page.screenshot({ path: OUT + '/models-ex.png', fullPage: false });
  // appliquer « Shamsa dorée »
  await page.evaluate(() => { const c = Array.from(document.querySelectorAll('#mgrid .mc')).find(c => c._m && c._m.id === 'shamsa'); c.querySelector('.mc-apply').click(); });
  await page.waitForTimeout(2500);
  const st = await page.evaluate(() => JSON.parse(localStorage.getItem('khattat:v1')));
  ok(st.fontId === 'layla-thuluth' && st.shape.type === 'circle' && st.format.id === 'square', 'modèle Shamsa appliqué (' + st.fontId + ', ' + st.shape.type + ', ' + st.format.id + ')');
  await page.screenshot({ path: OUT + '/shamsa.png', clip: PV });
  // avec l'exemple : Sceau
  await page.evaluate(() => { const c = Array.from(document.querySelectorAll('#mgrid .mc')).find(c => c._m && c._m.id === 'sceau'); c && c.querySelector('[data-a=ex]').click(); });
  await page.waitForTimeout(500);
  const st2 = await page.evaluate(() => JSON.parse(localStorage.getItem('khattat:v1')));
  // (les modèles n'apparaissent que dans le thème affiché : tous)
  ok(st2.text === 'بسم الله\nالرحمن\nالرحيم', 'modèle avec exemple');
  // enregistrer le style comme modèle
  await page.click('#saveModelBtn'); await page.waitForTimeout(1200);
  ok((await page.$$eval('#mdFilters .chip', c => c.map(x => x.dataset.v))).includes('mine'), 'Mes modèles créé');
}).catch(e => { console.error('TEST FAIL', e); process.exit(1); });
