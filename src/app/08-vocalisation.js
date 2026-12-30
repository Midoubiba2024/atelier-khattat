  // ------------------------------------------------------------------ vocalisation d'un texte inconnu de la bibliothèque
  // Coran d'abord (recherche exacte), puis Claude s'il est là, sinon le modèle hors ligne de site/voc.js.
  // Le texte ne quitte pas l'appareil, sauf dans la version Claude où il est envoyé à Claude.
  const VOC_MAX = 2000;
  let vocWorker = null, vocMain = null, vocSeq = 0;
  const vocWait = new Map();
  function vocReceive(m) {
    const w = vocWait.get(m.id);
    if (!w) return;
    if (m.step) { if (w.onStep) w.onStep(m); return; }
    vocWait.delete(m.id);
    if (m.error) w.reject(new Error(m.error)); else w.resolve(m.ok);
  }
  // Worker interdit ou absent (page intégrée ailleurs) : le même fichier travaille dans la page
  async function vocOnPage(q) {
    try {
      if (!window.KhattVoc) await loadScript('voc.js');
      vocMain = vocMain || window.KhattVoc.service(vocReceive);
      vocMain(q);
    } catch (e) { vocReceive({ id: q.id, error: 'voc.js' }); }
  }
  function vocStart() {
    if (vocWorker || vocMain) return;
    try {
      const w = vocWorker = new Worker('voc.js');
      w.onmessage = e => { w.alive = true; vocReceive(e.data); };
      w.onerror = e => {
        e.preventDefault();
        if (vocWorker !== w) return;
        w.terminate(); vocWorker = null;
        const waiting = Array.from(vocWait.values());
        if (w.alive) { vocWait.clear(); waiting.forEach(x => x.reject(new Error('voc.js'))); return; }
        vocMain = null;
        waiting.forEach(x => vocOnPage(x.q));
      };
    } catch (e) { vocWorker = null; }
  }
  function vocCall(q, onStep) {
    return new Promise((resolve, reject) => {
      q.id = ++vocSeq; q.base = new URL('.', document.baseURI).href;
      vocWait.set(q.id, { q, resolve, reject, onStep });
      vocStart();
      if (vocWorker) vocWorker.postMessage(q); else vocOnPage(q);
    });
  }
  // « Arrêter » : le calcul en cours est abandonné, le prochain repart d'un Worker neuf
  function vocStop() {
    if (vocWorker) { vocWorker.terminate(); vocWorker = null; }
    const waiting = Array.from(vocWait.values());
    vocWait.clear();
    waiting.forEach(x => x.reject(Object.assign(new Error('arrêt'), { code: 'cancelled' })));
  }

  // résultat de la dernière vocalisation : source, autres lectures, orthographe avec hamza, lettres douteuses.
  // Il ne vaut que pour ces lettres-là : dès que le texte change, il n'est plus montré.
  let vocInfo = null;
  const basesOf = t => clusters(t).map(c => c.base).join('');
  const vocNow = () => vocInfo && K.hasTashkil(S.text) && basesOf(S.text) === vocInfo.bases ? vocInfo : null;
  const vocDoubt = i => { const v = vocNow(); return v ? v.doubts.find(d => d.i === i) : null; };
  function vocSettle(i) { const v = vocNow(); if (v) { v.doubts = v.doubts.filter(d => d.i !== i); syncVoc(); } }
  function setVocText(v, info) {
    txt.value = v; S.text = v; showTashkil();
    vocInfo = info ? Object.assign({ refs: [], others: [], fixed: '', doubts: [] }, info, { bases: basesOf(v) }) : null;
    textChanged(true); commitHist();
  }
  const refName = r => { const [s, v] = r.split(':'); return 'sourate ' + s + (v.includes('-') ? ', versets ' + v.replace('-', ' à ') : ', verset ' + v); };
  // seulement les mots qui changent : c'est ce que l'utilisateur doit comparer
  function changedWords(to) {
    const a = S.text.split(/\s+/), b = to.split(/\s+/);
    return tkSample(b.filter((w, i) => w !== a[i]).join(' ')) || tkSample(to);
  }
  function syncVoc() {
    const box = $('#tkVoc'), v = vocNow();
    box.innerHTML = '';
    box.hidden = !v || !(v.refs.length || v.others.length || v.fixed || v.doubts.length);
    if (box.hidden) return;
    const line = html => { const p = document.createElement('p'); p.innerHTML = html; box.appendChild(p); return p; };
    const button = (p, label, ar, fn) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip';
      if (ar) { b.lang = 'ar'; b.dir = 'rtl'; }
      b.textContent = label; b.addEventListener('click', fn); p.appendChild(b);
    };
    if (v.refs.length) line('Coran, ' + esc(v.refs.slice(0, 4).map(refName).join(' ; ')) + (v.refs.length > 4 ? '…' : '') + ' : texte du <a href="https://tanzil.net/" target="_blank" rel="noopener">projet Tanzil</a>.');
    if (v.others.length) {
      const p = line('Autre lecture possible, selon le passage : ');
      v.others.slice(0, 3).forEach(o => button(p, changedWords(o), true, () => setVocText(o, { refs: v.refs, others: [S.text].concat(v.others.filter(x => x !== o)), doubts: v.doubts })));
    }
    if (v.fixed) button(line('Il manque sans doute des hamzas. Vos lettres n’ont pas changé. Pour les ajouter : '), changedWords(v.fixed), true, () => setVocText(v.fixed, { refs: v.refs, doubts: v.doubts }));
    if (v.doubts.length) {
      const n = v.doubts.length;
      button(line((n > 1 ? n + ' lettres à vérifier' : 'Une lettre à vérifier') + ' : l’atelier hésite, surtout sur les fins de mots. '), 'Vérifier', false, () => {
        tkSel = v.doubts[0].i; showTkPanel(true);
        $('#tkPanel').scrollIntoView({ block: 'nearest' });
      });
    }
  }

  // signes de « b » là où « locked » le demande, sinon ceux de « a » (mêmes lettres des deux côtés)
  function lockMarks(a, b, locked) {
    const A = clusters(a), B = clusters(b);
    if (A.length !== B.length) return a;
    for (const i of locked) A[i].marks = B[i].marks;
    return joinClusters(A);
  }
  // lettres corrigées par l'une ou l'autre étape
  function mixLetters(v, list) {
    const V = clusters(v);
    for (const f of list) if (f) clusters(f).forEach((c, i) => { if (V[i] && c.base !== V[i].base && isLetterCh(V[i].base)) V[i].base = c.base; });
    const out = joinClusters(V);
    return out === v ? '' : out;
  }
  const VOC_ERR = {
    not_granted: '', sampling_disabled: '', not_declared: '', capability_disabled: '', capability_removed: '',
    rate_limited: 'Trop de demandes pour le moment : réessayez dans un instant.',
    session_expired: 'Votre session Claude a expiré : reconnectez-vous puis réessayez.',
    refused: 'Ce texte n’a pas pu être vocalisé.',
    letters: 'La proposition modifiait des lettres : elle n’a pas été appliquée. Réessayez ou utilisez l’éditeur lettre par lettre.'
  };
  // Vocalise tout le texte. « from » : texte de départ si une partie est déjà connue (bibliothèque).
  async function vocalise(from) {
    if (tkCtl) return;
    const src = S.text, start = from || src;
    if (!src.trim()) { tkStatus('Écrivez d’abord une phrase en arabe.', 'err'); return; }
    if (src.length > VOC_MAX) { tkStatus('Texte trop long pour la vocalisation automatique (' + VOC_MAX.toLocaleString('fr-FR') + ' caractères au plus).', 'err'); return; }
    const ctl = tkCtl = new AbortController(), btns = [$('#tkAuto'), $('#tkToggle')];
    btns.forEach(b => { b.setAttribute('aria-busy', 'true'); b.disabled = true; });
    $('#tkStop').hidden = false;
    ctl.signal.addEventListener('abort', vocStop);
    try {
      tkStatus('Recherche dans le Coran…');
      const q = await vocCall({ op: 'coran', text: start }).catch(e => { if (e.code) throw e; return null; });
      let v = q ? q.v : start, how = 'coran', doubts = [], fixes = [q && q.fixed];
      if (!q || q.done.length < q.total) {
        how = '';
        if (tkClaude) {
          try { v = lockMarks(await claudeMarks(v, ctl), v, q ? q.locked : []); how = 'claude'; }
          catch (e) {
            if (VOC_ERR[e && e.code] !== '') throw e;
            $('#tkAuto').hidden = true; tkClaude = false;
          }
        }
        if (!how) {
          tkStatus('Vocalisation sur votre appareil…');
          const r = await vocCall({ op: 'modele', text: v, done: q ? q.done : [], extra: Array.from(tkCatalogue().values()) }, m => {
            const pc = Math.min(100, Math.round(100 * m.done / m.total)) + ' %';
            tkStatus(m.step === 'load' ? 'Premier usage : téléchargement du moteur de vocalisation (' + (m.total / 1e6).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' Mo)… ' + pc
              : 'Vocalisation sur votre appareil…' + (m.total > 1 ? ' ' + pc : ''));
          });
          v = r.v; doubts = r.doubts; fixes.push(r.fixed); how = 'modele';
        }
      }
      if (S.text !== src) { tkStatus('Le texte a changé pendant la vocalisation : relancez-la.'); return; }
      const whole = q && q.done.length === q.total;
      setVocText(v, { refs: q ? q.refs : [], others: whole ? q.others : [], fixed: mixLetters(v, fixes), doubts });
      const undo = ' « Annuler » revient au texte d’avant.';
      if (how === 'coran') tkStatus('Tashkīl ajouté d’après le texte du Coran.' + undo, 'ok');
      else if (how === 'claude') tkStatus('Tashkīl ajouté. Vérifiez-le et corrigez une lettre au besoin avec l’éditeur ;' + undo, 'ok');
      else tkStatus('Tashkīl proposé par calcul : relisez-le avant d’imprimer.' + undo, 'ok');
    } catch (e) {
      const c = e && e.code;
      if (c === 'cancelled' || ctl.signal.aborted) tkStatus('Vocalisation arrêtée.');
      else if (VOC_ERR[c]) tkStatus(VOC_ERR[c], 'err');
      else if (c) tkStatus('La vocalisation a échoué (' + c + '). Réessayez.', 'err');
      else {
        showTkPanel(true, true);
        tkStatus('Le moteur de vocalisation n’a pas pu être chargé : vérifiez la connexion, puis réessayez. En attendant, ajoutez les signes lettre par lettre ci-dessous.', 'err');
      }
    } finally {
      btns.forEach(b => { b.removeAttribute('aria-busy'); b.disabled = false; });
      $('#tkStop').hidden = true;
      tkCtl = null;
      syncTkUI(); syncTkLevels();
    }
  }
