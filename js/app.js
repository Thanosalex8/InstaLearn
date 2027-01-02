/* Οθόνες: Ροή, Μαθήματα, Αποθηκευμένα, Εγώ */
{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const { esc, md, shuffle } = IL;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st = IL.store;

  const P = {
    feed: '<path d="M4 5h16v10H4zM4 19h16"/>', learn: '<path d="M4 5.5C7 4 10 4 12 6c2-2 5-2 8-.5V19c-3-1.5-6-1.5-8 .5-2-2-5-2-8-.5zM12 6v13.5"/>',
    save: '<path d="M6 4h12v16l-6-4.5L6 20z"/>', me: '<circle cx="12" cy="8" r="4"/><path d="M4 20.5c1.5-4 4.5-5.5 8-5.5s6.5 1.5 8 5.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.1"/>',
    play: '<path d="M8 5l11 7-11 7z" fill="currentColor"/>', again: '<path d="M5 12a7 7 0 1 0 2.2-5.1M7.5 3v4.2h4.2"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    heart: '<path d="M12 20S4 15 4 9.200C4 6.5 6 5 8 5c1.700 0 3.2 1 4 2.5C12.800 6 14.300 5 16 5c2 0 4 1.5 4 4.200C20 15 12 20 12 20z"/>',
    next: '<path d="M9 5l7 7-7 7"/>', prev: '<path d="M15 5l-7 7 7 7"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
    flame: '<path d="M12 3c1 4 5 5.5 5 10.5A5 5 0 0 1 12 21a5 5 0 0 1-5-5.5c0-2.5 1.5-3.5 2-5.5 1.5.8 2 2 2.2 3C12.5 10.5 12.5 6.5 12 3z"/>',
    star: '<path d="M12 3.5l2.600 5.5 6 .8-4.400 4.2 1.100 6L12 17l-5.300 3 1.100-6L3.400 9.800l6-.8z"/>', down: '<path d="M5 9l7 7 7-7"/>'
  };
  const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;

  /* ---------- ήχος και γιορτή ---------- */
  let ac;
  function tone(notes) {
    if (!st.s.sound) return;
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      notes.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .09;
        o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .22);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24);
      });
    } catch { /* χωρίς ήχο */ }
  }
  function party(el, n = 26) {
    if (calm) return;
    const b = document.createElement('div'); b.className = 'party';
    b.innerHTML = [...Array(n)].map((_, i) => `<i style="--a:${(i / n * 360 + Math.random() * 14).toFixed(0)}deg;--d:${(90 + Math.random() * 150).toFixed(0)}px;--c:${i % 5};--s:${(6 + Math.random() * 7).toFixed(0)}px"></i>`).join('');
    el.append(b); setTimeout(() => b.remove(), 1300);
  }
  let toastT;
  function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2200); }

  function stats(bump) {
    $('#hStreak').innerHTML = ic('flame') + st.streak(); $('#hStreak').setAttribute('aria-label', 'Σερί ημερών: ' + st.streak());
    $('#hPoints').innerHTML = ic('star') + st.s.points; $('#hPoints').setAttribute('aria-label', 'Πόντοι: ' + st.s.points);
    if (bump) { const p = $('#hPoints'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
  }
  function gain(n) { st.addPoints(n); stats(true); }

  /* ---------- κάρτες ---------- */
  const slidesOf = ch => [['cover'], ...ch.slides, ['keys']];
  const coverMap = ch => (ch.slides.find(s => s[0] === 'm') || [])[3];

  const infoOf = im => im && IL.info[im.src.replace(/^.*\/|\.jpg$/g, '')];
  function photo(im, cls) { return `<div class="ph ${cls}">${infoOf(im) ? `<button class="more">${ic('info')}Μάθε για την εικόνα</button>` : ''}<img src="${esc(im.src)}" alt="${esc(im.alt)}" decoding="async" style="object-position:${esc(im.pos || '50% 30%')}"></div>`; }

  // Εξώφυλλο χωρίς εικόνα: χάρτης αν υπάρχει, αλλιώς μεγάλες λέξεις
  function artHTML(ch) {
    if (!ch.art) return '<div class="mapbox" data-quiet></div>';
    const w = ch.art.split(' ').slice(0, 2);
    return `<div class="art" aria-hidden="true">${w.map((x, i) => `<b style="--n:${Math.max(5, x.length)};--i:${i}">${esc(x)}</b>`).join('')}</div>`;
  }

  // Κάρτες γλώσσας: πίνακας (r), πριν και μετά (c), ανάλυση πρότασης (s)
  function langHTML(s, tone) {
    const note = t => t ? `<p>${md(t)}</p>` : '';
    const body = s[0] === 'r' ? `<dl class="rows">${s[2].map(([a, b]) => `<div><dt>${md(a)}</dt><dd>${md(b)}</dd></div>`).join('')}</dl>${note(s[3])}`
      : s[0] === 'c' ? `<div class="ba"><p>${md(s[2])}</p>${ic('down')}<p>${md(s[3])}</p></div>${note(s[4])}`
      : `<div class="parse">${s[2].map(([a, b]) => `<span><b>${esc(a)}</b>${b ? `<small>${esc(b)}</small>` : ''}</span>`).join('')}</div>${note(s[3])}`;
    return `<div class="sl text lang ${tone}"><div class="tx"><h3>${esc(s[1])}</h3>${body}</div></div>`;
  }

  function slideHTML(ch, s, i) {
    const im = ch.images[i], tone = i % 2 ? 'deep' : 'flat', cap = im ? `<small class="cap">${esc(im.alt)}</small>` : '';
    if (s[0] === 'cover') return `<div class="sl cover ${im ? 'pic' : ''}">${im ? photo(im, 'full') : artHTML(ch)}
      <div class="ct"><p class="tag">${esc(ch.when)}</p><h2>${esc(ch.hook)}</h2>${im ? `<small class="cap">${esc(im.alt)}</small>` : ''}</div></div>`;
    if (s[0] === 'keys') return `<div class="sl keys paper"><h3>Κράτα αυτά τα 3</h3><ol>${ch.keys.map(k => `<li>${esc(k)}</li>`).join('')}</ol><p class="go">Κάνε scroll κάτω για να δεις αν τα θυμάσαι ${ic('down')}</p></div>`;
    if ('rcs'.includes(s[0])) return langHTML(s, tone);
    const txt = `<div class="tx"><h3>${esc(s[1])}</h3><p>${md(s[2])}</p>${cap}</div>`;
    const fig = ch.figures[i];
    if (fig) return `<div class="sl half ${tone}"><div class="fig">${fig.svg}</div>${txt}</div>`;
    if (s[0] === 'm') return `<div class="sl half mapsl">${'<div class="mapbox"></div>'}${txt}</div>`;
    if (im) return `<div class="sl half ${tone}">${photo(im, 'top')}${s[0] === 'n' ? `<div class="tx"><h3 class="mid">${esc(s[1])}</h3><p>${md(s[2])}</p>${cap}</div>` : txt}</div>`;
    if (s[0] === 'n') return `<div class="sl num ${tone}"><h3 class="big" style="--n:${s[1].length}">${esc(s[1])}</h3><p>${md(s[2])}</p></div>`;
    return `<div class="sl text ${tone}">${txt}</div>`;
  }

  function drawMaps(el, ch) {
    $$('.mapbox', el).forEach(b => {
      const slide = b.closest('.sl'), i = +slide.parentElement.dataset.i, r = b.getBoundingClientRect(), quiet = 'quiet' in b.dataset;
      const m = quiet ? coverMap(ch) : slidesOf(ch)[i][3];
      if (m && r.width) b.innerHTML = IL.map(m, Math.round(r.width), Math.round(r.height), { quiet });
    });
  }

  function carousel(sec, ch, start = 0) {
    const all = slidesOf(ch), n = all.length;
    sec.dataset.c = ch.color;
    sec.innerHTML = `<header class="ph-h"><span class="av">${ch.no}</span><div><strong>${esc(ch.short)}</strong><span>${esc(ch.where)} · ${esc(ch.when)}</span></div>
        <button class="ib like" aria-label="Μου αρέσει">${ic('heart')}</button><button class="ib keep" aria-label="Αποθήκευση κάρτας">${ic('save')}</button></header>
      <div class="bars" aria-hidden="true">${all.map(() => '<i></i>').join('')}</div>
      <div class="car" tabindex="0" role="group" aria-roledescription="καρουζέλ" aria-label="${esc(ch.title)}">${all.map((s, i) => `<div class="cell" data-i="${i}">${slideHTML(ch, s, i)}</div>`).join('')}</div>
      <footer class="ph-f"><button class="rb prev" aria-label="Προηγούμενη κάρτα">${ic('prev')}</button><span class="cnt" aria-live="polite"></span><button class="rb nxt">Επόμενο ${ic('next')}</button></footer>`;
    const car = $('.car', sec), cells = $$('.cell', sec), bars = $$('.bars i', sec);
    let cur = -1;
    const mark = i => ch.id + (i ? '#' + i : '');
    const slideKey = i => i > 0 && i <= ch.slides.length ? mark(i) : ch.id;
    const paint = () => {
      const k = slideKey(cur), l = $('.like', sec), v = $('.keep', sec);
      l.classList.toggle('on', st.s.liked.includes(ch.id)); l.setAttribute('aria-pressed', st.s.liked.includes(ch.id));
      v.classList.toggle('on', st.s.saved.includes(k)); v.setAttribute('aria-pressed', st.s.saved.includes(k));
    };
    const show = i => {
      if (i === cur || i < 0 || i >= n) return;
      cur = i;
      cells.forEach((c, j) => { c.classList.toggle('on', j === i); c.inert = j !== i; });
      bars.forEach((b, j) => b.className = j < i ? 'was' : j === i ? 'now' : '');
      $('.cnt', sec).textContent = (i + 1) + ' από ' + n;
      $('.prev', sec).disabled = i === 0;
      $('.nxt', sec).innerHTML = i === n - 1 ? 'Ερώτηση ' + ic('down') : 'Επόμενο ' + ic('next');
      const an = $('animateMotion', cells[i]); if (an && !calm) try { an.beginElement(); } catch { }
      sec.classList.toggle('last', i === n - 1);
      paint();
      if (sec.classList.contains('live')) visit();
    };
    const visit = () => {
      if (!st.see(ch, cur)) return;
      if (st.seenAll(ch)) { gain(5); toast('Είδες όλο το κεφάλαιο! +5'); } else stats();
    };
    const go = i => { if (i < 0) return; if (i >= n) return nextPost(sec); car.scrollTo({ left: cells[i].offsetLeft, behavior: calm ? 'auto' : 'smooth' }); };
    car.addEventListener('scroll', () => show(Math.round(car.scrollLeft / car.clientWidth)), { passive: true });
    car.addEventListener('click', e => { if (e.target.closest('.ph') && infoOf(ch.images[cur])) return openInfo(ch, ch.images[cur]); const r = car.getBoundingClientRect(); go(cur + (e.clientX - r.left < r.width * .3 ? -1 : 1)); });
    $('.prev', sec).onclick = () => go(cur - 1);
    $('.nxt', sec).onclick = () => go(cur + 1);
    $('.like', sec).onclick = e => { if (st.toggle('liked', ch.id)) party(e.currentTarget, 10); paint(); };
    $('.keep', sec).onclick = () => { toast(st.toggle('saved', slideKey(cur)) ? 'Η κάρτα αποθηκεύτηκε' : 'Η κάρτα αφαιρέθηκε'); paint(); };
    sec.live = () => visit();
    sec.key = d => go(cur + d);
    sec.redraw = () => { drawMaps(sec, ch); car.scrollLeft = cells[cur].offsetLeft; };
    drawMaps(sec, ch);
    if (start) car.scrollLeft = cells[start].offsetLeft;
    show(start);
  }

  /* ---------- η ιστορία μιας εικόνας ---------- */
  function openInfo(ch, im) {
    const d = $('#info'), [title, ...rest] = infoOf(im), look = rest.pop();
    d.dataset.c = ch.color;
    d.innerHTML = `<button class="x" aria-label="Κλείσιμο">${ic('close')}</button>
      <div class="scr" tabindex="-1"><button class="pic" aria-label="Μεγέθυνση εικόνας"><img src="${esc(im.src)}" alt="${esc(im.alt)}"></button>
      <p class="tip">Πάτα την εικόνα για να τη δεις από κοντά</p>
      <article><p class="tag">${esc(ch.short)}</p><h2>${esc(title)}</h2>
      ${rest.map(([h, p]) => `<section><h3>${esc(h)}</h3><p>${esc(p)}</p></section>`).join('')}
      <div class="look"><p class="tag">Σειρά σου</p><h3>${esc(look.q)}</h3><button class="rb ans">Δες την απάντηση</button><p hidden>${esc(look.a)}</p></div>
      <p class="src">${esc(im.alt)}. <a href="${esc(im.page)}" target="_blank" rel="noopener">${esc(im.credit)}</a></p>
      <button class="rb back">Πίσω στο κεφάλαιο</button></article></div>`;
    const pic = $('.pic', d);
    pic.onclick = e => {
      const r = pic.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (pic.classList.toggle('zoom')) pic.scrollTo((pic.scrollWidth - pic.clientWidth) * x, (pic.scrollHeight - pic.clientHeight) * y);
      $('.tip', d).textContent = pic.classList.contains('zoom') ? 'Σύρε για να ψάξεις. Πάτα ξανά για να μικρύνει' : 'Πάτα την εικόνα για να τη δεις από κοντά';
    };
    $('.ans', d).onclick = e => { e.currentTarget.nextElementSibling.hidden = false; e.currentTarget.remove(); $('.scr', d).focus({ preventScroll: true }); };
    $('.x', d).onclick = $('.back', d).onclick = () => history.back();
    history.pushState({ info: 1 }, ''); // το «πίσω» του κινητού κλείνει το παράθυρο
    d.showModal();
    $('.scr', d).focus({ preventScroll: true });
  }
  $('#info').addEventListener('cancel', e => { e.preventDefault(); history.back(); });
  $('#info').addEventListener('click', e => { if (e.target.id === 'info') history.back(); });
  addEventListener('popstate', () => { if ($('#info').open) $('#info').close(); });

  /* ---------- κινούμενη ιστορία ---------- */
  function reel(sec, ch) {
    sec.dataset.c = ch.color;
    sec.innerHTML = `<div class="reel"></div><footer class="ph-f"><button class="rb re">${ic('again')} Ξανά</button><button class="rb nxt">Ερώτηση ${ic('down')}</button></footer>`;
    const p = IL.player($('.reel', sec), IL.sceneOf(ch), { ic });
    $('.re', sec).onclick = () => { p.pause(); p.seek(0); p.play(); };
    $('.nxt', sec).onclick = () => nextPost(sec);
    sec.live = () => { if (!calm) p.play(); };  // με μειωμένη κίνηση ξεκινά μόνο με πάτημα
    sec.away = p.pause;
    sec.redraw = p.size;
    sec.player = p;
  }
  document.addEventListener('visibilitychange', () => { const s = $('.post.live'); if (document.hidden) s?.away?.(); });

  /* ---------- ερωτήσεις ---------- */
  let combo = 0;
  const CHEER = ['Σωστό!', 'Μπράβο!', 'Το ’χεις!', 'Τέλεια!', 'Ακριβώς!'];
  function result(sec, ok, pts, why, clean = ok) {
    const run = sec.item.run; sec.answered = true;
    combo = ok ? combo + 1 : 0; if (!run) score[ok ? 'ok' : 'no']++;
    const next = run ? step(sec, ok) : clean ? '' : drill(sec); // '', 'more' ή 'done'
    if (ok) { gain(pts); tone(combo > 2 || next === 'done' ? [523, 659, 784, 1047] : [523, 784]); party($('.qz', sec), next === 'done' ? 40 : 26); navigator.vibrate?.(18); }
    else tone([220, 185]);
    const f = $('.fb', sec), left = run ? NEED - run.ok : NEED;
    const cheer = next === 'done' ? 'Τώρα το ’μαθες!' : CHEER[Math.random() * CHEER.length | 0];
    const todo = next !== 'more' ? '' : run && ok ? (left === 1 ? 'Άλλη μία!' : `Άλλες ${left}!`)
      : run ? `Πάμε άλλες ${NEED}, για να σου μείνει.` : `${ok ? 'Σου ξέφυγε ένα. ' : ''}Λύσε ${NEED} παρόμοιες για να συνεχίσει η ροή.`;
    f.className = 'fb on ' + (ok ? 'ok' : 'no');
    f.innerHTML = `<strong>${ok ? cheer + ` +${pts}` + (combo > 2 && next !== 'done' ? ` · ${combo} στη σειρά!` : '') : 'Όχι ακριβώς'}</strong>${run && drillTip(sec.item) ? '' : `<p>${esc(why)}</p>`}${todo ? `<p class="todo">${todo}</p>` : ''}<button class="rb nxt">${next === 'more' ? 'Επόμενη' : 'Συνέχεια'} ${ic('down')}</button>`;
    $('.nxt', f).onclick = () => nextPost(sec);
    $('.nxt', f).focus({ preventScroll: true });
    requestAnimationFrame(() => f.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' })); // σε μικρή οθόνη το κουμπί να φαίνεται
  }

  const retry = (sec, q) => insertAfter(sec, 3, { type: 'quiz', q, again: true }); // όπου δεν υπάρχει εξάσκηση, ξαναέρχεται λίγο πιο κάτω

  /* ---------- εξάσκηση μετά από λάθος ----------
     Κάθε λάθος φέρνει 3 παρόμοιες. Λάθος μέσα στην εξάσκηση φέρνει άλλες 3. Ώσπου να λυθούν 3, η ροή σταματά εκεί. */
  const NEED = 3;
  const posts = () => $$('#feed > .post');

  const yr = v => v < 0 ? Math.floor(-v) + ' π.Χ.' : Math.floor(v); // οι π.Χ. χρονιές γράφονται αρνητικές

  // Από τη «μηχανή του χρόνου»: τα ίδια γεγονότα ανά δύο
  const eventPairs = evs => evs.flatMap((a, i) => evs.slice(i + 1).map(b => {
    const [x, y] = [a, b].sort((m, n) => m[0] - n[0]);
    return { q: 'Ποιο έγινε πρώτο;', answer: x[1], wrong: [y[1]], why: `${x[1]}: ${yr(x[0])}. ${y[1]}: ${yr(y[0])}.` };
  }));

  function drill(sec) {
    const it = sec.item, pool = it.type === 'order' ? eventPairs(it.events) : IL.drillsFor(it.q);
    if (pool.length < NEED) return '';
    serve(sec, { pool, used: new Set(), q: it.q, color: sec.dataset.c, ok: 0, round: 0 });
    return 'more';
  }
  // Πρώτα όσες δεν έχει δει, μετά ξανά οι παλιές, ποτέ αμέσως η ίδια
  function serve(sec, run) {
    const last = sec.item.run && sec.item.q;
    const fresh = shuffle(run.pool.filter(q => !run.used.has(q))), old = shuffle(run.pool.filter(q => run.used.has(q) && q !== last));
    clearRun(run, sec); run.ok = 0; run.round++;
    sec.after(...[...fresh, ...old].slice(0, NEED).map((q, i) => { run.used.add(q); return section({ type: 'quiz', q, run, n: i + 1, round: run.round }); }));
    lock();
  }
  // Βγάζει από τη ροή όσες του γύρου έμειναν αναπάντητες κάτω από την κάρτα
  function clearRun(run, sec) { posts().forEach(s => { if (s.item.run === run && !s.answered && sec.compareDocumentPosition(s) & 4) s.remove(); }); }
  function step(sec, ok) {
    const run = sec.item.run;
    if (run.done) return '';
    if (!ok) { serve(sec, run); return 'more'; }
    if (++run.ok < NEED) return 'more';
    run.done = true; clearRun(run, sec); lock();
    if (run.q) st.answer(run.q, true); // η αρχική ερώτηση μετράει πια για σωστή
    return 'done';
  }
  function lock() {
    let open = null, shut = false;
    posts().forEach(s => { const r = s.item.run; if (open && r !== open) shut = true; s.hidden = shut; if (r && !r.done) open = r; });
  }
  const drillTag = it => `${it.round > 1 ? 'Πάμε ξανά' : 'Εξάσκηση'} · ${it.n} από ${NEED}`;
  const drillTip = it => it.run && it.round > 1 && it.q.tip ? `<p class="hint">Θυμήσου: ${esc(it.q.tip)}</p>` : '';

  function exercise(sec, item) {
    const q = item.q, x = IL.exercises[q.k];
    sec.dataset.c = IL.by('chapters', q.chapterId).color;
    sec.innerHTML = `<div class="qz ex x-${q.k}"><p class="tag">${item.run ? drillTag(item) : item.again ? 'Δεύτερη ευκαιρία' : x.tag}</p><h2>${x.title ? x.title(q) : esc(q.q)}</h2>${drillTip(item)}<div class="box"></div><div class="fb" aria-live="polite"></div></div>`;
    x.draw($('.box', sec), q, (ok, clean = ok) => {
      if (!item.run) st.answer(q, ok);
      result(sec, ok, x.pts || (item.again || item.run ? 5 : combo >= 2 ? 15 : 10), q.why || 'Διάβασέ το δυνατά σε κάποιον. Θα ακούσεις πράγματα που δεν βλέπεις.', clean);
      if (!ok && !item.again && !item.run && !IL.drillGroup(q)) retry(sec, q);
    });
  }

  function quiz(sec, item) {
    if (item.q.k) return exercise(sec, item);
    const q = item.q, ch = IL.by('chapters', q.chapterId) || {};
    const opts = q.tf ? [{ t: 'Αλήθεια', ok: q.answer === true }, { t: 'Μύθος', ok: q.answer === false }]
      : shuffle([{ t: q.answer, ok: true }, ...q.wrong.map(t => ({ t }))]);
    sec.dataset.c = ch.color || item.run.color;
    sec.innerHTML = `<div class="qz ${q.tf ? 'tf' : ''} ${q.q.length > 75 ? 'long' : ''}"><p class="tag">${item.run ? drillTag(item) : item.again ? 'Δεύτερη ευκαιρία' : q.tf ? 'Αλήθεια ή μύθος;' : esc(ch.short)}</p><h2>${esc(q.q)}</h2>${drillTip(item)}
      <div class="opts">${opts.map((o, i) => `<button data-i="${i}"><span>${esc(o.t)}</span></button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`;
    const bs = $$('.opts button', sec);
    bs.forEach((b, i) => b.onclick = () => {
      const ok = !!opts[i].ok;
      bs.forEach((x, j) => { x.disabled = true; if (opts[j].ok) { x.classList.add('ok'); x.insertAdjacentHTML('beforeend', ic('check')); } });
      if (!ok) { b.classList.add('no'); b.insertAdjacentHTML('beforeend', ic('x')); }
      if (!item.run) st.answer(q, ok);
      result(sec, ok, item.again || item.run ? 5 : combo >= 2 ? 15 : 10, q.why);
      if (!ok && !item.again && !item.run && !IL.drillGroup(q)) retry(sec, q);
    });
  }

  function order(sec, item) {
    const right = [...item.events].sort((a, b) => a[0] - b[0]);
    let mix; do mix = shuffle(right); while (mix.every((e, i) => e === right[i]));
    sec.dataset.c = item.color;
    sec.innerHTML = `<div class="qz ord"><p class="tag">Μηχανή του χρόνου · 20 πόντοι</p><h2>Τι έγινε πρώτα;</h2><p class="hint">Πάτα τα γεγονότα με τη σειρά, από το πιο παλιό.</p>
      <div class="opts">${mix.map((e, i) => `<button data-i="${i}"><b></b><span>${esc(e[1])}</span></button>`).join('')}</div><button class="undo" hidden>Ξανά από την αρχή</button><div class="fb" aria-live="polite"></div></div>`;
    const bs = $$('.opts button', sec), undo = $('.undo', sec); let pick = [];
    undo.onclick = () => { pick = []; undo.hidden = true; bs.forEach(b => { b.disabled = false; b.classList.remove('sel'); $('b', b).textContent = ''; }); };
    bs.forEach((b, i) => b.onclick = () => {
      pick.push(mix[i]); b.disabled = true; b.classList.add('sel'); $('b', b).textContent = pick.length; undo.hidden = false;
      if (pick.length < mix.length) return;
      undo.hidden = true;
      const ok = pick.every((e, j) => e === right[j]);
      bs.forEach((x, j) => { x.classList.add(pick.indexOf(mix[j]) === right.indexOf(mix[j]) ? 'ok' : 'no'); $('b', x).textContent = yr(mix[j][0]); });
      result(sec, ok, 20, 'Η σωστή σειρά: ' + right.map(e => e[1] + ' (' + yr(e[0]) + ')').join(', ') + '.');
    });
  }

  function flash(sec, ch) {
    sec.dataset.c = ch.color;
    sec.innerHTML = `<div class="qz fl"><p class="tag">Κεφάλαιο ${ch.no} · Θυμάσαι;</p><h2>${esc(ch.short)}</h2><p class="hint">Πες από μέσα σου τρία πράγματα. Μετά άνοιξε την κάρτα.</p>
      <ol hidden>${ch.keys.map(k => `<li>${esc(k)}</li>`).join('')}</ol><button class="rb nxt">Δείξε μου</button></div>`;
    const b = $('.nxt', sec); let open = false;
    b.onclick = () => { if (open) return nextPost(sec); open = true; $('ol', sec).hidden = false; b.innerHTML = 'Συνέχεια ' + ic('down'); };
  }

  function finish(sec) {
    const draw = () => {
      const total = score.ok + score.no, left = IL.chaptersOf(st.s.bookId).find(c => !st.seenAll(c) && !(st.s.sel[st.s.bookId] || []).includes(c.id));
      sec.innerHTML = `<div class="qz end"><p class="tag">Έφτασες στο τέλος</p><h2>${!total ? 'Αυτά ήταν για τώρα' : score.no === 0 ? 'Όλα σωστά!' : score.ok >= score.no ? 'Πολύ καλή δουλειά!' : 'Καλή προσπάθεια!'}</h2>
        <div class="sum"><div><b>${score.ok}/${total}</b>σωστές</div><div><b>${st.today()}</b>πόντοι σήμερα</div><div><b>${st.streak()}</b>${st.streak() === 1 ? 'μέρα' : 'μέρες'} σερί</div></div>
        <p>Ώρα για ένα διάλειμμα. Το μυαλό κρατά περισσότερα όταν ξεκουράζεται.</p>
        ${left ? `<button class="rb nxt more">Επόμενο: ${esc(left.short)}</button>` : ''}<button class="rb ghost rev">Κάνε επανάληψη</button><button class="rb ghost pick">Διάλεξε κεφάλαια</button></div>`;
      if (left) $('.more', sec).onclick = () => { st.s.sel[st.s.bookId] = [left.id]; st.s.mode = 'learn'; st.save(); startFeed(); };
      $('.rev', sec).onclick = () => { st.s.mode = 'review'; st.save(); startFeed(); };
      $('.pick', sec).onclick = () => go('learn');
    };
    sec.dataset.c = 'saffron'; draw(); sec.live = () => { draw(); if (score.ok) party($('.qz', sec), 34); };
  }

  /* ---------- ροή ---------- */
  let score = { ok: 0, no: 0 }, io, ioLive, feedKey = '';
  const chosen = () => { const ids = st.s.sel[st.s.bookId] || []; return IL.chaptersOf(st.s.bookId).filter(c => ids.includes(c.id)); };

  function queue(chs, mode) {
    const out = [], evs = [];
    const orderItem = color => { const pool = shuffle([...new Map(evs.map(e => [Math.floor(e[0]), e])).values()]); if (pool.length >= 3) out.push({ type: 'order', events: pool.slice(0, 4), color }); };
    if (mode === 'review') {
      const wrong = q => (st.s.quiz[q.id] && !st.s.quiz[q.id].last) ? 0 : 1;
      const qs = shuffle(chs.flatMap(c => c.quiz)).sort((a, b) => wrong(a) - wrong(b)); // πρώτα όσα είχε λάθος
      const cards = shuffle(chs); evs.push(...chs.flatMap(c => c.events));
      const step = Math.max(1, Math.ceil(qs.length / cards.length));
      qs.forEach((q, i) => { if (i % step === 0 && cards.length) out.push({ type: 'flash', ch: cards.pop() }); out.push({ type: 'quiz', q }); if (i % 7 === 6) orderItem(IL.by('chapters', q.chapterId).color); });
    } else {
      const later = []; // μία ερώτηση κάθε κεφαλαίου έρχεται μετά το επόμενο, για να δουλέψει η μνήμη
      chs.forEach((ch, i) => {
        const [a, b, ...rest] = ch.quiz;
        out.push({ type: 'car', ch });
        if (IL.sceneOf(ch)) out.push({ type: 'reel', ch });
        out.push({ type: 'quiz', q: a });
        if (later.length) out.push({ type: 'quiz', q: later.shift() });
        rest.forEach(q => out.push({ type: 'quiz', q })); later.push(b); evs.push(...ch.events);
        if (i % 2 === 1) orderItem(ch.color);
      });
      later.forEach(q => out.push({ type: 'quiz', q }));
    }
    out.push({ type: 'end' });
    return out;
  }

  function section(item) {
    const s = document.createElement('section'); s.className = 'post t-' + item.type; s.item = item; io.observe(s); ioLive.observe(s); return s;
  }
  function fill(s) {
    if (s.done) return; s.done = true; const it = s.item;
    if (it.type === 'car') carousel(s, it.ch, it.start || 0);
    else if (it.type === 'reel') reel(s, it.ch);
    else if (it.type === 'quiz') quiz(s, it);
    else if (it.type === 'order') order(s, it);
    else if (it.type === 'flash') flash(s, it.ch);
    else finish(s);
  }
  function insertAfter(sec, k, item) {
    let ref = sec; while (k-- && ref.nextElementSibling && ref.nextElementSibling.item.type !== 'end') ref = ref.nextElementSibling;
    ref.after(section(item));
  }
  function nextPost(sec) { let n = sec.nextElementSibling; if (sec.item.run && (!n || n.hidden)) n = posts().find(s => s.item.run === sec.item.run && !s.answered); if (n) $('#feed').scrollTo({ top: n.offsetTop, behavior: calm ? 'auto' : 'smooth' }); }

  function startFeed(items) {
    const feed = $('#feed'), chs = chosen();
    go('feed', true);
    score = { ok: 0, no: 0 }; combo = 0; io?.disconnect(); ioLive?.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && fill(e.target)), { root: feed, rootMargin: '120% 0px' });
    ioLive = new IntersectionObserver(es => es.forEach(e => { e.target.classList.toggle('live', e.isIntersecting); if (e.isIntersecting) { fill(e.target); e.target.live?.(); } else e.target.away?.(); }), { root: feed, threshold: .7 });
    feed.innerHTML = ''; feed.scrollTop = 0;
    if (!items && !chs.length) { feed.innerHTML = '<section class="post empty"><div class="qz"><h2>Διάλεξε κεφάλαια για να γεμίσει η ροή σου</h2><button class="rb nxt">Πάμε στα κεφάλαια</button></div></section>'; $('.nxt', feed).onclick = () => go('learn'); return; }
    feed.append(...(items || queue(chs, st.s.mode)).map(section));
  }

  /* ---------- μαθήματα ---------- */
  let gradeId = 'st', path = 'grade'; // 'grade' = λίστα μαθημάτων, 'book' = κεφάλαια
  function learnView() {
    const v = $('#learn'), c = IL.catalog;
    const tabs = `<div class="grades" role="tablist" aria-label="Τάξη">${c.grades.map(g => `<button role="tab" data-g="${g.id}" aria-selected="${g.id === gradeId}">${g.short}</button>`).join('')}</div>`;
    if (path === 'grade') {
      const g = IL.by('grades', gradeId), subs = IL.subjectsOf(gradeId);
      const has = s => IL.booksOf(s.id).some(b => IL.unitsOf(b.id).length);
      subs.sort((a, b) => has(b) - has(a));
      v.innerHTML = `${tabs}<h1>${g.name}</h1><p class="lead">${subs.some(has) ? 'Διάλεξε μάθημα. Τα υπόλοιπα ετοιμάζονται.' : 'Τα μαθήματα αυτής της τάξης ετοιμάζονται.'}</p>
        <div class="subs">${subs.map(s => `<button data-s="${s.id}" data-c="${s.color}" ${has(s) ? '' : 'disabled'}><strong>${esc(s.name)}</strong><span>${has(s) ? esc(s.about) : s.about ? esc(s.about) + ' · σύντομα' : 'Σύντομα'}</span></button>`).join('')}</div>`;
      $$('[data-s]', v).forEach(b => b.onclick = () => { path = 'book'; st.s.bookId = IL.booksOf(b.dataset.s)[0].id; first(); st.save(); learnView(); $('#learn').scrollTop = 0; });
    } else {
      const book = IL.by('books', st.s.bookId), sub = IL.by('subjects', book.subjectId), sel = new Set(st.s.sel[book.id] || []);
      v.innerHTML = `<button class="crumb">${ic('prev')} ${IL.by('grades', sub.gradeId).name}</button><h1>${esc(sub.name)}</h1><p class="lead">Τσέκαρε τα κεφάλαια που θέλεις να δεις.</p>
        <div class="books">${IL.booksOf(sub.id).map(b => `<button data-b="${b.id}" ${IL.unitsOf(b.id).length ? '' : 'disabled'} aria-pressed="${b.id === book.id}"><strong>${esc(b.name)}</strong><span>${esc(b.note)}</span></button>`).join('')}</div>
        ${IL.unitsOf(book.id).map(u => { const cs = IL.chaptersOf(u.id); return `<section class="unit" data-c="${u.color}"><label class="uh"><input type="checkbox" data-u="${u.id}"><span class="bx">${ic('check')}</span><span><small>Ενότητα ${u.n} · ${cs.length} ${cs.length === 1 ? 'κεφάλαιο' : 'κεφάλαια'}</small><strong>${esc(u.title)}</strong></span></label>
          ${cs.map(ch => { const p = Math.round(st.progress(ch) * 100); return `<label class="ch"><input type="checkbox" value="${ch.id}" ${sel.has(ch.id) ? 'checked' : ''}><span class="bx">${ic('check')}</span><span class="nm"><strong>${ch.no}. ${esc(ch.short)}${IL.sceneOf(ch) ? ic('play') + '<span class="vh">με κινούμενη ιστορία</span>' : ''}</strong><small>${esc(ch.title === ch.short ? ch.when : ch.title)}</small></span><span class="pr" style="--p:${p}" aria-label="Πρόοδος ${p}%">${p === 100 ? ic('check') : p ? p + '%' : ''}</span></label>`; }).join('')}</section>`; }).join('')}
        <div class="start"><div class="seg" role="group" aria-label="Τρόπος"><button data-m="learn">Μαθαίνω</button><button data-m="review">Επανάληψη</button></div><button class="rb nxt" id="goBtn"></button></div>`;
      const sync = () => {
        const on = $$('.ch input:checked', v).map(i => i.value); st.s.sel[book.id] = on; st.save();
        $$('.unit', v).forEach(u => { const a = $$('.ch input', u), k = a.filter(i => i.checked).length, h = $('.uh input', u); h.checked = k === a.length; h.indeterminate = k > 0 && k < a.length; });
        $$('[data-m]', v).forEach(b => b.setAttribute('aria-pressed', b.dataset.m === st.s.mode));
        const g = $('#goBtn', v); g.disabled = !on.length; g.innerHTML = on.length ? `Πάμε! ${on.length} ${on.length === 1 ? 'κεφάλαιο' : 'κεφάλαια'}` : 'Διάλεξε κεφάλαιο';
      };
      v.onchange = e => { const u = e.target.dataset.u; if (u) $$('.ch input', e.target.closest('.unit')).forEach(i => i.checked = e.target.checked); sync(); };
      $$('[data-m]', v).forEach(b => b.onclick = () => { st.s.mode = b.dataset.m; sync(); });
      $$('[data-b]', v).forEach(b => b.onclick = () => { st.s.bookId = b.dataset.b; first(); st.save(); learnView(); });
      $('.crumb', v).onclick = () => { gradeId = sub.gradeId; path = 'grade'; learnView(); $('#learn').scrollTop = 0; };
      $('#goBtn', v).onclick = () => startFeed();
      sync();
    }
    $$('[data-g]', v).forEach(b => b.onclick = () => { gradeId = b.dataset.g; learnView(); $(`[data-g="${gradeId}"]`, v).focus(); });
  }

  /* ---------- αποθηκευμένα ---------- */
  function savedView() {
    const v = $('#saved'), items = st.s.saved.map(k => { const [id, i] = k.split('#'); return { k, ch: IL.by('chapters', id), i: +i || 0 }; }).filter(x => x.ch).reverse();
    v.innerHTML = `<h1>Αποθηκευμένα</h1>${items.length ? `<div class="grid">${items.map(({ ch, i }, j) => { const im = ch.images[i], s = i ? ch.slides[i - 1] : null; return `<button data-j="${j}" data-c="${ch.color}">${im ? `<img src="${esc(im.src)}" alt="" loading="lazy">` : ''}<span>${esc(s ? s[1] : ch.short)}</span></button>`; }).join('')}</div>`
      : `<p class="lead">Πάτα το ${ic('save')} σε μια κάρτα για να τη βρίσκεις εδώ πριν από το διαγώνισμα.</p>`}`;
    $$('[data-j]', v).forEach(b => b.onclick = () => { const x = items[b.dataset.j]; startFeed([{ type: 'car', ch: x.ch, start: x.i }, ...(IL.sceneOf(x.ch) ? [{ type: 'reel', ch: x.ch }] : []), ...x.ch.quiz.map(q => ({ type: 'quiz', q })), { type: 'end' }]); });
  }

  /* ---------- εγώ ---------- */
  const STEPS = [0, 100, 300, 700, 1300, 2200, 3500];
  const TITLES = {
    istoria: ['Περίεργος νους', 'Εξερευνητής', 'Χαρτογράφος', 'Χρονικογράφος', 'Αρχειοφύλακας', 'Ιστορικός', 'Θρύλος της Ιστορίας'],
    glossa: ['Περίεργος νους', 'Κυνηγός λέξεων', 'Λύτης γρίφων', 'Παραμυθάς', 'Δημοσιογράφος', 'Συγγραφέας', 'Θρύλος των λέξεων'],
    fysika: ['Περίεργος νους', 'Παρατηρητής', 'Πειραματιστής', 'Εφευρέτης', 'Εξερευνητής της φύσης', 'Επιστήμονας', 'Θρύλος των πειραμάτων'],
    geografia: ['Περίεργος νους', 'Ταξιδευτής', 'Πλοηγός', 'Χαρτογράφος', 'Εξερευνητής', 'Γεωγράφος', 'Θρύλος του πλανήτη'],
    thriskeftika: ['Περίεργος νους', 'Προσκυνητής', 'Αναγνώστης', 'Υμνωδός', 'Αγιογράφος', 'Σοφός', 'Θρύλος των μνημείων'],
    agglika: ['Περίεργος νους', 'Word hunter', 'Storyteller', 'Reporter', 'Traveller', 'Writer', 'English legend'],
    mathimatika: ['Περίεργος νους', 'Μετρητής', 'Λογιστής του μυαλού', 'Λύτης γρίφων', 'Γεωμέτρης', 'Μαθηματικός', 'Θρύλος των αριθμών']
  };
  function meView() {
    const LEVELS = TITLES[IL.by('subjects', IL.by('books', st.s.bookId).subjectId).typeId].map((t, i) => [STEPS[i], t]);
    const v = $('#me'), s = st.s, li = LEVELS.findLastIndex(l => s.points >= l[0]), nx = LEVELS[li + 1], w = st.week(), mx = Math.max(30, ...w.map(d => d.points));
    const chs = IL.chaptersOf(s.bookId), pct = nx ? (s.points - LEVELS[li][0]) / (nx[0] - LEVELS[li][0]) * 100 : 100, credits = [...new Map(Object.values(IL.images).flatMap(b => Object.values(b)).flatMap(o => Object.values(o)).map(c => [c.src, c])).values()];
    v.innerHTML = `<div class="hero"><p>Επίπεδο ${li + 1}</p><h1>${LEVELS[li][1]}</h1><div class="lv"><i style="width:${pct}%"></i></div><p>${nx ? `${nx[0] - s.points} πόντοι για «${nx[1]}»` : 'Έφτασες στην κορυφή!'}</p></div>
      <div class="sum"><div><b>${s.points}</b>πόντοι</div><div><b>${st.streak()}</b>${st.streak() === 1 ? 'μέρα' : 'μέρες'} σερί</div><div><b>${chs.filter(c => st.seenAll(c)).length}/${chs.length}</b>κεφάλαια</div></div>
      <h2>Η εβδομάδα σου</h2><div class="week">${w.map(d => `<div class="${d.today ? 'td' : ''}"><span>${d.points || ''}</span><i style="height:${d.points / mx * 100}%"></i><b>${d.label}</b></div>`).join('')}</div>
      <h2>Πόσα ξέρεις: ${esc(IL.by('subjects', IL.by('books', s.bookId).subjectId).name)}</h2><div class="ub">${IL.unitsOf(s.bookId).map(u => { const cs = IL.chaptersOf(u.id), p = Math.round(cs.reduce((a, c) => a + st.progress(c), 0) / cs.length * 100); return `<div data-c="${u.color}"><span>${esc(u.short)}</span><b>${p}%</b><div><i style="width:${p}%"></i></div></div>`; }).join('')}</div>
      <h2>Ρυθμίσεις</h2><label class="sw"><span>Ήχοι στις ερωτήσεις</span><input type="checkbox" id="snd" ${s.sound ? 'checked' : ''}></label>
      <details><summary>Μεταφορά προόδου σε άλλη συσκευή</summary><p>Η πρόοδος μένει μόνο σε αυτή τη συσκευή. Αντίγραψε τον κωδικό και επικόλλησέ τον στην άλλη.</p><button class="rb ghost" id="cp">Αντιγραφή κωδικού</button><textarea id="code" rows="3" placeholder="Επικόλλησε εδώ τον κωδικό" aria-label="Κωδικός προόδου"></textarea><button class="rb ghost" id="im">Φόρτωση κωδικού</button><p>Η φόρτωση αντικαθιστά την πρόοδο που υπάρχει εδώ.</p></details>
      <details><summary>Διαγραφή προόδου</summary><p>Σβήνονται πόντοι, σερί και αποθηκευμένα. Δεν γυρίζει πίσω.</p><button class="rb danger" id="rs">Διαγραφή όλων</button></details>
      <details><summary>Πηγές και άδειες</summary><p>Τα κείμενα είναι πρωτότυπα και ακολουθούν τα κεφάλαια του σχολικού βιβλίου. Η εφαρμογή δεν είναι επίσημο υλικό του Υπουργείου Παιδείας. Ακτογραμμές: Natural Earth.</p>${credits.length ? `<ul class="cr">${credits.map(c => `<li><a href="${esc(c.page)}" target="_blank" rel="noopener">${esc(c.alt)}</a>. ${esc(c.credit)}</li>`).join('')}</ul>` : ''}</details>`;
    $('#snd').onchange = e => { s.sound = e.target.checked; st.save(); };
    $('#cp').onclick = async () => { const c = st.exportCode(); try { await navigator.clipboard.writeText(c); toast('Ο κωδικός αντιγράφηκε'); } catch { $('#code').value = c; $('#code').select(); toast('Αντίγραψε τον κωδικό από το πλαίσιο'); } };
    $('#im').onclick = () => { if (st.importCode($('#code').value)) { feedKey = ''; stats(); meView(); toast('Η πρόοδος φορτώθηκε'); } else toast('Ο κωδικός δεν είναι σωστός'); };
    $('#rs').onclick = () => { st.reset(); feedKey = ''; first(); stats(); meView(); toast('Η πρόοδος σβήστηκε'); };
  }

  /* ---------- πλοήγηση ---------- */
  let view = '';
  function go(name, started) {
    if (name !== 'feed') $('.post.live')?.away?.();
    view = name;
    $$('main > div').forEach(d => d.hidden = d.id !== name);
    $$('nav button').forEach(b => b.setAttribute('aria-current', b.dataset.v === name ? 'page' : 'false'));
    if (name === 'learn') learnView();
    if (name === 'saved') savedView();
    if (name === 'me') meView();
    const key = JSON.stringify([st.s.bookId, st.s.sel[st.s.bookId], st.s.mode]);
    if (started) feedKey = key;
    else if (name === 'feed' && key !== feedKey) startFeed();
  }
  const first = () => { if (!st.s.sel[st.s.bookId]) { st.s.sel[st.s.bookId] = IL.chaptersOf(st.s.bookId).slice(0, 3).map(c => c.id); } };

  IL.build(); st.load(); first(); stats();
  $$('nav button').forEach(b => { b.insertAdjacentHTML('afterbegin', ic(b.dataset.i)); b.onclick = () => go(b.dataset.v); });
  document.addEventListener('keydown', e => {
    if (view !== 'feed' || $('#info').open || e.target.closest('input,textarea')) return;
    const sec = $('.post.live'); if (!sec) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { if (sec.key) { e.preventDefault(); sec.key(e.key === 'ArrowRight' ? 1 : -1); } }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = e.key === 'ArrowDown' ? sec.nextElementSibling : sec.previousElementSibling; if (n && !n.hidden) $('#feed').scrollTo({ top: n.offsetTop, behavior: calm ? 'auto' : 'smooth' }); }
  });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (view !== 'feed') return; const live = $('.post.live'); $$('.post').forEach(s => s.redraw?.()); if (live) $('#feed').scrollTop = live.offsetTop; }, 200); });
  go(Object.keys(st.s.seen).length ? 'feed' : 'learn');
}
