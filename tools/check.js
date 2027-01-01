/* Έλεγχος περιεχομένου: node tools/check.js */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const ctx = vm.createContext({ window: {} }); ctx.window = ctx;
for (const [, f] of read('index.html').matchAll(/<script src="((?:js\/core|content\/)[^"]+)"/g)) vm.runInContext(read(f), ctx, { filename: f });
const IL = ctx.IL, bad = []; IL.build();
const c = IL.catalog, dup = l => l.filter((x, i) => l.indexOf(x) !== i);
for (const k of ['grades', 'subjects', 'books', 'units', 'chapters']) if (dup(c[k].map(x => x.id)).length) bad.push('διπλό id στο ' + k);
for (const b of c.books) if (!IL.by('subjects', b.subjectId)) bad.push(b.id + ': άγνωστο μάθημα');
for (const u of c.units) if (!IL.by('books', u.bookId)) bad.push(u.id + ': άγνωστο βιβλίο');
// Μήνυμα λάθους ή undefined
function exercise(q) {
  if (q.k !== 'write' && !q.why) return 'λείπει η εξήγηση';
  if (q.k === 'gap') return q.q.split('_').length !== 2 ? 'θέλει ένα κενό' : new Set([q.a, ...q.o]).size !== q.o.length + 1 ? 'διπλή επιλογή' : undefined;
  if (q.k === 'bug') return q.fix === undefined ? 'λείπει το fix' : q.q.split(' ').filter(w => IL.bare(w) === q.bad).length !== 1 ? 'το λάθος δεν βρίσκεται μία φορά' : undefined;
  if (q.k === 'build') return q.a.length < 3 || new Set(q.a).size !== q.a.length ? 'λίγα ή ίδια κομμάτια' : undefined;
  if (q.k === 'sort') return q.i.length < 5 || !q.i.every(x => q.b[x[1]]) || !q.b.every((_, i) => q.i.some(x => x[1] === i)) ? 'λάθος ομάδες' : undefined;
  if (q.k === 'pair') return [0, 1].some(s => new Set(q.p.map(x => x[s])).size !== q.p.length) ? 'διπλό ζευγάρι' : undefined;
  if (q.k === 'write') return q.c.length < 3 || !q.m ? 'λείπει έλεγχος ή παράδειγμα' : undefined;
  return 'άγνωστο είδος';
}
const srcs = new Set(Object.values(IL.images).flatMap(b => Object.values(b)).flatMap(o => Object.values(o)).map(f => path.basename(f.src, '.jpg')));
for (const k of srcs) if (!IL.info[k]) bad.push(k + ': λείπει το κείμενο της εικόνας');
for (const [k, v] of Object.entries(IL.info)) if (!srcs.has(k) || v.length !== 5 || !v.slice(1, 4).every(x => x.length === 2) || !v[4].q || !v[4].a) bad.push(k + ': λάθος κείμενο εικόνας');
for (const h of c.chapters) {
  const e = m => bad.push(h.id + ': ' + m);
  for (const k of ['title', 'short', 'when', 'where', 'hook']) if (!h[k]) e('λείπει ' + k);
  if (h.keys.length !== 3) e('θέλει 3 keys');
  if (!h.art && !h.slides.some(s => s[0] === 'm')) e('θέλει χάρτη ή art για το εξώφυλλο');
  if (h.quiz.length > 10) e('πάνω από 10 ερωτήσεις'); // το store δέχεται ένα ψηφίο
  for (const s of h.slides) { if (!'tnmrcs'.includes(s[0]) || !s[1] || !s[2]) e('λάθος κάρτα ' + s[1]); if (s[0] === 'm' && !s[3]?.p) e('χάρτης χωρίς σημεία: ' + s[1]); if ('rs'.includes(s[0]) && !s[2].every(x => x.length === 2)) e('λάθος γραμμή: ' + s[1]); if (s[0] === 'c' && !s[3]) e('λείπει το μετά: ' + s[1]); }
  for (const q of h.quiz) if (q.k) { const m = exercise(q); if (m) e(`${q.k}: ${m}: ${q.q}`); } else if (!q.why || (!q.tf && new Set([q.answer, ...q.wrong]).size !== 3)) e('λάθος ερώτηση: ' + q.q);
  for (const i in h.figures) if ((h.slides[i - 1] || [])[0] !== 't' || h.images[i] || !h.figures[i].alt) e('σχήμα σε λάθος κάρτα: ' + i);
  for (const i in h.images) { const f = h.images[i]; if (!fs.existsSync(path.join(root, f.src))) e('λείπει ' + f.src); if (!f.alt || !f.credit || !f.page) e('εικόνα χωρίς στοιχεία: ' + f.src); }
}
for (const [book, set] of Object.entries(IL.scenes)) for (const [n, s] of Object.entries(set)) {
  if (!IL.by('chapters', book + '/k' + n)) bad.push(`σκηνή ${book} ${n}: δεν υπάρχει κεφάλαιο`);
  if (!s.title || typeof s.draw !== 'function' || s.beats[0][0] !== 0 || !s.beats.every((b, i) => b[1] && b[0] < (s.beats[i + 1] || [s.dur])[0])) bad.push(`σκηνή ${book} ${n}: λάθος στοιχεία`);
}
for (const [book, set] of Object.entries(IL.figures)) for (const n of Object.keys(set)) if (!IL.by('chapters', book + '/k' + n)) bad.push(`σχήμα ${book} ${n}: δεν υπάρχει κεφάλαιο`);
// Εξάσκηση μετά από λάθος: όπου υπάρχει για ένα βιβλίο, καλύπτει όλες τις ερωτήσεις του εκτός από το write
let drills = 0;
for (const h of c.chapters.filter(h => IL.drills[h.bookId])) {
  const e = m => bad.push(h.id + ', εξάσκηση: ' + m);
  for (const g of IL.drills[h.bookId][h.n] || []) if (!Array.isArray(g) && (!g.tip || (g.o && g.i.some(x => !g.o[x[1]])))) e('λείπει tip ή λάθος επιλογή: ' + (g.q || g.i[0]));
  for (const q of h.quiz) {
    if (q.k === 'write') continue;
    const list = IL.drillsFor(q).filter(x => x !== q), need = (IL.drillGroup(q) || {}).tip ? 5 : 3;
    if (list.length < need) e(`λίγες παρόμοιες (${list.length}): ${q.q}`);
    if (dup(list.map(x => JSON.stringify([x.q, x.a || x.answer]))).length) e('δύο φορές η ίδια άσκηση: ' + q.q);
    for (const x of list) {
      const m = x.k ? exercise(x) : !x.q || ((IL.drillGroup(q) || {}).q && x.q.includes('%')) || (!x.tf && (!x.wrong.length || new Set([x.answer, ...x.wrong]).size !== x.wrong.length + 1)) ? 'λάθος ερώτηση' : undefined;
      if (m) e(`${m}: ${x.q}`);
    }
  }
  drills += (IL.drills[h.bookId][h.n] || []).reduce((n, g) => n + (g.i || g).length, 0);
}
console.log(drills + ' ασκήσεις εξάσκησης');
console.log(`${c.grades.length} τάξεις, ${c.subjects.length} μαθήματα, ${c.books.length} βιβλία, ${c.units.length} ενότητες, ${c.chapters.length} κεφάλαια`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('Όλα εντάξει');
