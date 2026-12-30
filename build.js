// Assemble l'atelier à partir des sources :
//   src/app.html (gabarit) + modules du moteur (src/*.js) + application (src/app/*.js, dans l'ordre des noms)
// Produit :
//   site/index.html      page complète, à servir telle quelle (GitHub Pages, serveur local, tout hébergeur statique)
//   site/manifest.webmanifest et site/sw.js : application installable et hors connexion
//   site/voc.js          vocalisation hors ligne (Worker), avec ses données dans site/voc/
//   site/vendor/         lecteurs Word / PDF et création de documents Word
//   artifact/index.html  même page sans l'enveloppe <html>/<head>, pour la publier comme artefact Claude
// Les polices, harfbuzz.wasm, hb-fallback.js et clipper.js sont déjà dans site/ et ne changent pas.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = __dirname;
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8').replace(/\r\n?/g, '\n');
const siteFiles = (dir = 'site', prefix = '') => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap(entry => {
  const rel = prefix + entry.name;
  if (entry.isDirectory()) return siteFiles(path.join(dir, entry.name), rel + '/');
  return entry.isFile() ? [rel] : [];
});

const styles = ['jetons', 'structure', 'texte', 'galeries', 'atelier', 'fenetres',
  'apprendre', 'documents', 'export-visionneuse', 'telephone', 'parcours'];
// Chaque script reste indépendant. esbuild ne renomme pas les symboles globaux
// en mode transform sans format de sortie, ni les propriétés des objets partagés.
function compact(source, loader) {
  return require('esbuild').transformSync(source, {
    loader, minify: true, legalComments: 'inline', charset: 'utf8',
    // Les espaces terminaux de la table xref PDF doivent rester dans la chaîne,
    // même si un éditeur nettoie les fins de ligne de la page produite.
    supported: loader === 'js' ? { 'template-literal': false } : {},
    target: ['es2018', 'chrome80', 'firefox78', 'safari13']
  }).code;
}

function documentLibraries() {
  const result = require('esbuild').buildSync({
    stdin: {
      contents: "import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs'; import mammoth from 'mammoth'; import * as docx from 'docx'; window.DocumentLibs = { pdfjsLib, mammoth, docx };",
      resolveDir: ROOT, sourcefile: 'documents-libs.js', loader: 'js'
    },
    bundle: true, write: false, format: 'iife', platform: 'browser', target: ['es2020'],
    minify: true, legalComments: 'inline', charset: 'utf8'
  });
  return { lib: result.outputFiles[0].contents, worker: fs.readFileSync(require.resolve('pdfjs-dist/legacy/build/pdf.worker.min.mjs')) };
}

function check(name, js) {
  try { new vm.Script(js, { filename: name }); }
  catch (e) { throw new Error('erreur de syntaxe dans ' + name + ' : ' + e.message); }
  if (/<\/script>/i.test(js)) throw new Error('balise </script> dans ' + name);
}

