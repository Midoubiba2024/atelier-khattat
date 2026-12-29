// Génère les icônes de l’application installable avec la police Aref Ruqaa de l’atelier.
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'site', 'icons');

function artwork(maskable) {
  const font = fs.readFileSync(path.join(ROOT, 'site/fonts/aref-ruqaa.ttf')).toString('base64');
  return '<!doctype html><meta charset="utf-8"><style>' +
    '@font-face{font-family:KhattIcon;src:url(data:font/ttf;base64,' + font + ') format("truetype")}' +
    'html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#101b3d}svg{display:block;width:100%;height:100%}' +
    '</style><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">' +
    '<defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#1a2a52"/><stop offset="1" stop-color="#080f24"/></linearGradient>' +
    '<linearGradient id="gold" x2="0" y2="1"><stop stop-color="#f4dda0"/><stop offset=".52" stop-color="#e3c06a"/><stop offset="1" stop-color="#a77b28"/></linearGradient>' +
    '<pattern id="geo" width="96" height="96" patternUnits="userSpaceOnUse"><path d="M48 8 60 36 88 48 60 60 48 88 36 60 8 48 36 36Z" fill="none" stroke="#e3c06a" stroke-opacity=".055" stroke-width="2"/></pattern></defs>' +
    (maskable ? '<rect width="512" height="512" fill="url(#bg)"/>' : '<rect x="8" y="8" width="496" height="496" rx="116" fill="url(#bg)"/>') +
    '<rect width="512" height="512" fill="url(#geo)"/>' +
    (maskable ? '' : '<rect x="25" y="25" width="462" height="462" rx="102" fill="none" stroke="#e3c06a" stroke-opacity=".2" stroke-width="2"/>') +
    '<path d="M256 86 266 106 286 116 266 126 256 146 246 126 226 116 246 106Z" fill="#e3c06a" opacity=".82"/>' +
    '<text x="256" y="355" text-anchor="middle" font-family="KhattIcon,serif" font-size="' + (maskable ? 260 : 300) + '" fill="url(#gold)">خ</text>' +
    '</svg>';
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const options = process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };
  const browser = await require('playwright-core').chromium.launch(options);
  try {
    const page = await browser.newPage({ deviceScaleFactor: 1 });
    for (const [name, size, maskable] of [
      ['icon-192.png', 192, false], ['icon-512.png', 512, false],
      ['maskable-512.png', 512, true], ['apple-touch-icon.png', 180, false]
    ]) {
      await page.setViewportSize({ width: size, height: size });
      await page.setContent(artwork(maskable));
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(OUT, name) });
      console.log(name + ' : ' + size + ' × ' + size);
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
