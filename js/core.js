/* Πυρήνας: εγγραφή περιεχομένου και ερωτήματα στο δέντρο. Φορτώνεται πρώτο. */
window.IL = {
  _pending: [],
  images: {},
  info: {},
  scenes: {},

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
      c.units.push({ id: unitId, bookId, n: u.n, title: u.title, short: u.short, color: u.color });
      for (const ch of u.chapters) {
        const id = bookId + '/k' + ch.n;
        c.chapters.push({ ...ch, id, unitId, bookId, color: u.color, images: (this.images[bookId] || {})[ch.n] || {},
          events: ch.events || [],
          quiz: ch.quiz.map((q, i) => q.k ? { ...q, id: id + '/q' + i, chapterId: id } : ({ id: id + '/q' + i, chapterId: id, q: q[0],
            tf: typeof q[1] === 'boolean', answer: q[1], wrong: typeof q[1] === 'boolean' ? [] : [q[2], q[3]], why: q[q.length - 1] })) });
      }
    }
    this._pending = [];
  },
  by(list, id) { return this.catalog[list].find(x => x.id === id); },
  subjectsOf(gradeId) { return this.catalog.subjects.filter(s => s.gradeId === gradeId); },
  booksOf(subjectId) { return this.catalog.books.filter(b => b.subjectId === subjectId); },
  unitsOf(bookId) { return this.catalog.units.filter(u => u.bookId === bookId); },
  chaptersOf(parentId) { return this.catalog.chapters.filter(c => c.unitId === parentId || c.bookId === parentId); }
};
