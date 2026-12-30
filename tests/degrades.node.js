// Polices à dégradés (COLR v1) : lecture des calques, suivi des déformations et sorties SVG, PDF et EPS.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
globalThis.self = globalThis;
for (const f of ['engine', 'shape', 'fx', 'ornament', 'export']) require('../src/' + f + '.js');
const K = globalThis.Khatt, X = globalThis.KhattExport;
const ROOT = path.join(__dirname, '..');
const load = id => new K.Font(fs.readFileSync(path.join(ROOT, 'site/fonts', id + '.ttf')));
const TEXT = 'بِسْمِ اللَّهِ';
const solid = color => ({ type: 'solid', color });
const scene = (font, extra) => X.buildScene(font, TEXT, Object.assign({ size: 100, lineHeight: 1.1, align: 'center', fill: solid('#111111'), bg: solid('#FFFFFF'), format: { id: 'auto', margin: 20 } }, extra), null, { quality: 'export' });
const inks = sc => sc.layers.filter(l => l.fill && l.fill.geom);
const near = (a, b, msg) => assert(Math.abs(a - b) < 0.05, msg + ' : ' + a + ' ≠ ' + b);

(async () => {
  await K.HB.initWasm(fs.readFileSync(path.join(ROOT, 'site/harfbuzz.wasm')));
  for (const id of ['aref-ruqaa-ink', 'aref-ruqaa-ink-bold', 'reem-kufi-ink', 'blaka-ink']) {
    const font = load(id);
    assert(font.hasColorLayers, id + ' : couleurs non reconnues');
    const flat = scene(font), L = inks(flat);
    assert(L.length > 5, id + ' : dégradés absents');
    for (const l of L) {
      assert(l.fill.stops.length >= 2 && l.fill.stops.every(s => /^#[0-9a-f]{6}$/.test(s.c)), id + ' : arrêts invalides');
      const g = l.fill.geom;
      assert((g.m || [g.x1, g.y1, g.x2, g.y2]).every(Number.isFinite), id + ' : géométrie invalide');
    }
    // couleurs de la police refusées : retour à l'encre choisie, sur les contours d'origine
    assert.equal(inks(scene(font, { colorFont: false })).length, 0, id + ' : dégradés gardés malgré le réglage');

    // miroir : chaque dégradé est doublé, et son double est son symétrique
    const mir = inks(scene(font, { shape: { type: 'straight', repeat: 'mirror' } }));
    assert.equal(mir.length, 2 * L.length, id + ' : miroir incomplet');
    const lin = mir.slice(0, L.length).findIndex(l => !l.fill.geom.radial), a = mir[lin].fill.geom, b = mir[lin + L.length].fill.geom;
    near(a.x2 - a.x1, -(b.x2 - b.x1), id + ' : direction du miroir');
    near(a.y2 - a.y1, b.y2 - b.y1, id + ' : hauteur du miroir');

    // demi-tour : les dégradés tournent avec les lettres
    const rot = inks(scene(font, { shape: { type: 'straight', rotate: 180 } }));
    assert.equal(rot.length, L.length);
    const p = L[lin].fill.geom, q = rot[lin].fill.geom;
    near(p.x2 - p.x1, -(q.x2 - q.x1), id + ' : rotation'); near(p.y2 - p.y1, -(q.y2 - q.y1), id + ' : rotation');

    for (const shape of [{ type: 'circle', cover: 100 }, { type: 'rings', center: 1 }, { type: 'wave', amp: 40, waves: 1 }, { type: 'straight', repeat: 'rosette', copies: 6 }]) {
      const s = inks(scene(font, { shape }));
      assert(s.length >= L.length && s.every(l => (l.fill.geom.m || [l.fill.geom.x1, l.fill.geom.y2]).every(Number.isFinite)), id + ' : ' + shape.type);
    }

    const svg = X.sceneToSVG(flat, {});
    assert.equal((svg.match(/<(linear|radial)Gradient /g) || []).length, L.length, id + ' : dégradés du SVG');
    assert(!/NaN|undefined/.test(svg), id + ' : SVG invalide');
    const alpha = L.some(l => l.fill.stops.some(s => s.o < 0.999));
    assert.equal(/stop-opacity/.test(svg), alpha, id + ' : opacité du SVG');
    const pdf = Buffer.from(await X.sceneToPDF(flat, {})).toString('latin1');
    assert.equal(/\/SMask/.test(pdf), alpha, id + ' : masque du PDF');
    assert(!/NaN|undefined/.test(pdf.replace(/stream[\s\S]*?endstream/g, '')), id + ' : PDF invalide');
    const eps = X.sceneToEPS(flat, {});
    assert.equal(/\/ShadingType 1 /.test(eps), alpha, id + ' : mélange de l’EPS');
    assert(!/NaN|undefined/.test(eps), id + ' : EPS invalide');
  }
  // Reem Kufi Ink superpose des dégradés sur la même lettre : le tracé de découpe ne les compte pas deux fois
  const reem = load('reem-kufi-ink'), t = K.buildText(reem, TEXT, { size: 100 });
  assert(t.spans.some(s => s.over), 'superposition non détectée');
  assert(scene(reem).path.length < t.cmds.length, 'tracé de découpe en double');
  // une police sans dégradé garde ses calques unis
  assert.equal(inks(scene(load('amiri-quran-colored'))).length, 0);
  assert(!load('amiri').hasColorLayers);
  console.log('Dégradés des polices en couleur vérifiés (SVG, PDF, EPS, miroir, rotation, formes).');
})().catch(e => { console.error(e); process.exit(1); });
