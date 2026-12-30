// Lance les tests : node tests/run.js [--tout]
//   tests du moteur (Node seul), puis tests de l'atelier dans le navigateur (serveur local démarré automatiquement)
//   --tout ajoute la comparaison des rendus SVG / Canvas / PDF / EPS (Linux : poppler-utils, ghostscript, Python + Pillow + numpy)
'use strict';
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const { ROOT, PORT, out } = require('./env');

const NODE_TESTS = ['exports.node.js', 'formes.node.js', 'kashida.node.js', 'decoupe.node.js', 'tatweel.node.js', 'compositions.node.js', 'figures.node.js', 'tashkil.node.js', 'vocalisation.node.js', 'versions.node.js', 'catalogue.node.js', 'licences.node.js', 'degrades.node.js', 'lint.node.js', 'dev-serve.node.js', 'types.node.js'];
const BROWSER_TESTS = ['atelier.test.js', 'atelier-effets.test.js', 'atelier-modeles.test.js', 'atelier-texte.test.js', 'confort.test.js', 'construction.test.js', 'fumee.test.js', 'interface.test.js', 'csp-et-polices.test.js', 'formes-interface.test.js',
  'couleurs-interface.test.js', 'telechargements.test.js', 'claude-simule.test.js', 'apprendre.test.js', 'application.test.js', 'documents.test.js', 'ecrans.test.js', 'nouveautes.test.js', 'tashkil-niveaux.test.js', 'figures.test.js', 'fiabilite.test.js', 'parcours.test.js'];
const EXTRA = process.argv.includes('--tout') ? ['rendu-moteurs.node.js'] : [];

if (!fs.existsSync(path.join(ROOT, 'site/index.html'))) {
  console.error('site/index.html est absent : lancez d’abord « npm run build ».');
  process.exit(1);
}
for (const d of ['dl', 'dl2', 'dlg', 'v5', 'smoke', 'render']) out(d);

const jobs = Number(process.env.KHATTAT_JOBS || 4);
if (!Number.isInteger(jobs) || jobs < 1 || jobs > 4) {
  throw new Error('KHATTAT_JOBS doit être un entier de 1 à 4.');
}

function run(file) {
  return new Promise(resolve => {
    const t0 = Date.now(), chunks = [];
    const child = spawn(process.execPath, [path.join(__dirname, file)], { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] });
    for (const stream of [child.stdout, child.stderr]) stream.on('data', chunk => chunks.push(chunk));
    child.on('error', err => chunks.push(Buffer.from(err.message)));
    child.on('close', code => {
      const ok = code === 0;
      console.log('\n=== ' + file + '\n' + Buffer.concat(chunks).toString().trimEnd());
      console.log((ok ? '--- réussi ' : '--- ÉCHEC ') + file + ' (' + Math.round((Date.now() - t0) / 1000) + ' s)');
      resolve({ file, ok });
    });
  });
}

async function runGroup(files) {
  const queue = files.slice(), results = [];
  async function worker() {
    while (queue.length) results.push(await run(queue.shift()));
  }
  await Promise.all(Array.from({ length: jobs }, worker));
  return results;
}

(async () => {
  const results = await runGroup(NODE_TESTS);
  // Réutiliser le serveur local s’il existe, sinon le fermer à la fin.
  const busy = () => new Promise(res => {
    const s = require('net').connect(PORT, '127.0.0.1', () => { s.end(); res(true); });
    s.on('error', () => res(false));
  });
  let server = null;
  if (!(await busy())) {
    server = spawn(process.execPath, [path.join(ROOT, 'tools/serve.js'), String(PORT)], { cwd: ROOT, stdio: 'ignore' });
    for (let i = 0; i < 100 && !(await busy()); i++) await new Promise(r => setTimeout(r, 100));
  } else console.log('\n(serveur déjà actif sur le port ' + PORT + ')');
  try { results.push(...await runGroup(BROWSER_TESTS.concat(EXTRA))); }
  finally { if (server) server.kill(); }
  const failed = results.filter(r => !r.ok);
  console.log('\n' + (failed.length ? failed.length + ' test(s) en échec : ' + failed.map(r => r.file).join(', ') : 'Tous les tests sont réussis (' + results.length + ').'));
  process.exitCode = failed.length ? 1 : 0;
})();
