// Garde-fou des licences : vérifie le texte de chaque licence et l'absence de fichiers orphelins.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.join(__dirname, '..');
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');

const dataCtx = {
  window: {},
  document: { getElementById: () => null },
  Intl, Math, Array, Object, String, Number, JSON, Set, Map, RegExp, Error
};
vm.runInNewContext(rd('src/app/01-base.js') + '\nwindow.__cat = { FONTS };', dataCtx);
const { FONTS } = dataCtx.window.__cat;
const copyrights = JSON.parse(rd('copyrights.json'));

const LICENSES_DIR = path.join(ROOT, 'site/fonts/licenses');
const FONTS_DIR = path.join(ROOT, 'site/fonts');

const DISALLOWED = [
  /GNU GENERAL PUBLIC LICENSE/i,
  /GNU AFFERO GENERAL PUBLIC LICENSE/i,
  /GNU LESSER GENERAL PUBLIC LICENSE/i,
  /\bnon[- ]?commercial\b/i,
  /\bpersonal use only\b/i,
  /\bevaluation only\b/i
];

function classifyLicense(rawText, fileName) {
  const norm = rawText.replace(/\s+/g, ' ').trim();
  assert(norm.length > 0, 'fichier de licence vide : ' + fileName);

  for (const rx of DISALLOWED) {
    const match = norm.match(rx);
    assert(!match, 'clause non autorisée (« ' + (match && match[0]) + ' ») dans ' + fileName);
  }

  // 1. SIL Open Font License 1.1
  if (
    /SIL OPEN FONT LICENSE Version 1\.1/i.test(norm) &&
    /Permission is hereby granted, free of charge, to any person obtaining a copy of the Font Software/i.test(norm) &&
    /Neither the Font Software nor any of its individual components, in Original or Modified Versions, may be sold by itself/i.test(norm) &&
    /THE FONT SOFTWARE IS PROVIDED "AS IS"/i.test(norm)
  ) {
    return 'SIL Open Font License 1.1';
  }

  // 2. Bitstream Vera
  if (
    /Bitstream Vera Fonts Copyright/i.test(norm) &&
    /Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license/i.test(norm) &&
    /renamed to names not containing either the words "Bitstream" or the word "Vera"/i.test(norm) &&
    /THE FONT SOFTWARE IS PROVIDED "AS IS"/i.test(norm)
  ) {
    return 'Bitstream Vera';
  }

  // 3. Apache License 2.0 (texte complet)
  if (
    /Apache License,?\s*Version 2\.0/i.test(norm) &&
    /TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION/i.test(norm) &&
    /Subject to the terms and conditions of this License, each Contributor hereby grants/i.test(norm)
  ) {
    return 'Apache License 2.0';
  }

  // 4. Domaine public / CC0 / Unlicense
  const isCC0 =
    /CC0 1\.0 Universal/i.test(norm) &&
    /Public Domain Dedication/i.test(norm) &&
    /waives all copyright and related or neighboring rights/i.test(norm);
  const isUnlicense =
    /This is free and unencumbered software released into the public domain/i.test(norm) &&
    /Anyone is free to copy, modify, publish, use, compile, sell, or distribute/i.test(norm);
  const isPublicDomain =
    !/(?:\bnot\b|\bno\b|\bneither\b)\s+(?:dedicated|released|placed|is|are)?\s*(?:in|to|into)?\s*(?:the\s+)?public\s+domain/i.test(norm) &&
    /(?:(?:dedicated|released|placed)\s+(?:in|to|into)|(?:\bis|\bare)\s+in)\s+(?:the\s+)?public\s+domain/i.test(norm);
  if (isCC0 || isUnlicense || isPublicDomain) {
    return 'Domaine public';
  }

  assert.fail('Licence non reconnue ou non autorisée dans site/fonts/licenses/' + fileName);
}

// 1. Contrôle de tous les fichiers de site/fonts/licenses et de leur texte.
const licEntries = fs.readdirSync(LICENSES_DIR, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
const counts = {
  'SIL Open Font License 1.1': 0,
  'Apache License 2.0': 0,
  'Bitstream Vera': 0,
  'Domaine public': 0
};
const licNames = new Set();

for (const entry of licEntries) {
  assert(entry.isFile() && entry.name.endsWith('.txt'), 'fichier inattendu dans site/fonts/licenses : ' + entry.name);
  const text = fs.readFileSync(path.join(LICENSES_DIR, entry.name), 'utf8');
  const kind = classifyLicense(text, entry.name);
  counts[kind]++;
  licNames.add(entry.name.slice(0, -4));
}

// 2. Aucun orphelin (.ttf, .txt et copyrights.json).
const usedFiles = new Set(FONTS.map(f => f.file));
const usedLics = new Set(FONTS.map(f => f.lic));

const fontEntries = fs.readdirSync(FONTS_DIR, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
const ttfNames = [];
for (const entry of fontEntries) {
  if (entry.isDirectory() && entry.name === 'licenses') continue;
  assert(entry.isFile() && entry.name.endsWith('.ttf'), 'fichier inattendu dans site/fonts : ' + entry.name);
  const stem = entry.name.slice(0, -4);
  assert(usedFiles.has(stem), 'fichier TTF orphelin (non référencé dans FONTS) : site/fonts/' + entry.name);
  ttfNames.push(stem);
}

for (const name of licNames) {
  assert(usedLics.has(name), 'fichier de licence orphelin (non référencé dans FONTS) : site/fonts/licenses/' + name + '.txt');
  assert(
    Object.prototype.hasOwnProperty.call(copyrights, name) && typeof copyrights[name] === 'string' && copyrights[name].trim(),
    'entrée manquante ou vide dans copyrights.json pour site/fonts/licenses/' + name + '.txt'
  );
}

for (const key of Object.keys(copyrights).sort()) {
  assert(licNames.has(key), 'entrée orpheline dans copyrights.json (aucun fichier site/fonts/licenses/' + key + '.txt)');
}

// 3. Résumé final.
const summary = Object.entries(counts)
  .map(([kind, n]) => kind + ' : ' + n)
  .join(' · ');
console.log('Licences vérifiées (' + licNames.size + ' fichiers) — ' + summary + ' ; ' + ttfNames.length + ' TTF et ' + Object.keys(copyrights).length + ' copyrights sans orphelin.');
