// Vocalisation (tashkīl) hors ligne, sans envoyer le texte à un serveur :
//   1. Coran : recherche exacte dans le texte du projet Tanzil (site/voc/coran-tanzil-1.1.txt, copie conforme) ; rien n'est deviné ;
//   2. autres phrases : modèle ichkil 0.3 (licence MIT) exécuté ici en JavaScript, téléchargé au premier usage.
// Chargé comme Worker par src/app/08-vocalisation.js, ou comme simple script si les Workers sont interdits.
// Les lettres de l'utilisateur ne changent jamais ; l'orthographe corrigée (hamza) est seulement proposée.
(function (root) {
  'use strict';
  const SHADDA = 'ّ';
  // mêmes signes que K.isMark (src/engine.js) : les positions rendues à la page désignent les mêmes grappes
  const isMark = c => (c >= 0x064B && c <= 0x065F) || c === 0x0670 || (c >= 0x0610 && c <= 0x061A) ||
    (c >= 0x06D6 && c <= 0x06DC) || (c >= 0x06DF && c <= 0x06E4) || c === 0x06E7 || c === 0x06E8 || (c >= 0x06EA && c <= 0x06ED) ||
    (c >= 0x08CA && c <= 0x08E1) || (c >= 0x08E3 && c <= 0x08FF) || (c >= 0x0300 && c <= 0x036F) || (c >= 0xFE20 && c <= 0xFE2F);
  const NORM = { 'ٱ': 'ا', 'ی': 'ي', 'ک': 'ك', 'ہ': 'ه' };
  const isLetter = c => (c >= 'ء' && c <= 'غ') || (c >= 'ف' && c <= 'ي');
  // lettres confondues dans la recherche (une pour une, pour garder l'alignement) : hamza oubliée, ى / ي, ة / ه
  const FOLD = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ؤ': 'و', 'ئ': 'ي', 'ى': 'ي', 'ة': 'ه' };
  const HAMZA = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ؤ': 'و', 'ئ': 'ي' };
  const mapWord = (w, t) => Array.from(w, c => t[c] || c).join('');
  const fold = w => mapWord(w, FOLD), bareHamza = w => mapWord(w, HAMZA);

  // ---------------------------------------------------------------- texte
  // grappes (caractère + signes) et mots ; le tatwīl reste dans son mot sans compter comme lettre
  function parse(text) {
    const cl = [], words = [];
    for (const ch of Array.from(text)) {
      if (isMark(ch.codePointAt(0)) && cl.length) cl[cl.length - 1].m += ch;
      else cl.push({ b: ch, m: '' });
    }
    let w = null, open = true;
    cl.forEach((c, i) => {
      const l = NORM[c.b] || c.b;
      if (isLetter(l)) {
        if (!w) { w = { i: [], t: '', first: open, last: false }; words.push(w); open = false; }
        w.i.push(i); w.t += l;
      } else if (c.b !== 'ـ') {
        w = null;
        // début et fin de ligne ou de morceau ponctué ; les numéros de versets n'arrêtent pas une phrase
        if (!/[ \u00A0\u200B-\u200F٠-٩0-9﴿﴾۝]/.test(c.b)) { open = true; if (words.length) words[words.length - 1].last = true; }
      }
    });
    if (words.length) words[words.length - 1].last = true;
    return { cl, words };
  }
  const join = cl => cl.map(c => c.b + c.m).join('');
  const hasVowels = m => /[ً-ْٰ]/.test(m);
  const order = m => m.includes(SHADDA) ? SHADDA + m.replace(SHADDA, '') : m;
  // écrit les signes d'un mot (un par lettre) ; spell : écrit aussi ses lettres
  function setWord(cl, w, marks, spell) {
    w.i.forEach((i, k) => {
      cl[i].m = Array.from(cl[i].m).filter(c => !/[ً-ْٰ]/.test(c)).join('') + order(marks[k]);
      if (spell && NORM[cl[i].b] !== spell[k] && cl[i].b !== spell[k]) cl[i].b = spell[k];
    });
  }

  // ---------------------------------------------------------------- Coran
  function indexCoran(source) {
    const words = [], ids = [], verse = [], refs = [], at = new Map(), exact = new Map();
    for (const line of source.split('\n')) {
      const p = /^(\d+)\|(\d+)\|(.+)$/.exec(line.trim());
      if (!p) continue;
      if (p[2] === '1') { words.push(null); ids.push(''); verse.push(refs.length); }
      const list = parse(p[3]), n = refs.length;
      refs.push({ s: +p[1], v: +p[2], a: words.length, b: words.length + list.words.length });
      for (const w of list.words) {
        const k = fold(w.t);
        if (!at.has(k)) at.set(k, []);
        at.get(k).push(words.length);
        exact.set(w.t, (exact.get(w.t) || 0) + 1);
        ids.push(k); verse.push(n);
        words.push({ t: w.t, m: w.i.map(i => list.cl[i].m) });
      }
    }
    return { words, ids, verse, refs, at, exact };
  }
  // extrait pris au milieu d'un verset : l'assimilation avec le mot d'avant (رَّبِّ après وَقُل) n'a plus lieu, la première
  // lettre perd sa chadda ; un passage qui commence avec un verset reste exactement celui du texte officiel
  function excerpt(Q, p, n) {
    const out = Q.words.slice(p, p + n).map(w => ({ t: w.t, m: w.m }));
    if (Q.refs[Q.verse[p]].a !== p) out[0] = { t: out[0].t, m: out[0].m.map((m, k) => k ? m : m.replace(SHADDA, '')) };
    return out;
  }
  const isVerse = (Q, p, n) => {
    const a = Q.refs[Q.verse[p]], b = Q.refs[Q.verse[p + n - 1]];
    return (a.a === p || (a.v === 1 && a.s !== 1 && a.s !== 9 && a.a + 4 === p)) && b.b === p + n;
  };
  // Passages du Coran dans le texte. Un passage est retenu s'il fait au moins 4 mots, ou 3 mots formant une ligne ou un
  // morceau entier, ou si le texte est exactement un verset. En dessous, la même suite de mots peut venir d'ailleurs.
  function coran(Q, text) {
    const { cl, words } = parse(text), N = words.length, key = words.map(w => fold(w.t));
    const done = [], refs = [], runs = [];
    for (let i = 0; i < N;) {
      let best = 0, hits = [];
      for (const p of Q.at.get(key[i]) || []) {
        let n = 1;
        while (i + n < N && Q.ids[p + n] === key[i + n]) n++;
        if (n > best) { best = n; hits = [p]; } else if (n === best) hits.push(p);
      }
      const all = best === N;
      if (!(best >= 4 || (best === 3 && words[i].first && words[i + 2].last) || (all && best && hits.some(p => isVerse(Q, p, best))))) { i++; continue; }
      const variants = new Map();
      for (const p of hits) {
        const x = excerpt(Q, p, best), k = x.map(w => w.t + w.m.join('.')).join(' ');
        const same = x.filter((w, j) => w.t === words[i + j].t).length;
        const v = variants.get(k) || { x, p, n: 0, same };
        v.n++; variants.set(k, v);
      }
      // d'abord l'orthographe la plus proche de celle du texte, puis la plus fréquente
      const list = Array.from(variants.values()).sort((a, b) => b.same - a.same || b.n - a.n);
      runs.push({ i, n: best, list: list.filter(v => v.same === list[0].same) });
      const r = Q.refs[Q.verse[list[0].p]], e = Q.refs[Q.verse[list[0].p + best - 1]];
      refs.push(r.s + ':' + r.v + (e.v !== r.v ? '-' + e.v : ''));
      for (let j = 0; j < best; j++) done.push(i + j);
      i += best;
    }
    const build = (pick, spell) => {
      const c = cl.map(x => ({ b: x.b, m: x.m }));
      runs.forEach((r, k) => { const v = r.list[pick[k] || 0]; v.x.forEach((w, j) => setWord(c, words[r.i + j], w.m, spell ? Array.from(w.t) : null)); });
      return join(c);
    };
    const v = build([], false), fixed = build([], true), others = [];
    runs.forEach((r, k) => { for (let o = 1; o < Math.min(r.list.length, 4); o++) others.push(build(runs.map((x, j) => j === k ? o : 0), false)); });
    return { v, done, locked: done.reduce((a, k) => a.concat(words[k].i), []), refs, others: Array.from(new Set(others)).filter(x => x !== v), fixed: fixed === v ? '' : fixed, total: N };
  }

  // ---------------------------------------------------------------- hamza oubliée
  // vocabulaire : Coran, textes de l'atelier (fournis par la page) et mots courants des cartes et des dédicaces
  const COMMON = 'أنا أنت أنتم أنتما أمي أبي أخي أختي أمك أبوك أحبك أحبكم أحبه أحبها أحب أهلا أهل أسرة أسرتي الأسرة أول أولا أبدا أمل الأمل أحلام أحلى أجمل أكبر أفضل أغلى أصدقاء أصدقائي أستاذ أستاذي أستاذتي الأستاذ أطفال أطفالي أولاد أولادي أبناء أبنائي أميرة أمير أميرتي أحمد إبراهيم إسماعيل إسحاق إدريس إلياس إيمان إيناس إسراء إلهام أمينة أمين آمنة آية أسماء أنس أيوب أيمن أشرف أكرم أمجد أنور أروى أسامة إسلام الإسلام الإيمان الإحسان الإنسان إلى إذا إن أن أو أي أين أيها أيتها إنه إنها إنك إننا إلا أزرق أحمر أخضر أبيض أسود الآن أخلاق الأخلاق أمهات الأمهات الأندلس أضحى الأضحى أستغفر أعمال أنوار أزهار ألوان أفراح أرض أسبوع أحبتي أعزائي إفطار إمام إبداع إخلاص'.split(' ');
  function buildVocab(Q, extra) {
    const known = new Set(), by = new Map();
    const add = (w, n) => {
      if (w.length < 2) return;
      known.add(w);
      const k = bareHamza(w);
      if (!by.has(k)) by.set(k, new Map());
      by.get(k).set(w, (by.get(k).get(w) || 0) + n);
    };
    if (Q) for (const [w, n] of Q.exact) add(w, n);
    for (const w of COMMON) add(w, 3);
    for (const t of extra || []) for (const w of parse(t).words) add(w.t, 1);
    return { known, by };
  }
  function spelling(V, w) {
    // hamzas déjà écrites : gardées ; on ne complète que les lettres nues
    const fits = (x, k) => { const a = Array.from(x), b = Array.from(k); return a.every((c, i) => c === b[i] || c === bareHamza(b[i])); };
    const look = (x, least) => {
      const m = V.by.get(bareHamza(x));
      if (!m) return '';
      let best = '', n = 0, sum = 0;
      for (const [k, c] of m) if (fits(x, k)) { sum += c; if (c > n) { n = c; best = k; } }
      return n > least * sum ? best : '';
    };
    if (!w.includes('ا') && bareHamza(w) !== w) return w;
    // « ان » et « الا » n'existent pas sans hamza : la forme la plus fréquente vaut mieux ; sinon il faut une forme dominante
    const whole = look(w, V.known.has(w) ? 0.9 : 0.5);
    if (whole) return whole;
    if (V.known.has(w)) return w;
    for (const pre of ['', 'و', 'ف', 'ب', 'ل', 'ك', 'ال', 'وال', 'بال']) for (const suf of ['', 'ي', 'ك', 'ه', 'ها', 'نا', 'كم', 'هم']) {
      if ((!pre && !suf) || !w.startsWith(pre) || !w.endsWith(suf)) continue;
      const mid = w.slice(pre.length, w.length - suf.length), r = mid.length > 1 ? look(mid, 0.9) : '';
      if (r) return pre + r + suf;
    }
    return w;
  }

  // ---------------------------------------------------------------- modèle
  // fichier : longueur de l'en-tête (uint32), en-tête JSON (tables, symboles, signes), puis les tables ;
  // « q » : entiers sur 8 bits avec une échelle par ligne, « f » : flottants (voir tools/vocalisation.py)
  function loadModel(buf) {
    const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), T = {};
    for (const [name, type, shape, pos] of head.t) {
      const size = shape.reduce((a, b) => a * b, 1), at = 4 + n + pos;
      if (type === 'f') { T[name] = new Float32Array(buf, at, size); continue; }
      const scale = new Float32Array(buf, at, shape[0]), q = new Int8Array(buf, at + 4 * shape[0], size), w = new Float32Array(size), cols = shape[1];
      for (let i = 0, p = 0; i < shape[0]; i++) for (let j = 0; j < cols; j++, p++) w[p] = q[p] * scale[i];
      T[name] = w;
    }
    return { T, ids: head.ids, lab: head.lab };
  }
  // out = W·x + b ; toutes les largeurs du modèle sont multiples de 4
  function mul(W, x, xo, ni, no, b, out, oo) {
    for (let i = 0, p = 0; i < no; i++) {
      let s0 = 0, s1 = 0, s2 = 0, s3 = 0;
      for (let j = xo, e = xo + ni; j < e; j += 4, p += 4) { s0 += W[p] * x[j]; s1 += W[p + 1] * x[j + 1]; s2 += W[p + 2] * x[j + 2]; s3 += W[p + 3] * x[j + 3]; }
      out[oo + i] = s0 + s1 + s2 + s3 + (b ? b[i] : 0);
    }
  }
  const sigmoid = x => 1 / (1 + Math.exp(-x));
  function gelu(x) {
    const a = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.3275911 * a);
    const e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
    return 0.5 * x * (1 + (x < 0 ? -e : e));
  }
  function norm(x, L, D, w, b) {
    const out = new Float32Array(L * D);
    for (let k = 0; k < L * D; k += D) {
      let m = 0, v = 0;
      for (let i = 0; i < D; i++) m += x[k + i];
      m /= D;
      for (let i = 0; i < D; i++) v += (x[k + i] - m) * (x[k + i] - m);
      v = Math.sqrt(v / D + 1e-5);
      for (let i = 0; i < D; i++) out[k + i] = (x[k + i] - m) / v * w[i] + b[i];
    }
    return out;
  }
  // 3 couches GRU dans les deux sens, 2 blocs d'attention, 8 « experts », 16 classes par caractère
  function run(M, ids) {
    const T = M.T, L = ids.length, D = 320, H = 160, F = 640, HEADS = 8, DH = D / HEADS;
    const emb = new Float32Array(L * D), big = new Float32Array(F), tmp = new Float32Array(D);
    ids.forEach((c, t) => emb.set(T.emb.subarray(c * D, c * D + D), t * D));
    let x = emb;
    for (let l = 0; l < 3; l++) {
      const out = new Float32Array(L * D), a = new Float32Array(3 * H), r = new Float32Array(3 * H);
      for (let d = 0; d < 2; d++) {
        const p = 'g' + l + d, W = T[p + 'w'], R = T[p + 'r'], B = T[p + 'b'];
        let h = new Float32Array(H);
        for (let s = 0; s < L; s++) {
          const t = d ? L - 1 - s : s, n = new Float32Array(H);
          mul(W, x, t * D, D, 3 * H, null, a, 0); mul(R, h, 0, H, 3 * H, null, r, 0);
          for (let i = 0; i < H; i++) {
            const z = sigmoid(a[i] + r[i] + B[i] + B[3 * H + i]), g = sigmoid(a[H + i] + r[H + i] + B[H + i] + B[4 * H + i]);
            n[i] = (1 - z) * Math.tanh(a[2 * H + i] + g * (r[2 * H + i] + B[5 * H + i]) + B[2 * H + i]) + z * h[i];
          }
          h = n; out.set(h, t * D + d * H);
        }
      }
      x = out;
    }
    for (let i = 0; i < x.length; i++) x[i] += emb[i];
    x = norm(x, L, D, T.cnw, T.cnb);
    for (let k = 0; k < 2; k++) {
      const p = 'a' + k, n1 = norm(x, L, D, T[p + 'n1w'], T[p + 'n1b']), Q = new Float32Array(L * 3 * D), o = new Float32Array(L * D), s = new Float64Array(L), z = 1 / Math.sqrt(DH);
      for (let t = 0; t < L; t++) mul(T[p + 'qkv'], n1, t * D, D, 3 * D, T[p + 'qkvb'], Q, t * 3 * D);
      for (let h = 0; h < HEADS; h++) for (let t = 0; t < L; t++) {
        const q = t * 3 * D + h * DH, to = t * D + h * DH;
        let mx = -Infinity, sum = 0;
        for (let u = 0; u < L; u++) { let v = 0; for (let i = 0, y = u * 3 * D + D + h * DH; i < DH; i++) v += Q[q + i] * Q[y + i]; s[u] = v * z; if (s[u] > mx) mx = s[u]; }
        for (let u = 0; u < L; u++) sum += s[u] = Math.exp(s[u] - mx);
        for (let u = 0; u < L; u++) { const w = s[u] / sum; for (let i = 0, y = u * 3 * D + 2 * D + h * DH; i < DH; i++) o[to + i] += w * Q[y + i]; }
      }
      for (let t = 0; t < L; t++) { mul(T[p + 'o'], o, t * D, D, D, T[p + 'ob'], tmp, 0); for (let i = 0; i < D; i++) x[t * D + i] += T[p + 's1'][i] * tmp[i]; }
      const n2 = norm(x, L, D, T[p + 'n2w'], T[p + 'n2b']);
      for (let t = 0; t < L; t++) {
        mul(T[p + 'x'], n2, t * D, D, F, T[p + 'xb'], big, 0);
        for (let i = 0; i < F; i++) big[i] = gelu(big[i]);
        mul(T[p + 'y'], big, 0, F, D, T[p + 'yb'], tmp, 0);
        for (let i = 0; i < D; i++) x[t * D + i] += T[p + 's2'][i] * tmp[i];
      }
    }
    let y = new Float32Array(L * H);
    for (let k = 0; k < 8; k++) {
      const p = 'e' + k, g = T[p + 'g'][0], inp = new Float32Array(D);
      for (let t = 0; t < L; t++) {
        for (let i = 0; i < D; i++) inp[i] = x[t * D + i] * g;
        mul(T[p + 'x'], inp, 0, D, F, T[p + 'xb'], big, 0);
        for (let i = 0; i < F; i++) big[i] = gelu(big[i]);
        mul(T[p + 'y'], big, 0, F, H, T[p + 'yb'], tmp, 0);
        for (let i = 0; i < H; i++) y[t * H + i] += tmp[i] / 8;
      }
    }
    y = norm(y, L, H, T.fnw, T.fnb);
    const out = new Float32Array(L * 16);
    for (let t = 0; t < L; t++) mul(T.c, y, t * H, H, 16, T.cb, out, t * 16);
    return out;
  }

  // Au-dessous de ces certitudes, une fin de mot est laissée sans voyelle, et une autre lettre est signalée comme douteuse.
  // Une désinence fausse se voit plus qu'une désinence absente.
  const SURE_END = 0.8, SURE = 0.6, CHUNK = 240;
  const TANWIN = /[ً-ٍ]/;
  // lettre qui porte la désinence : la dernière, ou celle d'avant quand le tanwīn précède un alif (كِتَابًا)
  function endOf(w, marks) { const e = w.length - 1; return e > 0 && 'اى'.includes(w[e]) && TANWIN.test(marks[e - 1]) ? e - 1 : e; }
  // Vocalise les mots que « done » ne contient pas. Les signes déjà écrits par l'utilisateur sont gardés.
  // tick(fait, total) est appelé entre deux morceaux ; il peut rendre une promesse.
  async function modele(M, V, text, done, tick) {
    const { cl, words } = parse(text), skip = new Set(done || []);
    // un mot dont au moins la moitié des lettres porte déjà un signe est vocalisé : on n'y touche pas
    words.forEach((w, k) => { if (2 * w.i.filter(i => hasVowels(cl[i].m)).length >= w.i.length) skip.add(k); });
    const spell = words.map((w, k) => V && !skip.has(k) ? spelling(V, w.t) : w.t);
    const inside = new Map();
    words.forEach((w, k) => w.i.forEach((i, j) => inside.set(i, [k, j])));
    // phrases : coupées à la ponctuation forte ; un retour à la ligne est une mise en page, pas une fin de phrase
    const parts = [[]];
    let len = 0;
    cl.forEach((c, i) => {
      const at = inside.get(i), cur = parts[parts.length - 1];
      if (at) { cur.push([Array.from(spell[at[0]])[at[1]], at[0], at[1]]); len++; return; }
      if (c.b === 'ـ') return;
      if (/[.!؟?؛…]/.test(c.b) || (len > CHUNK && /\s/.test(c.b))) { parts.push([]); len = 0; return; }
      const ch = /\s/.test(c.b) ? ' ' : c.b;
      if (cur.length && !(ch === ' ' && cur[cur.length - 1][0] === ' ')) cur.push([ch, -1, 0]);
    });
    const todo = parts.filter(p => p.some(x => x[1] >= 0 && !skip.has(x[1])));
    const mark = words.map(w => w.i.map(() => '')), prob = words.map(w => w.i.map(() => 1));
    for (let k = 0; k < todo.length; k++) {
      if (tick) await tick(k, todo.length);
      const p = todo[k];
      while (p.length && p[p.length - 1][0] === ' ') p.pop();
      const ids = p.map(x => M.ids[x[0]] === undefined ? 1 : M.ids[x[0]]).concat(M.ids['.']), o = run(M, ids);
      p.forEach((x, t) => {
        if (x[1] < 0) return;
        let b = 0, mx = -Infinity, sum = 0;
        for (let c = 0; c < 16; c++) if (o[t * 16 + c] > mx) { mx = o[t * 16 + c]; b = c; }
        for (let c = 0; c < 16; c++) sum += Math.exp(o[t * 16 + c] - mx);
        mark[x[1]][x[2]] = M.lab[b]; prob[x[1]][x[2]] = 1 / sum;
      });
    }
    const out = cl.map(c => ({ b: c.b, m: c.m })), doubts = [];
    let filled = 0;
    words.forEach((w, k) => {
      if (skip.has(k)) return;
      const end = endOf(w.t, mark[k]), own = w.i.map(i => hasVowels(cl[i].m)), ownTanwin = w.i.some(i => TANWIN.test(cl[i].m));
      filled++;
      w.i.forEach((i, j) => {
        if (own[j]) return;
        let m = order(mark[k][j]);
        if (ownTanwin && j >= w.t.length - 2) m = m.replace(TANWIN, '');
        if (!m) return;
        if (j === end && w.t.length > 1) {
          // un mot seul reste sans désinence (صَبْر), comme dans la bibliothèque ; la chadda est gardée
          const stem = m.includes(SHADDA) ? SHADDA : '';
          if (words.length === 1) { out[i].m += stem; return; }
          if (prob[k][j] < SURE_END && !'اىوي'.includes(w.t[j])) { out[i].m += stem; doubts.push({ i, m }); return; }
        } else if (prob[k][j] < SURE) doubts.push({ i, m });
        out[i].m += m;
      });
    });
    const v = join(out);
    words.forEach((w, k) => { if (!skip.has(k)) w.i.forEach((i, j) => { const c = spell[k][j]; if (c !== w.t[j]) out[i].b = c; }); });
    const fixed = join(out);
    return { v, doubts, filled, fixed: fixed === v ? '' : fixed };
  }

  const api = { parse, fold, indexCoran, coran, buildVocab, spelling, loadModel, run, modele };
  root.KhattVoc = api;

  // ---------------------------------------------------------------- service (Worker ou page)
  // demandes : { op: 'coran', text } et { op: 'modele', text, done, extra } ; réponse par « send »
  function service(send) {
    let coranP = null, modelP = null, vocab = null;
    const once = (p, clear) => p.catch(e => { clear(); throw e; });
    async function get(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' : ' + r.status); return r; }
    const getCoran = base => coranP = coranP || once(get(base + 'voc/coran-tanzil-1.1.txt').then(r => r.text()).then(indexCoran), () => { coranP = null; });
    async function download(url, id) {
      const r = await get(url), total = +(r.headers.get('content-length') || 0);
      if (!r.body || !r.body.getReader || !total) return r.arrayBuffer();
      const rd = r.body.getReader(), parts = [];
      let n = 0, shown = 0;
      for (;;) {
        const { done, value } = await rd.read();
        if (done) break;
        parts.push(value); n += value.length;
        if (n - shown > total / 20) { shown = n; send({ id, step: 'load', done: n, total }); }
      }
      const all = new Uint8Array(n);
      let p = 0;
      for (const x of parts) { all.set(x, p); p += x.length; }
      return all.buffer;
    }
    return async function handle(q) {
      try {
        if (q.op === 'coran') return send({ id: q.id, ok: coran(await getCoran(q.base), q.text) });
        const Q = await getCoran(q.base).catch(() => null);
        modelP = modelP || once(download(q.base + 'voc/ichkil-0.3.bin', q.id).then(loadModel), () => { modelP = null; });
        const M = await modelP;
        vocab = vocab || buildVocab(Q, q.extra);
        const r = await modele(M, vocab, q.text, q.done, (done, total) => { send({ id: q.id, step: 'run', done, total }); return new Promise(res => setTimeout(res, 0)); });
        return send({ id: q.id, ok: r });
      } catch (e) { return send({ id: q.id, error: String(e && e.message || e) }); }
    };
  }
  api.service = service;
  if (typeof root.WorkerGlobalScope !== 'undefined' && root instanceof root.WorkerGlobalScope) {
    const handle = service(m => root.postMessage(m));
    root.onmessage = e => handle(e.data);
  }
})(typeof self !== 'undefined' ? self : globalThis);
