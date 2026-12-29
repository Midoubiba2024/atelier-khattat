// Vérifie l'intégrité du catalogue des polices, licences, copyrights et modèles.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

const engineCtx = { window: {}, console, Uint8Array, Uint16Array, Uint32Array, Int32Array, Float32Array, Map, Set, Math, Array, Object, String, Number, JSON, WebAssembly, Error };
engineCtx.window = engineCtx;
vm.runInNewContext(rd('src/engine.js'), engineCtx);
const K = engineCtx.Khatt;

// Exécuter 01-base.js et 02-data.js dans un bac à sable minimal pour lire FAMILIES, FONTS, MODELS.
const dataCtx = {
  window: {},
  document: { getElementById: () => null },
  Intl, Math, Array, Object, String, Number, JSON, Set, Map, RegExp, Error
};
vm.runInNewContext(
  rd('src/app/01-base.js') + '\n' + rd('src/app/02-data.js') + '\nwindow.__cat = { FAMILIES, FONTS, MODELS };',
  dataCtx
);
const { FAMILIES, FONTS, MODELS } = dataCtx.window.__cat;
const copyrights = JSON.parse(rd('copyrights.json'));

(async () => {
  await K.HB.initWasm(fs.readFileSync(path.join(ROOT, 'site/harfbuzz.wasm')));
  const famIds = new Set(FAMILIES.map(f => f.id));
  const seenIds = new Set();
  const checkedFiles = new Map();

  for (const f of FONTS) {
    assert(!seenIds.has(f.id), 'identifiant de style en double : ' + f.id);
    seenIds.add(f.id);
    assert(famIds.has(f.fam), 'famille inconnue pour ' + f.id + ' : ' + f.fam);
    assert(copyrights[f.lic] && copyrights[f.lic].trim(), 'copyright manquant pour ' + f.id + ' (' + f.lic + ')');
    const licPath = path.join(ROOT, 'site/fonts/licenses', f.lic + '.txt');
    assert(fs.existsSync(licPath), 'fichier de licence manquant : ' + licPath);
    const ttfPath = path.join(ROOT, 'site/fonts', f.file + '.ttf');
    assert(fs.existsSync(ttfPath), 'fichier de police manquant : ' + ttfPath);

    let hb = checkedFiles.get(f.file);
    if (!hb) {
      hb = new K.Font(fs.readFileSync(ttfPath));
      checkedFiles.set(f.file, hb);
    }
    hb.setVariations(f.vars || {});
    const chk = K.checkSupport(hb, 'بسم الله الرحمن الرحيم');
    assert.equal(chk.missing.length, 0, 'lettres manquantes pour ' + f.id + ' : ' + chk.missing.join(' '));
    const r = K.buildText(hb, 'بسم الله الرحمن الرحيم', { size: 64, lineHeight: 1.1, align: 'center', color: true });
    assert(r.cmds.length > 0 && r.bbox.w > 0 && r.bbox.h > 0, 'rendu vide pour ' + f.id);
  }

  const seenModels = new Set();
  for (const m of MODELS) {
    assert(!seenModels.has(m.id), 'identifiant de modèle en double : ' + m.id);
    seenModels.add(m.id);
    if (m.look && m.look.font) {
      assert(seenIds.has(m.look.font), 'modèle ' + m.id + ' : police inconnue ' + m.look.font);
    }
  }

  const groupNames = new Set(FONTS.map(f => f.fname));
  console.log('Catalogue vérifié : ' + FONTS.length + ' styles, ' + groupNames.size + ' familles, ' + checkedFiles.size + ' fichiers TTF, ' + MODELS.length + ' modèles.');
})().catch(e => { console.error(e); process.exitCode = 1; });
