require('./atelier-base')(async ({ page, ok, svgLen, settle, PV, tool, OUT }) => {
  // --- effets
  await tool('effets');
  const fxBoxes = await page.$$('#fxList .fxitem');
  ok(fxBoxes.length === 8, 'huit effets');
  for (let i = 0; i < fxBoxes.length; i++) {
    const cb = await fxBoxes[i].$('input[type=checkbox]');
    await cb.check(); await settle(500);
    ok((await svgLen()) > 500, 'effet ' + i);
  }
  await page.screenshot({ path: OUT + '/fx-all.png', clip: PV });
  for (let i = 0; i < fxBoxes.length; i++) { const cb = await fxBoxes[i].$('input[type=checkbox]'); await cb.uncheck(); }
  await settle();
  // --- cadres
  await tool('cadre');
  const frames = await page.$$eval('#frameThumbs .sthumb', bs => bs.map(b => b.dataset.v));
  for (const id of frames) { await page.click('#frameThumbs .sthumb[data-v="' + id + '"]'); await settle(250); ok((await svgLen()) > 300, 'cadre ' + id); }
  await page.click('#frameThumbs .sthumb[data-v="arch"]'); await page.check('#frDouble'); await settle(400);
  await page.screenshot({ path: OUT + '/frame-arch.png', clip: PV });
  await page.click('#frameThumbs .sthumb[data-v="none"]');
  // --- motifs
  await tool('fond');
  const pats = await page.$$eval('#patThumbs .sthumb', bs => bs.map(b => b.dataset.v));
  for (const id of pats) { await page.click('#patThumbs .sthumb[data-v="' + id + '"]'); await settle(250); ok((await svgLen()) > 300, 'motif ' + id); }
  await page.click('#patThumbs .sthumb[data-v="none"]');

  // --- ambiances
  await tool('couleurs');
  const moods = await page.$$('#moods .mood');
  for (let i = 0; i < moods.length; i++) { await moods[i].click(); await settle(300); ok((await svgLen()) > 300, 'ambiance ' + i); }
  await page.screenshot({ path: OUT + '/mood-last.png', clip: PV });

  // --- annuler / rétablir
  await page.waitForTimeout(500);
  await page.click('#undoBtn'); await settle(400);
  await page.click('#redoBtn'); await settle(400);
  ok(!(await page.$eval('#undoBtn', b => b.disabled)), 'annuler disponible');

}).catch(e => { console.error('TEST FAIL', e); process.exit(1); });
