/* Πρόοδος του παιδιού. Ζει μόνο στη συσκευή (localStorage), χωρίς όνομα ή άλλο προσωπικό στοιχείο.
   Για λογαριασμούς αργότερα: αρκεί ένα άλλο adapter με read() και write(state). */
{
  const KEY = 'instalearn.v1';
  const local = {
    read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } },
    write(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* ιδιωτική περιήγηση: παίζει χωρίς αποθήκευση */ } }
  };
  const blank = () => ({ v: 1, points: 0, days: {}, seen: {}, quiz: {}, liked: [], saved: [], sel: {}, mode: 'learn', bookId: 'st-istoria-palio', sound: true, ist: 2 });
  const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
  const num = x => Number.isFinite(x) ? Math.max(0, Math.floor(x)) : 0;

  // Ως τις 2/1/2027 τα 40 κεφάλαια του νέου βιβλίου Ιστορίας ήταν γραμμένα στο τωρινό. Η πρόοδος τα ακολουθεί, μία φορά.
  function moveIstoria(raw) {
    const mv = x => typeof x === 'string' ? x.replace(/^st-istoria-palio(?=\/|$)/, 'st-istoria-neo') : x;
    const keys = o => isObj(o) ? Object.fromEntries(Object.entries(o).map(([k, v]) => [mv(k), v])) : o;
    const list = a => Array.isArray(a) ? a.map(mv) : a;
    const sel = keys(raw.sel); if (isObj(sel)) for (const b in sel) sel[b] = list(sel[b]);
    return { ...raw, seen: keys(raw.seen), quiz: keys(raw.quiz), liked: list(raw.liked), saved: list(raw.saved), sel };
  }

  // Κρατά μόνο ό,τι γνωρίζουμε, ώστε ένας χαλασμένος κωδικός να μη χαλάει την εφαρμογή.
  function clean(raw) {
    const s = blank();
    if (!isObj(raw)) return s;
    if (raw.ist !== 2) raw = moveIstoria(raw);
    const ids = new Set(IL.catalog.chapters.map(c => c.id));
    const slides = new Set(IL.catalog.chapters.flatMap(c => [c.id, ...c.slides.map((_, i) => c.id + '#' + (i + 1))]));
    s.points = num(raw.points);
    if (isObj(raw.days)) for (const d in raw.days) if (/^\d{4}-\d\d-\d\d$/.test(d)) s.days[d] = num(raw.days[d]);
    if (isObj(raw.seen)) for (const c in raw.seen) if (ids.has(c) && Array.isArray(raw.seen[c])) s.seen[c] = [...new Set(raw.seen[c].map(num))];
    if (isObj(raw.quiz)) for (const q in raw.quiz) if (ids.has(q.replace(/\/q\d$/, '')) && isObj(raw.quiz[q])) s.quiz[q] = { ok: num(raw.quiz[q].ok), no: num(raw.quiz[q].no), last: !!raw.quiz[q].last };
    for (const k of ['liked', 'saved']) if (Array.isArray(raw[k])) s[k] = raw[k].filter(x => slides.has(x));
    if (isObj(raw.sel)) for (const b in raw.sel) if (IL.by('books', b) && Array.isArray(raw.sel[b])) s.sel[b] = raw.sel[b].filter(x => ids.has(x));
    s.mode = raw.mode === 'review' ? 'review' : 'learn';
    if (IL.by('books', raw.bookId)) s.bookId = raw.bookId;
    s.sound = raw.sound !== false;
    return s;
  }
  const dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

  IL.store = {
    adapter: local, s: null,
    load() { this.s = clean(this.adapter.read()); },
    save() { this.adapter.write(this.s); },
    reset() { this.s = blank(); this.save(); },

    addPoints(n) { this.s.points += n; const d = dayKey(); this.s.days[d] = (this.s.days[d] || 0) + n; this.save(); },
    today() { return this.s.days[dayKey()] || 0; },
    streak() {
      const d = new Date(); let n = 0;
      if (!this.s.days[dayKey(d)]) d.setDate(d.getDate() - 1); // η σημερινή μέρα δεν έχει χαθεί ακόμα
      while (this.s.days[dayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
      return n;
    },
    week() {
      return [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i);
        return { label: ['Κ', 'Δ', 'Τ', 'Τ', 'Π', 'Π', 'Σ'][d.getDay()], points: this.s.days[dayKey(d)] || 0, today: i === 6 }; });
    },
    see(ch, i) {
      const a = this.s.seen[ch.id] ||= [];
      if (a.includes(i)) return false;
      a.push(i); this.save(); return true;
    },
    seenAll(ch) { return (this.s.seen[ch.id] || []).length >= IL.slideCount(ch); },
    answer(q, ok) { const r = this.s.quiz[q.id] ||= { ok: 0, no: 0, last: false }; ok ? r.ok++ : r.no++; r.last = ok; this.save(); },
    // 0 έως 1: μισό από τις κάρτες, μισό από τις ερωτήσεις
    progress(ch) {
      const a = Math.min(1, (this.s.seen[ch.id] || []).length / IL.slideCount(ch));
      const b = ch.quiz.filter(q => (this.s.quiz[q.id] || {}).last).length / ch.quiz.length;
      return (a + b) / 2;
    },
    toggle(list, id) { const a = this.s[list], i = a.indexOf(id); i < 0 ? a.push(id) : a.splice(i, 1); this.save(); return i < 0; },

    exportCode() { return btoa(unescape(encodeURIComponent(JSON.stringify(this.s)))); },
    importCode(code) {
      try {
        const raw = JSON.parse(decodeURIComponent(escape(atob(code.replace(/\s/g, '')))));
        if (!isObj(raw) || raw.v !== 1) return false;
        this.s = clean(raw); this.save(); return true;
      } catch { return false; }
    }
  };
  IL.slideCount = ch => ch.slides.length + 2; // εξώφυλλο + κάρτες + «Κράτα αυτά»
}
