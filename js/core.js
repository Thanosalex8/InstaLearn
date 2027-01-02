/* Πυρήνας: εγγραφή περιεχομένου και ερωτήματα στο δέντρο. Φορτώνεται πρώτο. */
window.IL = {
  _pending: [],
  images: {},
  figures: {},
  info: {},
  scenes: {},
  drills: {},

  esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])),
  md: s => IL.esc(s).replace(/\*([^*]+)\*/g, '<mark>$1</mark>'), // *έμφαση*
  bare: w => w.replace(/^[«(]+|[».,;!:)]+$/g, ''), // λέξη χωρίς τη στίξη γύρω της
  shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; },

  // Κινούμενη ιστορία ενός κεφαλαίου: { title, dur, beats: [[δευτερόλεπτο, κείμενο]], draw(K, t) }. Τα εργαλεία K είναι στο js/reel.js.
  scene(bookId, n, sc) { (this.scenes[bookId] ||= {})[n] = sc; },
  sceneOf(ch) { return (this.scenes[ch.bookId] || {})[ch.n]; },

  // Τα αρχεία περιεχομένου καλούν IL.unit(βιβλίο, ενότητα).
  unit(bookId, unit) { this._pending.push([bookId, unit]); },

  // Μετατρέπει ό,τι δηλώθηκε σε ξεχωριστές οντότητες με δείκτες στον γονέα.
  build() {
    const c = this.catalog;
    c.subjects = c.grades.flatMap(g => c.subjectTypes.filter(t => t.grades.includes(g.id)).map(t => ({
      id: g.id + '-' + t.id, gradeId: g.id, typeId: t.id, name: t.name, color: t.color || '', about: (t.about || {})[g.id] || ''
    })));
    for (const [bookId, u] of this._pending) {
      const unitId = bookId + '/' + u.id;
      // μια ενότητα μπορεί να μοιράζεται σε περισσότερα αρχεία
      if (!c.units.some(x => x.id === unitId)) c.units.push({ id: unitId, bookId, n: u.n, title: u.title, short: u.short, color: u.color });
      const color = this.by('units', unitId).color;
      for (const ch of u.chapters) {
        const id = bookId + '/k' + ch.n;
        c.chapters.push({ ...ch, id, unitId, bookId, color, images: (this.images[bookId] || {})[ch.n] || {}, figures: (this.figures[bookId] || {})[ch.n] || {},
          events: ch.events || [],
          quiz: ch.quiz.map((q, i) => q.k ? { ...q, id: id + '/q' + i, chapterId: id } : ({ id: id + '/q' + i, chapterId: id, q: q[0],
            tf: typeof q[1] === 'boolean', answer: q[1], wrong: typeof q[1] === 'boolean' ? [] : [q[2], q[3]], why: q[q.length - 1] })) });
      }
    }
    // Σειρά στο βιβλίο: το no φαίνεται στην οθόνη, το n μένει σταθερό γιατί πάνω του γράφεται η πρόοδος.
    const at = new Map(c.units.map((u, i) => [u.id, i])), count = {};
    c.chapters.sort((a, b) => at.get(a.unitId) - at.get(b.unitId));
    for (const ch of c.chapters) { count[ch.bookId] = (count[ch.bookId] || 0) + 1; ch.no = ch.label || count[ch.bookId]; }
    this._pending = [];
  },
  // Εξάσκηση μετά από λάθος: IL.drill(βιβλίο, { κεφάλαιο: ομάδες }). Η μορφή εξηγείται στο README.md.
  drill(bookId, byChapter) { this.drills[bookId] = { ...this.drills[bookId], ...byChapter }; },
  // Η ομάδα με τις παρόμοιες ασκήσεις μιας ερώτησης, ή undefined
  drillGroup(q) {
    const ch = this.by('chapters', q.chapterId), n = +q.id.split('/q')[1];
    return ((this.drills[ch.bookId] || {})[ch.n] || []).map((g, i) => Array.isArray(g) ? { f: [i], i: g } : g).find(g => g.f.includes(n));
  },
  drillsFor(q) {
    const g = this.drillGroup(q); if (!g) return [];
    const base = { chapterId: q.chapterId, why: g.tip || q.why, tip: g.tip };
    const list = g.i.map(x => {
      if (g.k === 'build') return { ...base, k: 'build', q: g.q, a: x };
      if (g.k === 'bug') return { ...base, k: 'bug', q: x[0], bad: x[1], fix: x[2] };
      if (typeof x[1] === 'boolean') return { ...base, q: x[0], tf: true, answer: x[1], wrong: [] };
      const [a, ...o] = g.o ? [g.o[x[1]], ...g.o.filter((_, i) => i !== x[1])] : x.slice(1);
      return x[0].includes('_') ? { ...base, k: 'gap', q: x[0], a, o } : { ...base, q: g.q ? g.q.replace('%', x[0]) : x[0], answer: a, wrong: o };
    });
    return g.tip ? list : [...list, q]; // στις παραλλαγές ξαναπαίζει και η ίδια η ερώτηση
  },
  by(list, id) { return this.catalog[list].find(x => x.id === id); },
  subjectsOf(gradeId) { return this.catalog.subjects.filter(s => s.gradeId === gradeId); },
  booksOf(subjectId) { return this.catalog.books.filter(b => b.subjectId === subjectId); },
  unitsOf(bookId) { return this.catalog.units.filter(u => u.bookId === bookId); },
  chaptersOf(parentId) { return this.catalog.chapters.filter(c => c.unitId === parentId || c.bookId === parentId); }
};
