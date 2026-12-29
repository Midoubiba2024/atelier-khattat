require('./atelier-base')(async ({ page, ok, svgLen, settle, PV, tool, OUT }) => {
  // --- formes
  await tool('forme');
  await page.click('#shapeGroups button[data-v="closed"]');
  for (const id of ['circle', 'oval', 'seal', 'heart', 'polygon']) {
    await page.click('#shapeThumbs .sthumb[data-v="' + id + '"]'); await settle();
    ok((await svgLen()) > 500, 'forme ' + id);
  }
  await page.click('#shapeGroups button[data-v="warp"]');
  for (const id of ['flag', 'bulge', 'dome', 'cup', 'persp', 'cylinder', 'fisheye']) {
    await page.click('#shapeThumbs .sthumb[data-v="' + id + '"]'); await settle();
    ok((await svgLen()) > 500, 'forme ' + id);
  }
  await page.click('#shapeGroups button[data-v="line"]');
  for (const id of ['rise', 'wave', 'spiral', 'straight']) {
    await page.click('#shapeThumbs .sthumb[data-v="' + id + '"]'); await settle();
    ok((await svgLen()) > 500, 'forme ' + id);
  }
  // compositions par lignes
  await tool('texte'); await page.fill('#txt', 'سبحان الله والحمد لله ولا إله إلا الله والله أكبر'); await settle(400);
  await tool('forme');
  await page.click('#shapeGroups button[data-v="compo"]');
  for (const id of ['fill', 'rings', 'tiles', 'tughra', 'wings', 'hilye']) {
    await page.click('#shapeThumbs .sthumb[data-v="' + id + '"]'); await settle(600);
    ok((await svgLen()) > 500, 'composition ' + id);
  }
  ok(await page.$eval('#compThumbs', c => c.hidden), 'mosaïque : pas de miroir ni de rosace par-dessus');
  await page.click('#shapeThumbs .sthumb[data-v="fill"]'); await settle(300);
  await page.click('#shapeGroups button[data-v="line"]');
  await page.click('#shapeThumbs .sthumb[data-v="straight"]'); await settle(300);
  await tool('texte'); await page.fill('#txt', 'الخط العربي'); await settle(400);
  await tool('forme');
  for (const id of ['mirror', 'rosette', 'kaleido', 'none']) {
    await page.click('#compThumbs .sthumb[data-v="' + id + '"]'); await settle();
    ok((await svgLen()) > 500, 'composition ' + id);
  }
  // sceau à 3 lignes
  await tool('texte'); await page.fill('#txt', 'بسم الله\nالرحمن\nالرحيم'); await settle(500);
  await tool('forme');
  await page.click('#shapeGroups button[data-v="closed"]');
  await page.click('#shapeThumbs .sthumb[data-v="seal"]'); await settle(600);
  await page.screenshot({ path: OUT + '/seal.png', clip: PV });
  await page.click('#shapeGroups button[data-v="line"]');
  await page.click('#shapeThumbs .sthumb[data-v="straight"]');
  await tool('texte'); await page.fill('#txt', 'الخط العربي'); await settle(500);

}).catch(e => { console.error('TEST FAIL', e); process.exit(1); });
