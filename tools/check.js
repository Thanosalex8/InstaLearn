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
for (const h of c.chapters) {
  const e = m => bad.push(h.id + ': ' + m);
  for (const k of ['title', 'short', 'when', 'where', 'hook']) if (!h[k]) e('λείπει ' + k);
  if (h.keys.length !== 3) e('θέλει 3 keys');
  if (!h.slides.some(s => s[0] === 'm')) e('θέλει τουλάχιστον έναν χάρτη');
  for (const s of h.slides) { if (!'tnm'.includes(s[0]) || !s[1] || !s[2]) e('λάθος κάρτα ' + s[1]); if (s[0] === 'm' && !s[3]?.p) e('χάρτης χωρίς σημεία: ' + s[1]); }
  for (const q of h.quiz) if (!q.why || (!q.tf && new Set([q.answer, ...q.wrong]).size !== 3)) e('λάθος ερώτηση: ' + q.q);
  for (const i in h.images) { const f = h.images[i]; if (!fs.existsSync(path.join(root, f.src))) e('λείπει ' + f.src); if (!f.alt || !f.credit || !f.page) e('εικόνα χωρίς στοιχεία: ' + f.src); }
}
console.log(`${c.grades.length} τάξεις, ${c.subjects.length} μαθήματα, ${c.books.length} βιβλία, ${c.units.length} ενότητες, ${c.chapters.length} κεφάλαια`);
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log('Όλα εντάξει');
