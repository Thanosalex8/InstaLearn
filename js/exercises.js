/* Ασκήσεις με τα δάχτυλα. Κάθε είδος ζωγραφίζει μέσα στο box και καλεί done(σωστό;, χωρίς κανένα λάθος;) μία φορά.
   Η μορφή των δεδομένων για κάθε είδος εξηγείται στο README.md. */
{
  const { esc, md, shuffle } = IL;
  const el = (html, cls = '') => { const d = document.createElement('div'); d.className = cls; d.innerHTML = html; return d; };
  const all = (box, s) => [...box.querySelectorAll(s)];

  IL.exercises = {
    // Συμπλήρωσε το κενό
    gap: {
      tag: 'Συμπλήρωσε το κενό',
      title: q => esc(q.q).replace('_', '<span class="hole">&nbsp;</span>'),
      draw(box, q, done) {
        const opts = shuffle([q.a, ...q.o]), hole = box.parentElement.querySelector('.hole');
        box.innerHTML = `<div class="tiles">${opts.map(o => `<button>${esc(o)}</button>`).join('')}</div>`;
        const bs = all(box, 'button');
        bs.forEach((b, i) => b.onclick = () => {
          const ok = opts[i] === q.a;
          bs.forEach((x, j) => { x.disabled = true; if (opts[j] === q.a) x.classList.add('ok'); });
          if (!ok) b.classList.add('no');
          hole.textContent = q.a; hole.classList.add('full');
          done(ok);
        });
      }
    },

    // Βρες τη λάθος λέξη
    bug: {
      tag: 'Βρες το λάθος',
      title: () => 'Μία λέξη εδώ είναι λάθος. Πάτα την!',
      draw(box, q, done) {
        const words = q.q.split(' '), isBad = w => IL.bare(w) === q.bad;
        box.innerHTML = `<p class="words">${words.map(w => `<button>${esc(w)}</button>`).join(' ')}</p>`;
        const bs = all(box, 'button');
        bs.forEach((b, i) => b.onclick = () => {
          const ok = isBad(words[i]);
          bs.forEach((x, j) => { x.disabled = true; if (isBad(words[j])) { x.classList.add('fixed'); x.innerHTML = `<s>${esc(q.bad)}</s>${q.fix ? ' ' + esc(words[j].replace(q.bad, q.fix)) : ''}`; } });
          if (!ok) b.classList.add('no');
          done(ok);
        });
      }
    },

    // Βάλε τα κομμάτια στη σειρά
    build: {
      tag: 'Χτίσε την πρόταση',
      draw(box, q, done) {
        let mix; do mix = shuffle(q.a.map((t, i) => ({ t, i }))); while (mix.every((x, i) => x.i === i));
        box.innerHTML = '<div class="tray" aria-label="Η πρότασή σου"></div><div class="tiles"></div><button class="rb check" disabled>Έλεγχος</button>';
        const [tray, pool, check] = box.children, line = [];
        const paint = () => {
          tray.innerHTML = line.map((x, i) => `<button data-i="${i}">${esc(x.t)}</button>`).join('') || '<span>Πάτα τα κομμάτια με τη σειρά</span>';
          pool.innerHTML = mix.map((x, i) => `<button data-i="${i}" ${line.includes(x) ? 'disabled class="gone"' : ''}>${esc(x.t)}</button>`).join('');
          check.disabled = line.length < mix.length;
          all(tray, 'button').forEach(b => b.onclick = () => { line.splice(+b.dataset.i, 1); paint(); });
          all(pool, 'button').forEach(b => b.onclick = () => { line.push(mix[b.dataset.i]); paint(); });
        };
        paint();
        check.onclick = () => {
          const ok = line.every((x, i) => x.t === q.a[i]);
          all(tray, 'button').forEach((b, i) => { b.disabled = true; b.classList.add(line[i].t === q.a[i] ? 'ok' : 'no'); });
          pool.remove(); check.remove();
          if (!ok) box.append(el(`Σωστά: ${esc(q.a.join(' '))}`, 'right'));
          done(ok);
        };
      }
    },

    // Βάλε το καθένα στην ομάδα του. Συγχωρεί ένα λάθος.
    sort: {
      tag: 'Ταξινόμησε',
      draw(box, q, done) {
        const items = shuffle(q.i), got = []; let n = 0;
        const paint = () => {
          box.innerHTML = `<p class="left">${n + 1} από ${items.length}</p><div class="cardx"><span>${esc(items[n][0]).replace('|', ' | ')}</span></div>
            <div class="buckets" style="--k:${q.b.length}">${q.b.map((b, i) => `<button data-i="${i}">${esc(b)}</button>`).join('')}</div>`;
          const bs = all(box, 'button');
          bs.forEach((b, i) => b.onclick = () => {
            const ok = i === items[n][1]; got.push(ok);
            bs.forEach(x => x.disabled = true);
            bs[items[n][1]].classList.add('ok'); if (!ok) b.classList.add('no');
            setTimeout(() => { n++; n < items.length ? paint() : end(); }, ok ? 420 : 1100);
          });
        };
        const end = () => {
          const miss = got.filter(x => !x).length;
          box.innerHTML = `<ul class="sorted">${items.map((it, i) => `<li class="${got[i] ? 'ok' : 'no'}"><span>${esc(it[0]).replace('|', ' | ')}</span><b>${esc(q.b[it[1]])}</b></li>`).join('')}</ul>`;
          done(miss <= 1, !miss);
        };
        paint();
      }
    },

    // Ταίριαξε τα ζευγάρια. Συγχωρεί ένα λάθος.
    pair: {
      tag: 'Ταίριαξε',
      draw(box, q, done) {
        const L = shuffle(q.p.map((_, i) => i)), R = shuffle(q.p.map((_, i) => i)); let a = null, b = null, miss = 0, left = q.p.length;
        box.innerHTML = `<div class="pairs"><div>${L.map(i => `<button data-l="${i}">${md(q.p[i][0])}</button>`).join('')}</div><div>${R.map(i => `<button data-r="${i}">${md(q.p[i][1])}</button>`).join('')}</div></div>`;
        const pick = (side, btn) => {
          all(box, `[data-${side}]`).forEach(x => x.classList.toggle('sel', x === btn)); side === 'l' ? a = btn : b = btn;
          if (!a || !b) return;
          const x = a, y = b; a = b = null; x.classList.remove('sel'); y.classList.remove('sel');
          if (q.p[x.dataset.l][1] === q.p[y.dataset.r][1]) {
            for (const z of [x, y]) { z.disabled = true; z.classList.add('ok'); }
            if (!--left) done(miss <= 1, !miss);
          } else { miss++; for (const z of [x, y]) { z.classList.add('no'); setTimeout(() => z.classList.remove('no'), 600); } }
        };
        all(box, 'button').forEach(x => x.onclick = () => pick('l' in x.dataset ? 'l' : 'r', x));
      }
    },

    // Γράψε και έλεγξε μόνος σου. Το κείμενο δεν αποθηκεύεται πουθενά.
    write: {
      tag: 'Ώρα να γράψεις · 20 πόντοι', pts: 20,
      draw(box, q, done) {
        box.innerHTML = `<textarea rows="4" placeholder="Γράψε εδώ ή στο τετράδιό σου" aria-label="Το κείμενό σου"></textarea>
          <p class="note">Το κείμενο δεν αποθηκεύεται. <button class="copy">Αντιγραφή</button></p>
          <div class="checks">${q.c.map(c => `<label><input type="checkbox"><span>${esc(c)}</span></label>`).join('')}</div>
          <details><summary>Δες ένα παράδειγμα</summary><p>${esc(q.m)}</p></details><button class="rb check" disabled>Το έγραψα και το έλεγξα</button>`;
        const t = box.querySelector('textarea'), c = all(box, 'input'), ready = box.querySelector('.check');
        c.forEach(i => i.onchange = () => ready.disabled = !c.every(x => x.checked));
        box.querySelector('.copy').onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText(t.value); b.textContent = 'Αντιγράφηκε'; } catch { t.select(); } };
        ready.onclick = () => { ready.remove(); c.forEach(i => i.disabled = true); done(true); };
      }
    }
  };
}
