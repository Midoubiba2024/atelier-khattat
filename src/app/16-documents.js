  // ------------------------------------------------------------------ documents Word, PDF et texte
  let docBuilt = false, docLibsP = null, docTimer = 0, docRender = 0, docName = 'document';
  const DOC_FORMATS = { a4: [794, 1123], a5: [559, 794], letter: [816, 1056] };

  function docMessage(message, error) {
    const el = $('#docStatus');
    el.textContent = message || '';
    el.classList.toggle('err', !!error);
  }
  function docOptions() {
    const sizePt = Math.min(72, Math.max(8, +$('#docSize').value || 22));
    let W = DOC_FORMATS[$('#docFormat').value][0], H = DOC_FORMATS[$('#docFormat').value][1];
    if ($('#docOrientation').value === 'landscape') [W, H] = [H, W];
    return {
      fontId: $('#docFont').value, sizePt, size: sizePt * 96 / 72,
      color: $('#docColor').value, bg: $('#docBg').value, align: $('#docAlign').value,
      W, H, orientation: $('#docOrientation').value,
      lineHeight: +$('#docLineHeight').value,
      margin: +$('#docMargin').value * 96 / 25.4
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
      docRefresh().catch(() => {});
    } catch (e) {
      console.warn(e);
      docMessage(e.message || 'Ce fichier n’a pas pu être lu.', true);
    }
  }

  function docWrap(hb, paragraph, size, maxWidth, features) {
    if (!paragraph.trim()) return [''];
    const scale = size / hb.upem;
    const measure = text => K.layoutText(hb, text, { features })[0].width * scale;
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
  async function docMakePages(previewOnly) {
    const text = $('#docText').value.replace(/\r\n?/g, '\n');
    if (!text.trim()) return { pages: [], pageCount: 0, font: null, missing: [] };
    const o = docOptions(), font = fontById(o.fontId);
    if (!font) throw new Error('Choisissez une écriture.');
    await ensureFont(font, true);
    const hb = hbFor(font), contentW = o.W - 2 * o.margin, contentH = o.H - 2 * o.margin;
    const lines = [], paragraphs = text.split('\n');
    for (let i = 0; i < paragraphs.length; i++) {
      lines.push(...docWrap(hb, paragraphs[i], o.size, contentW, font.feat));
      if (i && i % 200 === 0) await sleep(0);
    }
    const advance = (hb.ascender - hb.descender + Math.max(0, hb.lineGap)) * o.lineHeight * o.size / hb.upem;
    const perPage = Math.max(1, Math.floor(contentH / advance)), pageCount = Math.ceil(lines.length / perPage), pages = [];
    const toBuild = previewOnly ? Math.min(1, pageCount) : pageCount;
    for (let p = 0; p < toBuild; p++) {
      const part = lines.slice(p * perPage, (p + 1) * perPage);
      const t = K.buildText(hb, part.join('\n'), { size: o.size, lineHeight: o.lineHeight, align: o.align, features: font.feat, color: false });
      const x = o.align === 'right' ? o.W - o.margin - t.width : o.align === 'center' ? (o.W - t.width) / 2 : o.margin;
      const y = o.margin - Math.min(0, t.bbox.y);
      pages.push({
        W: o.W, H: o.H, mmPerPx: KX.PX2MM,
        layers: [
          { role: 'bg', path: [0, 0, 0, 1, o.W, 0, 1, o.W, o.H, 1, 0, o.H, 4], fill: { type: 'solid', color: o.bg } },
          { role: 'text', path: K.transformPath(t.cmds, 1, x, y), fill: { type: 'solid', color: o.color } }
        ]
      });
      if (!previewOnly) {
        docMessage('Création du PDF : page ' + (p + 1) + ' / ' + pageCount);
        if (p % 2) await sleep(0);
      }
    }
    return { pages, pageCount, font, missing: K.checkSupport(hb, text).missing };
  }
  async function docRefresh() {
    const number = ++docRender;
    try {
      const result = await docMakePages(true);
      if (number !== docRender) return result;
      $('#docPages').textContent = result.pageCount ? (result.pageCount + (result.pageCount > 1 ? ' pages · aperçu de la première' : ' page')) + ' · ' + result.font.name : 'Ajoutez un texte pour voir la première page.';
      $('#docPreview').innerHTML = result.pages.length ? KX.sceneToSVG(result.pages[0], { title: docName }) : '<div class="doc-empty">Votre document apparaîtra ici.</div>';
      if (result.missing.length) docMessage('Caractères absents de cette police : ' + result.missing.slice(0, 12).join(' ') + (result.missing.length > 12 ? '…' : ''), true);
      else if (!$('#docStatus').classList.contains('err')) docMessage('');
      return result;
    } catch (e) {
      if (number === docRender) docMessage(e.message || 'L’aperçu n’a pas pu être créé.', true);
      throw e;
    }
  }
  function docSchedule() {
    clearTimeout(docTimer);
    docTimer = setTimeout(() => { docRefresh().catch(() => {}); }, 250);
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
    $('#docText').addEventListener('input', docSchedule);
    for (const id of ['docFont', 'docSize', 'docAlign', 'docColor', 'docBg', 'docFormat', 'docOrientation']) $('#' + id).addEventListener('input', docSchedule);
    $('#docLineHeight').addEventListener('input', () => { $('#docLineHeightVal').textContent = nf1.format(+$('#docLineHeight').value); docSchedule(); });
    $('#docMargin').addEventListener('input', () => { $('#docMarginVal').textContent = $('#docMargin').value + ' mm'; docSchedule(); });
    $('#docPdf').addEventListener('click', docExportPDF);
    $('#docWord').addEventListener('click', docExportWord);
  }
