// Vocalisation hors ligne (src/voc.js) : texte du Coran conforme à l'original, recherche exacte, modèle, lettres intactes
'use strict';
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
globalThis.self = globalThis;
require('../src/engine.js');
require('../src/voc.js');
const V = globalThis.KhattVoc, K = globalThis.Khatt, DIR = path.join(__dirname, '../site/voc');

const same = (a, b, m) => assert.equal(String(a).normalize('NFC'), String(b).normalize('NFC'), m); // ordre des signes d'une lettre indifférent

(async () => {
  // copie conforme exigée par la licence du projet Tanzil : aucun octet ne change, la notice reste dans le fichier
  const raw = fs.readFileSync(path.join(DIR, 'coran-tanzil-1.1.txt'));
  assert.equal(crypto.createHash('sha256').update(raw).digest('hex'), 'f3268cfe7a400add8a8024fe23368d66f58cc8baa51773fe94e323625c66344b', 'texte du Coran modifié');
  assert(/Creative Commons Attribution 3\.0/.test(raw.toString()) && /CHANGING IT IS NOT ALLOWED/.test(raw.toString()));
  const notice = fs.readFileSync(path.join(DIR, 'LICENCES.txt'), 'utf8');
  assert(/tanzil\.net/.test(notice) && /MIT License/.test(notice) && /Maaouia BenHamed/.test(notice), 'notice des licences incomplète');

  const Q = V.indexCoran(raw.toString()), bare = t => K.stripMarks(t);
  assert.equal(Q.refs.length, 6236, 'nombre de versets');
  // chaque verset d'au moins 4 mots, tapé sans voyelles puis sans hamza, retrouve son texte officiel
  const lines = raw.toString().split('\n').filter(l => /^\d+\|/.test(l)).map(l => l.split('|')[2]);
  let n = 0, other = 0;
  for (let i = 0; i < lines.length; i += 7) {
    const v = lines[i], b = bare(v);
    if (b.split(' ').length < 4) continue;
    const r = V.coran(Q, b), noH = b.replace(/[أإآ]/g, 'ا'), h = V.coran(Q, noH);
    n++;
    assert.equal(r.done.length, r.total, 'verset non reconnu : ' + v);
    assert.equal(bare(r.v), b, 'lettres changées : ' + v);
    assert.equal(bare(h.v), noH, 'lettres changées sans hamza : ' + v);
    const want = s => s.normalize('NFC');
    if (want(r.v) !== want(v)) { other++; assert(r.others.some(o => want(o) === want(v)), 'texte officiel absent des lectures : ' + v + ' → ' + r.v); }
    else if (h.fixed) assert([h.fixed].concat(h.others).some(x => bare(x) === b || bare(x) === noH), 'orthographe : ' + v);
  }
  assert(n > 700 && other < 3, n + ' versets, ' + other + ' à plusieurs lectures');
  const c = t => V.coran(Q, t);
  same(c('رب زدني علما').v, 'رَبِّ زِدْنِي عِلْمًا', 'chadda d’assimilation retirée en début d’extrait');
  same(c('الحمد لله\nرب العالمين').v, 'الْحَمْدُ لِلَّهِ\nرَبِّ الْعَالَمِينَ');
  assert.equal(c('محمد وفاطمة').done.length, 0);
  assert.equal(c('رب العالمين').done.length, 0, 'deux mots ne suffisent pas');
  assert.deepEqual(c('قال تعالى: فاذكروني أذكركم واشكروا لي').done, [2, 3, 4, 5]);

  // modèle
  const b = fs.readFileSync(path.join(DIR, 'ichkil-0.3.bin')), M = V.loadModel(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)), W = V.buildVocab(Q, []);
  const m = async (t, done) => V.modele(M, W, t, done);
  same((await m('ذهب الولد إلى المدرسة')).v, 'ذَهَبَ الْوَلَدُ إِلَى الْمَدْرَسَةِ');
  // fins de mots incertaines : laissées vides, avec une proposition
  const unsure = await m('بيتنا الجميل');
  assert.equal(unsure.v.split(' ')[1], 'الْجَمِيل'); assert(unsure.doubts.some(d => d.i === 11 && /[ُِ]/.test(d.m)));
  assert.equal(bare((await m('يا اصدقائي')).fixed), 'يا أصدقائي', 'hamza complétée dans un mot qui en a déjà une');
  const love = await m('احبك يا امي');
  assert(bare(love.v) === 'احبك يا امي' && bare(love.fixed) === 'أحبك يا أمي', 'hamza oubliée : lettres gardées, orthographe proposée');
  for (const t of ['مـحـمـد، وفاطمة! 2026 ٢٠٢٦', 'محمد\nوفاطمة', 'Bonjour مرحبا (بكم)', 'ٱلسلام عليكم', 'أهلاً وسهلاً يا صديقي', 'ﷺ محمد', '🙂 سلام', 'a', '…']) {
    const r = await m(t);
    assert.equal(bare(r.v), bare(t), 'lettres changées : ' + t + ' → ' + r.v);
    for (const w of r.v.split(/\s+/)) assert(!/[ً-ِْ]{2}/.test(w.replace(/ّ/g, '')), 'deux voyelles sur une lettre : ' + r.v);
  }
  assert(/أَهْلاً|أَهْلًا/.test((await m('أهلاً يا صديقي')).v), 'signes de l’utilisateur gardés');
  assert.equal((await m('كَتَبَ الولد')).v.split(' ')[0], 'كَتَبَ', 'mot déjà vocalisé gardé');
  assert(!/[ً-ِ]$/.test((await m('صديق')).v), 'mot seul : pas de désinence');
  const long = await m('ذهب الولد إلى المدرسة '.repeat(16).trim());
  assert.equal(long.v.split('ذَهَبَ').length, 17, 'texte long traité par morceaux');
  console.log('Vocalisation hors ligne vérifiée : Coran conforme (' + n + ' versets retrouvés), modèle et lettres intactes.');
})().catch(e => { console.error(e); process.exit(1); });
