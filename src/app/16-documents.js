  // ------------------------------------------------------------------ documents Word, PDF et texte
  let docBuilt = false, docLibsP = null, docTimer = 0, docRaf = 0, docRender = 0, docPage = 0, docName = 'document';
  /** @type {any} */
  let docLayout = null;
  let docWidths = { key: '', map: new Map() };
  // Formats de page en millimètres (largeur, hauteur en portrait)
  const DOC_FORMATS = { a3: [297, 420], a4: [210, 297], a5: [148, 210], b5: [176, 250], letter: [215.9, 279.4], legal: [215.9, 355.6] };
  const DOC_MM = 96 / 25.4;

  function docMessage(message, error) {
    const el = $('#docStatus');
    el.textContent = message || '';
    el.classList.toggle('err', !!error);
  }
  function docOptions() {
    const sizePt = Math.min(72, Math.max(8, +$('#docSize').value || 22));
    const format = DOC_FORMATS[$('#docFormat').value] || DOC_FORMATS.a4;
    let W = format[0] * DOC_MM, H = format[1] * DOC_MM;
    if ($('#docOrientation').value === 'landscape') [W, H] = [H, W];
    return {
      fontId: $('#docFont').value, sizePt, size: sizePt * 96 / 72,
      color: $('#docColor').value, bg: $('#docBg').value, align: $('#docAlign').value,
      W, H, orientation: $('#docOrientation').value,
      lineHeight: +$('#docLineHeight').value,
      margin: +$('#docMargin').value * DOC_MM
    };
  }
  function docLibraries() {
    if (!docLibsP) {
      docLibsP = loadScript('vendor/documents.js').then(() => {
        if (!window.DocumentLibs) throw new Error('lecteurs de documents absents');
        window.DocumentLibs.pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('vendor/pdf.worker.js', document.baseURI).href;
        return window.DocumentLibs;
      }).catch(e => { docLibsP = null; throw e; });
    }
    return docLibsP;
  }
  function docPlainText(buf) {
    const bytes = new Uint8Array(buf);
    if (bytes[0] === 0xFF && bytes[1] === 0xFE) return new TextDecoder('utf-16le').decode(bytes.subarray(2));
    if (bytes[0] === 0xFE && bytes[1] === 0xFF) return new TextDecoder('utf-16be').decode(bytes.subarray(2));
    try { return new TextDecoder('utf-8', { fatal: true }).decode(bytes); }
    catch (e) { return new TextDecoder('windows-1256').decode(bytes); }
  }
  async function docRead(file) {
    const ext = (file.name.split('.').pop() || '').toLowerCase();
    const buf = await file.arrayBuffer();
    let text = '';
    if (['txt', 'text', 'md'].includes(ext)) text = docPlainText(buf);
    else if (ext === 'docx') {
      const { mammoth } = await docLibraries();
      text = (await mammoth.extractRawText({ arrayBuffer: buf })).value;
    } else if (ext === 'pdf') {
      const { pdfjsLib } = await docLibraries();
      const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buf) }).promise;
      const pages = [];
      for (let n = 1; n <= pdf.numPages; n++) {
        const page = await pdf.getPage(n), content = await page.getTextContent();
        let part = '';
        for (const item of content.items) part += item.str + (item.hasEOL ? '\n' : ' ');
        pages.push(part.trim());
        docMessage('Lecture du PDF : page ' + n + ' / ' + pdf.numPages);
      }
      text = pages.join('\n\n');
    } else if (ext === 'doc') throw new Error('L’ancien format .doc n’est pas lu. Enregistrez le fichier en .docx puis importez-le.');
    else throw new Error('Choisissez un fichier .docx, .pdf, .txt, .text ou .md.');
    text = text.replace(/\r\n?/g, '\n').replace(/\u0000/g, '').trim();
    if (!text) throw new Error('Aucun texte récupérable dans ce fichier. Un PDF scanné doit d’abord passer par une reconnaissance de texte (OCR).');
    return text;
  }
  async function onDocFile(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = '';
    if (!file) return;
    try {
      docMessage('Lecture de « ' + file.name + ' »…');
      const text = await docRead(file);
      docName = file.name.replace(/\.[^.]+$/, '') || 'document';
      $('#docText').value = text;
      $('#docFileInfo').textContent = file.name + ' · ' + nf0.format(text.length) + ' caractères';
      docMessage('Texte importé. Choisissez maintenant l’écriture et la présentation.');
      docPage = 0;
      docRefresh().catch(() => {});
    } catch (e) {
      console.warn(e);
      docMessage(e.message || 'Ce fichier n’a pas pu être lu.', true);
    }
  }

  // Mesures : largeur d'un mot en unités de police, gardée tant que l'écriture ne change pas (indépendante de la taille)
  function docMeasurer(hb, font) {
    if (docWidths.key !== font.id) docWidths = { key: font.id, map: new Map() };
    const map = docWidths.map;
    return text => {
      let width = map.get(text);
      if (width === undefined) {
        width = K.layoutText(hb, text, { features: font.feat })[0].width;
        if (map.size > 200000) map.clear();
        map.set(text, width);
      }
      return width;
    };
  }
  function docWrap(measure, paragraph, maxWidth) {
    if (!paragraph.trim()) return [''];
    const space = measure(' '), words = paragraph.trim().split(/\s+/), lines = [];
    let line = '', lineWidth = 0;
    for (const word of words) {
      const width = measure(word);
      if (width > maxWidth) {
        if (line) { lines.push(line); line = ''; lineWidth = 0; }
        let piece = '';
        for (const ch of word) {
          if (piece && measure(piece + ch) > maxWidth) { lines.push(piece); piece = ch; }
          else piece += ch;
        }
        line = piece; lineWidth = measure(piece);
      } else if (line && lineWidth + space + width > maxWidth) {
        lines.push(line); line = word; lineWidth = width;
      } else {
        line = line ? line + ' ' + word : word;
        lineWidth += (lineWidth ? space : 0) + width;
      }
    }
    if (line) lines.push(line);
    return lines;
  }
  // Coupure en lignes : refaite seulement si le texte, l'écriture ou le rapport largeur utile / taille change.
  // Couleurs, alignement, interligne et hauteur de page réutilisent les lignes déjà coupées.
  async function docLines(o, font, hb, text, stale) {
    const maxWidth = (o.W - 2 * o.margin) * hb.upem / o.size;
    const key = font.id + '|' + maxWidth.toFixed(2);
    if (docLayout && docLayout.key === key && docLayout.text === text) return docLayout;
    const measure = docMeasurer(hb, font), lines = [], paragraphs = text.split('\n');
    let tick = performance.now();
    for (const paragraph of paragraphs) {
      for (const line of docWrap(measure, paragraph, maxWidth)) lines.push(line);
      if (performance.now() - tick > 12) {
        await sleep(0);
        if (stale && stale()) return null;
        tick = performance.now();
      }
    }
    const missing = docLayout && docLayout.text === text && docLayout.fontId === font.id ? docLayout.missing : K.checkSupport(hb, text).missing;
    return (docLayout = { key, text, fontId: font.id, lines, missing });
  }
  function docGeometry(o, hb, lines) {
    const advance = (hb.ascender - hb.descender + Math.max(0, hb.lineGap)) * o.lineHeight * o.size / hb.upem;
    const perPage = Math.max(1, Math.floor((o.H - 2 * o.margin) / advance));
    return { perPage, pageCount: Math.ceil(lines.length / perPage) };
  }
  function docBuildPage(o, font, hb, lines, perPage, p) {
    const part = lines.slice(p * perPage, (p + 1) * perPage);
    const t = K.buildText(hb, part.join('\n'), { size: o.size, lineHeight: o.lineHeight, align: o.align, features: font.feat, color: false });
    const x = o.align === 'right' ? o.W - o.margin - t.width : o.align === 'center' ? (o.W - t.width) / 2 : o.margin;
    const y = o.margin - Math.min(0, t.bbox.y);
    return {
      W: o.W, H: o.H, mmPerPx: KX.PX2MM,
      layers: [
        { role: 'bg', path: [0, 0, 0, 1, o.W, 0, 1, o.W, o.H, 1, 0, o.H, 4], fill: { type: 'solid', color: o.bg } },
        { role: 'text', path: K.transformPath(t.cmds, 1, x, y), fill: { type: 'solid', color: o.color } }
      ]
    };
  }
  async function docPrepare(stale) {
    const text = $('#docText').value.replace(/\r\n?/g, '\n');
    if (!text.trim()) return null;
    const o = docOptions(), font = fontById(o.fontId);
    if (!font) throw new Error('Choisissez une écriture.');
    await ensureFont(font, true);
    const hb = hbFor(font), layout = await docLines(o, font, hb, text, stale);
    if (!layout) return null;
    return Object.assign({ o, font, hb, lines: layout.lines, missing: layout.missing }, docGeometry(o, hb, layout.lines));
  }
  async function docMakePages() {
    const d = await docPrepare();
    if (!d) return { pages: [], pageCount: 0 };
    const pages = [];
    for (let p = 0; p < d.pageCount; p++) {
      pages.push(docBuildPage(d.o, d.font, d.hb, d.lines, d.perPage, p));
      docMessage('Création du PDF : page ' + (p + 1) + ' / ' + d.pageCount);
      if (p % 2) await sleep(0);
    }
    return { pages, pageCount: d.pageCount };
  }
  function docShowNav(pageCount) {
    $('#docNav').hidden = pageCount < 2;
    $('#docPageNo').textContent = 'Page ' + (docPage + 1) + ' / ' + pageCount;
    $('#docPrev').disabled = docPage <= 0;
    $('#docNext').disabled = docPage >= pageCount - 1;
  }
  async function docRefresh() {
    const number = ++docRender;
    try {
      const d = await docPrepare(() => number !== docRender);
      if (number !== docRender) return;
      if (!d) {
        docPage = 0;
        $('#docPages').textContent = 'Ajoutez un texte pour voir la première page.';
        $('#docPreview').innerHTML = '<div class="doc-empty">Votre document apparaîtra ici.</div>';
        docShowNav(0);
        return;
      }
      docPage = Math.max(0, Math.min(docPage, d.pageCount - 1));
      $('#docPages').textContent = d.pageCount + (d.pageCount > 1 ? ' pages' : ' page') + ' · ' + d.font.name;
      $('#docPreview').innerHTML = KX.sceneToSVG(docBuildPage(d.o, d.font, d.hb, d.lines, d.perPage, docPage), { title: docName });
      docShowNav(d.pageCount);
      if (d.missing.length) docMessage('Caractères absents de cette police : ' + d.missing.slice(0, 12).join(' ') + (d.missing.length > 12 ? '…' : ''), true);
      else if (!$('#docStatus').classList.contains('err')) docMessage('');
    } catch (e) {
      if (number === docRender) docMessage(e.message || 'L’aperçu n’a pas pu être créé.', true);
      throw e;
    }
  }
  // Saisie du texte : court délai. Réglages : à l'image suivante, les lignes déjà coupées sont réutilisées.
  function docSchedule(delay) {
    clearTimeout(docTimer);
    cancelAnimationFrame(docRaf);
    const run = () => { docRefresh().catch(() => {}); };
    if (delay) docTimer = setTimeout(run, delay);
    else docRaf = requestAnimationFrame(run);
  }
  // Couleurs : appliquées directement sur la page affichée, sans remise en page
  function docRecolor() {
    const svg = $('#docPreview svg');
    if (!svg) return;
    const text = svg.querySelector('[id="texte"]'), bg = svg.querySelector('[id="fond"]');
    if (text) text.setAttribute('fill', $('#docColor').value);
    if (bg) bg.setAttribute('fill', $('#docBg').value);
  }
  function docTurn(step) {
    docPage = Math.max(0, docPage + step);
    docRefresh().catch(() => {});
  }
  function docBase() { return (docName || 'document').replace(/[\\/:*?"<>|]/g, '-').slice(0, 80) + '-khattat'; }
  function docBusy(busy) {
    for (const b of [$('#docPdf'), $('#docWord'), $('#docFile')]) b.disabled = busy;
  }
  async function docExportPDF() {
    docBusy(true);
    try {
      docMessage('Création du PDF vectoriel…');
      const result = await docMakePages();
      if (!result.pages.length) throw new Error('Ajoutez d’abord un texte ou importez un fichier.');
      const bytes = await KX.pagesToPDF(result.pages, { title: docName });
      await saveFile(docBase() + '.pdf', new Blob([bytes], { type: 'application/pdf' }));
      docMessage('Le PDF de ' + result.pageCount + (result.pageCount > 1 ? ' pages' : ' page') + ' est prêt.');
    } catch (e) { docMessage(e.message || 'Le PDF n’a pas pu être créé.', true); }
    finally { docBusy(false); }
  }
  async function docExportWord() {
    docBusy(true);
    try {
      const text = $('#docText').value.trim();
      if (!text) throw new Error('Ajoutez d’abord un texte ou importez un fichier.');
      docMessage('Création du document Word…');
      const { docx: D } = await docLibraries(), o = docOptions(), font = fontById(o.fontId);
      const bold = /gras|noir|bold|black|heavy/i.test(font.name), italics = /italique|italic|oblique/i.test(font.name);
      const fontName = font.fname || font.name, color = o.color.slice(1).toUpperCase();
      const run = textRun => new D.TextRun({
        text: textRun, font: { ascii: fontName, hAnsi: fontName, cs: fontName, eastAsia: fontName },
        size: o.sizePt * 2, sizeComplexScript: o.sizePt * 2, color,
        bold, boldComplexScript: bold, italics, italicsComplexScript: italics,
        rightToLeft: true, complexScript: true
      });
      const alignment = { right: D.AlignmentType.RIGHT, center: D.AlignmentType.CENTER, left: D.AlignmentType.LEFT }[o.align];
      const children = text.replace(/\r\n?/g, '\n').split('\n').map(line => new D.Paragraph({
        children: line ? [run(line)] : [], alignment, bidirectional: true,
        spacing: { line: Math.round(o.lineHeight * 240), after: 0 }
      }));
      const margin = Math.round(o.margin * 15), size = {
        width: Math.round(o.W * 15), height: Math.round(o.H * 15),
        orientation: o.orientation === 'landscape' ? D.PageOrientation.LANDSCAPE : D.PageOrientation.PORTRAIT
      };
      const document = new D.Document({
        creator: 'Atelier Khattat', title: docName, description: 'Document mis en forme avec Atelier Khattat',
        background: { color: o.bg.slice(1).toUpperCase() },
        sections: [{ properties: { page: { size, margin: { top: margin, right: margin, bottom: margin, left: margin } } }, children }]
      });
      const blob = await D.Packer.toBlob(document);
      await saveFile(docBase() + '.docx', blob);
      docMessage('Le document Word est prêt.');
    } catch (e) {
      console.warn(e);
      docMessage(e.message || 'Le Word n’a pas pu être créé.', true);
    } finally { docBusy(false); }
  }

  function initDocuments() {
    if (docBuilt) return;
    docBuilt = true;
    const select = $('#docFont');
    for (const family of FAMILIES.filter(f => !['all', 'fav', 'mine'].includes(f.id))) {
      const fonts = FONTS.filter(f => f.fam === family.id && !f.user);
      if (!fonts.length) continue;
      const group = document.createElement('optgroup');
      group.label = family.fr + (family.ar ? ' · ' + family.ar : '');
      for (const font of fonts) {
        const option = document.createElement('option');
        option.value = font.id; option.textContent = font.name;
        group.appendChild(option);
      }
      select.appendChild(group);
    }
    select.value = fontById(S.fontId) && !currentFont().user ? S.fontId : 'aref-ruqaa';
    $('#docFile').addEventListener('change', onDocFile);
    $('#docText').addEventListener('input', () => docSchedule(150));
    for (const id of ['docFont', 'docSize', 'docAlign', 'docFormat', 'docOrientation']) $('#' + id).addEventListener('input', () => docSchedule());
    for (const id of ['docColor', 'docBg']) $('#' + id).addEventListener('input', docRecolor);
    $('#docPrev').addEventListener('click', () => docTurn(-1));
    $('#docNext').addEventListener('click', () => docTurn(1));
    $('#docLineHeight').addEventListener('input', () => { $('#docLineHeightVal').textContent = nf1.format(+$('#docLineHeight').value); docSchedule(); });
    $('#docMargin').addEventListener('input', () => { $('#docMarginVal').textContent = $('#docMargin').value + ' mm'; docSchedule(); });
    $('#docPdf').addEventListener('click', docExportPDF);
    $('#docWord').addEventListener('click', docExportWord);
  }