function assemble(dev = false) {
  function script(name, source) {
    check(name, source);
    if (dev) return source;
    const code = compact(source, 'js');
    check(name, code);
    return code;
  }
  const css = styles.map(name => rd('src/css/' + name + '.css')).join('');
  let html = rd('src/app.html');
  if (!html.includes('/*@CSS@*/')) throw new Error('emplacement CSS absent');
  html = html.replace('/*@CSS@*/', () => dev ? css : compact(css, 'css'));
  const mods = {
    '/*@ENGINE@*/': 'src/engine.js', '/*@SHAPE@*/': 'src/shape.js', '/*@FX@*/': 'src/fx.js',
    '/*@ORNAMENT@*/': 'src/ornament.js', '/*@EXPORT@*/': 'src/export.js', '/*@MOCKUP@*/': 'src/mockup.js'
  };
  for (const [mark, file] of Object.entries(mods)) {
    if (!html.includes(mark)) throw new Error('emplacement absent dans src/app.html : ' + mark);
    const js = script(file, rd(file));
    html = html.split(mark).join(js);
  }

  // application : parties concaténées dans une seule fonction (variables partagées)
  const parts = fs.readdirSync(path.join(ROOT, 'src/app')).filter(f => /\.js$/.test(f)).sort();
  let app = "(function () {\n  'use strict';\n";
  for (const f of parts) app += '\n  // ===== ' + f + '\n' + rd(path.join('src/app', f));
  app += '\n})();\n';
  if (!html.includes('/*@APP@*/')) throw new Error('emplacement absent dans src/app.html : /*@APP@*/');
  if (!app.includes('/*@COPYRIGHTS@*/{}')) throw new Error('emplacement des copyrights absent');
  app = app.split('/*@COPYRIGHTS@*/{}').join(rd('copyrights.json').trim());

  // versions : la plus récente en premier ; le numéro avance de 0,01 (minime), 0,1 (moyenne) ou 1 (grande) — tools/versions.js
  const V = require('./tools/versions.js');
  const versions = V.check(JSON.parse(rd('versions.json')));
  const pkg = JSON.parse(rd('package.json'));
  if (pkg.version !== V.semver(versions[0].v)) throw new Error('package.json : version ' + pkg.version + ', attendue ' + V.semver(versions[0].v) + ' (versions.json : ' + versions[0].v + ')');
  if (!app.includes('/*@VERSIONS@*/[]')) throw new Error('emplacement des versions absent');
  app = app.split('/*@VERSIONS@*/[]').join(JSON.stringify(versions));
  html = html.split('/*@APP@*/').join(script('src/app/*.js', app));

  const manifest = JSON.stringify({
    id: './', name: 'Atelier Khattat — Calligraphie arabe', short_name: 'Khattat',
    description: 'Créez des calligraphies arabes avec 341 styles et 242 modèles, même hors connexion.',
    lang: 'fr', dir: 'ltr', start_url: './', scope: './', display: 'standalone', orientation: 'any',
    background_color: '#101b3d', theme_color: '#101b3d', categories: ['productivity', 'utilities'],
    icons: [
      { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  }, null, 2) + '\n';
  const assets = Array.from(new Set(siteFiles().filter(file => file !== 'sw.js' && file !== 'manifest.webmanifest')
    .concat(['vendor/documents.js', 'vendor/pdf.worker.js', 'voc.js']))).sort();
  const sw = script('src/sw.js', rd('src/sw.js')
    .replace('/*@VERSION@*/', versions[0].v)
    .replace('/*@ASSETS@*/[]', JSON.stringify(assets)));

  // page complète (même enveloppe que celle ajoutée par Claude autour d'un artefact, plus la langue et une icône)
  const icon = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='#101b3d'/>" +
    "<text x='32' y='45' font-size='38' text-anchor='middle' fill='#e3c06a' font-family='serif'>خ</text></svg>";
  const head = '<!doctype html><html lang="fr"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">' +
    '<meta name="theme-color" content="#101b3d"><meta name="mobile-web-app-capable" content="yes">' +
    '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">' +
    '<meta name="apple-mobile-web-app-title" content="Khattat"><link rel="manifest" href="manifest.webmanifest">' +
    '<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">' +
    '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent(icon) + '">' +
    '<style>:root{color-scheme:light;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}' +
    'body{margin:0;font:14px system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style></head><body>';
  const voc = script('src/voc.js', rd('src/voc.js'));
  return { voc, site: head + html + '</body></html>\n', artifact: html, version: versions[0].v, manifest, sw };
}

module.exports = { assemble, styles };
if (require.main === module) {
  const dev = process.argv.includes('--dev');
  const { site, artifact, version, manifest, sw, voc } = assemble(dev);
  fs.writeFileSync(path.join(ROOT, 'site/index.html'), site);
  fs.writeFileSync(path.join(ROOT, 'site/manifest.webmanifest'), manifest);
  fs.writeFileSync(path.join(ROOT, 'site/sw.js'), sw);
  fs.writeFileSync(path.join(ROOT, 'site/voc.js'), voc);
  if (!dev) {
    const docs = documentLibraries();
    fs.mkdirSync(path.join(ROOT, 'site/vendor'), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'site/vendor/documents.js'), docs.lib);
    fs.writeFileSync(path.join(ROOT, 'site/vendor/pdf.worker.js'), docs.worker);
  }
  fs.mkdirSync(path.join(ROOT, 'artifact'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'artifact/index.html'), artifact);
  console.log('version ' + version + ' — site/index.html : ' + Buffer.byteLength(site) +
    ' octets, artifact/index.html : ' + Buffer.byteLength(artifact) + ' octets');
}
