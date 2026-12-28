// Serveur de développement : reconstruit la page quand src/ change et recharge le navigateur.
// Usage : node tools/dev-serve.js [port]
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SITE = path.join(ROOT, 'site');
const PORT = +(process.argv[2] || process.env.KHATTAT_PORT || 8766);

function build() {
  return new Promise((res, rej) => {
    const child = require('child_process').fork(path.join(ROOT, 'build.js'), ['--dev'], { silent: true });
    let out = '', err = '';
    child.stdout.on('data', d => { out += d; process.stdout.write(d); });
    child.stderr.on('data', d => { err += d; process.stderr.write(d); });
    child.on('close', code => code === 0 ? res(out) : rej(new Error(err || 'build failed')));
  });
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.wasm': 'application/wasm',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon'
};

let clients = [];
let buildError = null;

function serveStatic(req, res, p) {
  const file = path.normalize(path.join(SITE, p));
  if (!file.startsWith(SITE + path.sep)) { res.writeHead(403); return res.end('Interdit'); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Introuvable'); }
      res.writeHead(200, {
        'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream',
        'Content-Length': st.size,
        'Cache-Control': 'no-cache'
      });
      fs.createReadStream(file).pipe(res);
  });
}

async function serve(req, res) {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch (e) { res.writeHead(400); return res.end('Requête invalide'); }
  if (rel === '/__dev') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', 'Connection': 'keep-alive' });
    clients.push(res);
    req.on('close', () => { clients = clients.filter(c => c !== res); });
    return;
  }
  if (rel.endsWith('/')) rel += 'index.html';
  if (/\.html$/.test(rel)) {
    const file = path.join(SITE, 'index.html');
    try {
      const html = fs.readFileSync(file, 'utf8');
      const error = buildError ? '\n<pre id="devBuildError" style="position:fixed;inset:0;z-index:99999;margin:0;padding:24px;overflow:auto;background:#fff;color:#a23f2b;white-space:pre-wrap">Erreur de build : ' +
        buildError.message.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</pre>\n' : '';
      const inject = error + '\n<script>(()=>{const e=new EventSource("/__dev");e.addEventListener("reload",()=>location.reload());})()</script>\n';
      const body = html.includes('</body>') ? html.replace('</body>', inject + '</body>') : html + inject;
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Content-Length': Buffer.byteLength(body), 'Cache-Control': 'no-cache' });
      return res.end(body);
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end(buildError ? 'Erreur de build : ' + buildError.message : 'Erreur serveur');
    }
  }
  serveStatic(req, res, rel);
}

const server = http.createServer(serve);
server.listen(PORT, '127.0.0.1', () => console.log('Atelier Khattat (dev) : http://localhost:' + PORT + '  (Ctrl+C pour arrêter)'));
const v6 = http.createServer(serve);
v6.on('error', () => {});
v6.listen(PORT, '::1');
server.on('close', () => v6.close());

async function rebuild(reason) {
  console.log('\n[dev] ' + reason + ' → rebuild…');
  try { await build(); buildError = null; }
  catch (e) { buildError = e; console.error('[dev] Échec du build :', e.message); }
  const dead = [];
  clients.forEach(c => { try { c.write('event: reload\ndata: reload\n\n'); } catch (e) { dead.push(c); } });
  clients = clients.filter(c => !dead.includes(c));
}

let debounceT = null;
function trigger(reason) { clearTimeout(debounceT); debounceT = setTimeout(() => rebuild(reason), 120); }

function watch(dir) {
  if (!fs.existsSync(dir)) return;
  fs.watch(dir, { recursive: true }, (ev, fn) => {
    if (fn && /node_modules/.test(fn)) return;
    trigger(ev + (fn ? ' ' + fn : ''));
  });
}

(async () => {
  try { await build(); }
  catch (e) { buildError = e; console.error('[dev] Échec du build initial :', e.message); }
  watch(path.join(ROOT, 'src'));
  watch(path.join(ROOT, 'versions.json'));
  watch(path.join(ROOT, 'copyrights.json'));
})();

module.exports = server;
