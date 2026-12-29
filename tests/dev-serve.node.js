'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const net = require('net');
const { spawn } = require('child_process');
const { launch } = require('./env');

// la commande réellement lancée par « npm run dev », sans le « node » du début
const DEV_ARGS = require('../package.json').scripts.dev.split(' ').slice(1);

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function waitFor(fn, label, timeout = 15000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    try { if (await fn()) return; } catch (e) {}
    await sleep(100);
  }
  throw new Error('Délai dépassé : ' + label);
}
async function freePort() {
  const server = net.createServer();
  await new Promise((resolve, reject) => server.listen(0, '127.0.0.1', resolve).once('error', reject));
  const port = server.address().port;
  await new Promise(resolve => server.close(resolve));
  return port;
}
function reachable(port) {
  return new Promise(resolve => {
    const req = http.get({ host: '127.0.0.1', port, path: '/index.html' }, res => { res.resume(); resolve(res.statusCode === 200); });
    req.on('error', () => resolve(false));
    req.setTimeout(500, () => { req.destroy(); resolve(false); });
  });
}
async function start(root) {
  const port = await freePort();
  const child = spawn(process.execPath, [...DEV_ARGS, String(port)], { cwd: root, stdio: ['ignore', 'pipe', 'pipe'] });
  let output = '';
  child.stdout.on('data', d => { output += d; });
  child.stderr.on('data', d => { output += d; });
  await waitFor(() => reachable(port), 'démarrage du serveur');
  return { child, port, output: () => output };
}
async function stop(server) {
  if (!server || server.child.exitCode !== null) return;
  const exited = new Promise(resolve => server.child.once('exit', resolve));
  server.child.kill();
  await Promise.race([exited, sleep(3000)]);
}

(async () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'khattat-dev-'));
  let server = null;
  let browser = null;
  try {
    for (const name of ['src', 'site', 'tools']) fs.cpSync(path.join(__dirname, '..', name), path.join(root, name), { recursive: true });
    for (const name of ['build.js', 'versions.json', 'copyrights.json', 'package.json']) fs.copyFileSync(path.join(__dirname, '..', name), path.join(root, name));
    browser = await launch();

    server = await start(root);
    const page = await browser.newPage();
    let navigations = 0;
    page.on('framenavigated', frame => { if (frame === page.mainFrame()) navigations++; });
    await page.goto(`http://127.0.0.1:${server.port}/index.html`, { waitUntil: 'networkidle' });
    await page.waitForSelector('#stage svg');
    const initial = navigations;
    await sleep(3000);
    if (navigations !== initial) throw new Error(`Rechargements sans modification : ${navigations - initial}`);
    console.log('  OK 0 rechargement en 3 secondes sans modification');

    const appFile = path.join(root, 'src/app.html');
    fs.appendFileSync(appFile, '\n<!-- modification du test de rechargement -->\n');
    await waitFor(() => navigations === initial + 1, 'rechargement après modification');
    await sleep(600);
    if (navigations !== initial + 1) throw new Error(`Navigations après une modification : ${navigations - initial}`);
    console.log('  OK 1 rechargement après une modification');
    await page.close();
    await stop(server);
    server = null;

    const original = fs.readFileSync(appFile, 'utf8');
    fs.writeFileSync(appFile, original.replace('/*@APP@*/', ''));
    server = await start(root);
    const failed = await browser.newPage();
    await failed.goto(`http://127.0.0.1:${server.port}/index.html`, { waitUntil: 'networkidle' });
    await failed.waitForSelector('#devBuildError');
    if (server.child.exitCode !== null) throw new Error('Le serveur s’est arrêté après l’échec du build initial.');
    console.log('  OK échec du build initial affiché sans arrêter le serveur');

    fs.writeFileSync(appFile, original);
    try { await waitFor(async () => !(await failed.$('#devBuildError')), 'reprise après correction du build'); }
    catch (error) {
      console.error(server.output());
      console.error((await failed.content()).slice(0, 1000));
      throw error;
    }
    await failed.close();
    console.log('dev-serve.node.js : OK');
  } finally {
    if (browser) await browser.close();
    await stop(server);
    fs.rmSync(root, { recursive: true, force: true });
  }
})().catch(error => { console.error(error); process.exit(1); });
