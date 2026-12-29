'use strict';
const assert = require('node:assert/strict');
const fs = require('fs');
const { launch, BASE, out } = require('./env');

function pdfFixture(text) {
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${Buffer.byteLength('BT /F1 18 Tf 72 720 Td (' + text + ') Tj ET')} >>\nstream\nBT /F1 18 Tf 72 720 Td (${text}) Tj ET\nendstream`
  ];
  let pdf = '%PDF-1.4\n', offsets = [0];
  objects.forEach((object, i) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += (i + 1) + ' 0 obj\n' + object + '\nendobj\n';
  });
  const xref = Buffer.byteLength(pdf);
  pdf += 'xref\n0 ' + (objects.length + 1) + '\n0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  pdf += 'trailer\n<< /Size ' + (objects.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n';
  return Buffer.from(pdf, 'latin1');
}

(async () => {
  const dir = out('documents');
  const D = require('docx');
  const docxFixture = await D.Packer.toBuffer(new D.Document({ sections: [{ children: [
    new D.Paragraph('بسم الله الرحمن الرحيم'),
    new D.Paragraph('وَقُل رَّبِّ زِدْنِي عِلْمًا')
  ] }] }));
  const browser = await launch();
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, acceptDownloads: true });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(BASE + 'index.html');
    await page.waitForSelector('#stage svg path');
    await page.selectOption('#spaceSel', 'documents');
    await page.waitForSelector('#documents:not([hidden])');
    assert(await page.$eval('#docFont', select => select.options.length === 305));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

    await page.setInputFiles('#docFile', { name: 'texte.txt', mimeType: 'text/plain', buffer: Buffer.from('السلام عليكم', 'utf8') });
    await page.waitForFunction(() => document.querySelector('#docText').value === 'السلام عليكم');
    await page.setInputFiles('#docFile', { name: 'source.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', buffer: docxFixture });
    await page.waitForFunction(() => document.querySelector('#docText').value.includes('زِدْنِي'));
    assert((await page.inputValue('#docText')).includes('بسم الله الرحمن الرحيم'));
    await page.setInputFiles('#docFile', { name: 'source.pdf', mimeType: 'application/pdf', buffer: pdfFixture('Document PDF de test') });
    await page.waitForFunction(() => document.querySelector('#docText').value.includes('Document PDF de test')).catch(async error => {
      console.error('Import PDF : ' + await page.textContent('#docStatus'));
      throw error;
    });
    console.log('Imports TXT, Word et PDF vérifiés.');

    await page.setInputFiles('#docFile', { name: 'source.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', buffer: docxFixture });
    await page.waitForFunction(() => document.querySelector('#docText').value.includes('زِدْنِي'));
    await page.selectOption('#docFont', 'amiri-bold');
    await page.fill('#docSize', '28');
    await page.fill('#docColor', '#123456');
    await page.selectOption('#docAlign', 'center');
    await page.waitForSelector('#docPreview svg path');
    await page.waitForFunction(() => document.querySelector('#docPages').textContent.startsWith('1 page'));
    await page.waitForFunction(() => document.querySelector('#docPreview svg').outerHTML.includes('#123456'));

    const [pdfDownload] = await Promise.all([page.waitForEvent('download'), page.click('#docPdf')]);
    const pdfPath = dir + '/' + pdfDownload.suggestedFilename();
    await pdfDownload.saveAs(pdfPath);
    const pdf = fs.readFileSync(pdfPath);
    assert.equal(pdf.toString('ascii', 0, 5), '%PDF-');
    assert(pdf.length > 3000);
    assert(pdf.toString('latin1').includes('/Count 1'));

    const [wordDownload] = await Promise.all([page.waitForEvent('download'), page.click('#docWord')]);
    const wordPath = dir + '/' + wordDownload.suggestedFilename();
    await wordDownload.saveAs(wordPath);
    const word = fs.readFileSync(wordPath);
    assert.equal(word.toString('ascii', 0, 2), 'PK');
    const roundTrip = await require('mammoth').extractRawText({ buffer: word });
    assert(roundTrip.value.includes('بسم الله الرحمن الرحيم'));
    const zip = await require('jszip').loadAsync(word);
    const xml = await zip.file('word/document.xml').async('string');
    assert(xml.includes('w:val="123456"'));
    assert(xml.includes('w:val="56"'));
    assert(xml.includes('Amiri'));
    console.log('PDF vectoriel et Word modifiable, taille 28 pt et couleur #123456 vérifiés.');

    await page.fill('#docText', Array.from({ length: 36 }, (_, i) => 'سطر تجريبي رقم ' + (i + 1) + ' بسم الله الرحمن الرحيم').join('\n'));
    await page.fill('#docSize', '60');
    await page.waitForFunction(() => parseInt(document.querySelector('#docPages').textContent, 10) > 1);
    const [pagesDownload] = await Promise.all([page.waitForEvent('download'), page.click('#docPdf')]);
    const pagesPath = dir + '/pages.pdf';
    await pagesDownload.saveAs(pagesPath);
    const pageCount = +fs.readFileSync(pagesPath).toString('latin1').match(/\/Count (\d+)/)[1];
    assert(pageCount > 1);
    console.log('Pagination automatique vérifiée : ' + await page.textContent('#docPages'));

    const longText = Array.from({ length: 240 }, (_, i) => 'Paragraphe ' + (i + 1) + ' · ' + 'بسم الله الرحمن الرحيم '.repeat(45)).join('\n');
    assert(longText.length > 200000);
    await page.fill('#docSize', '8');
    await page.setInputFiles('#docFile', { name: 'volumineux.txt', mimeType: 'text/plain', buffer: Buffer.from(longText, 'utf8') });
    await page.waitForFunction(length => document.querySelector('#docText').value.length === length, longText.trim().length);
    await page.waitForFunction(() => document.querySelector('#docPages').textContent.includes('Amiri Gras')).catch(async error => {
      console.error('Document volumineux : ' + await page.textContent('#docStatus') + ' · ' + await page.textContent('#docPages'));
      throw error;
    });
    const [longDownload] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.click('#docPdf')]);
    const longPath = dir + '/volumineux.pdf';
    await longDownload.saveAs(longPath);
    const longCount = +fs.readFileSync(longPath).toString('latin1').match(/\/Count (\d+)/)[1];
    assert(longCount > 1);
    console.log('Texte volumineux accepté : ' + longText.length + ' caractères, PDF de ' + longCount + ' pages.');

    await page.fill('#docText', Array.from({ length: 230 }, (_, i) => 'سطر تجريبي رقم ' + (i + 1) + ' بسم الله الرحمن الرحيم').join('\n'));
    await page.fill('#docSize', '60');
    await page.waitForFunction(() => parseInt(document.querySelector('#docPages').textContent, 10) > 100);
    const [hundredDownload] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.click('#docPdf')]);
    const hundredPath = dir + '/plus-de-100-pages.pdf';
    await hundredDownload.saveAs(hundredPath);
    const hundredCount = +fs.readFileSync(hundredPath).toString('latin1').match(/\/Count (\d+)/)[1];
    assert(hundredCount > 100);
    console.log('PDF long exporté sans troncature : ' + hundredCount + ' pages.');
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
