/* Κινούμενες ιστορίες: σκηνή σε canvas 400×640, κείμενο ανά στιγμή, παίκτης σαν Reel.
   Κάθε σκηνή είναι συνάρτηση του χρόνου, οπότε σταματά, γυρίζει πίσω και ξαναπαίζει ακριβώς ίδια. */
{
  const W = 400, H = 640, TAU = Math.PI * 2;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const seg = (t, a, b) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };       // ομαλά από 0 σε 1
  const lin = (t, a, b) => clamp((t - a) / (b - a));
  const mix = (a, b, k) => a + (b - a) * k;
  const rnd = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };    // σταθερή «τύχη»

  function kit(c) {
    const K = { c, W, H, TAU, clamp, seg, lin, mix, rnd };
    const poly = (p, col) => { c.beginPath(); p.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0], q[1])); c.closePath(); c.fillStyle = col; c.fill(); };
    K.poly = poly;
    K.at = (x, y, s, r, f) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (s !== 1) c.scale(...(Array.isArray(s) ? s : [s, s])); f(); c.restore(); };
    K.alpha = (a, f) => { if (a <= .003) return; c.save(); c.globalAlpha *= clamp(a); f(); c.restore(); };
    K.dot = (x, y, r, col) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fillStyle = col; c.fill(); };
    K.line = (p, col, w = 2, dash) => { c.beginPath(); p.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](q[0], q[1])); c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.setLineDash(dash || []); c.stroke(); c.setLineDash([]); };
    K.sky = (...cols) => { const g = c.createLinearGradient(0, -40, 0, 460); cols.forEach((k, i) => g.addColorStop(i / (cols.length - 1), k)); c.fillStyle = g; c.fillRect(-300, -200, 1000, 1100); };
    K.glow = (x, y, r, col, a = 1) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'transparent'); K.alpha(a, () => { c.globalCompositeOperation = 'screen'; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); }); };
    K.stars = (a, ymax = 260) => K.alpha(a, () => { for (let i = 0; i < 70; i++) K.dot(rnd(i) * 520 - 60, rnd(i + 99) * ymax - 30, .6 + rnd(i + 7) * 1.1, '#fff'); });
    K.sea = (y, col, t, amp = 4, len = 90, sp = 1) => {
      c.beginPath(); c.moveTo(-300, 900);
      for (let x = -300; x <= 700; x += 8) c.lineTo(x, y + Math.sin(x / len * TAU + t * sp) * amp + Math.sin(x / len * 2.3 * TAU - t * sp * 1.4) * amp * .35);
      c.lineTo(700, 900); c.closePath(); c.fillStyle = col; c.fill();
    };
    K.ridge = (y, h, seed, col, dx = 0, rough = 1) => {
      c.beginPath(); c.moveTo(-300, 900);
      for (let x = -300; x <= 700; x += 6) {
        const u = (x + dx) / 100 + seed * 7.3;
        const p = Math.abs(Math.sin(u * .9)) * .55 + Math.abs(Math.sin(u * 1.7 + seed)) * .3 + Math.sin(u * 5.1) * .06 * rough + Math.sin(u * 11) * .025 * rough;
        c.lineTo(x, y - p * h);
      }
      c.lineTo(700, 900); c.closePath(); c.fillStyle = col; c.fill();
    };
    K.cloud = (x, y, s, col) => K.at(x, y, s, 0, () => { c.beginPath(); [[-34, 4, 16], [-14, -6, 22], [12, -10, 26], [36, 2, 18], [0, 8, 14]].forEach(([a, b, r]) => { c.moveTo(a + r, b); c.arc(a, b, r, 0, TAU); }); c.rect(-34, 4, 70, 16); c.fillStyle = col; c.fill(); });

    // Ιστιοφόρο από το πλάι. Κοιτάζει δεξιά, dir -1 για αριστερά.
    K.ship = (x, y, s, o = {}) => {
      const { hull = '#3a2415', trim = '#c98a3b', sail = '#f3e6cc', flag = '#c2263f', dir = 1, roll = 0, furl = 0, masts = 3, ports = 0, lamps = 0, cross = '' } = o;
      K.at(x, y, [s * dir, s], roll * dir, () => {
        const ms = masts === 3 ? [[-34, 72], [0, 92], [34, 74]] : masts === 2 ? [[-16, 70], [20, 78]] : [[2, 72]];
        ms.forEach(([mx, mh], i) => {
          K.line([[mx, -4], [mx, -mh]], hull, 3);
          const k = 1 - furl, wide = mh * .27;
          [[.26, .62, 1], [.66, .94, .74]].forEach(([a, b, w]) => {
            const y0 = -mh * b, y1 = mix(y0 + 4, -mh * a, k), hw = wide * w;
            c.beginPath(); c.moveTo(mx - hw, y0); c.lineTo(mx + hw, y0);
            c.quadraticCurveTo(mx + hw + 9 * k, (y0 + y1) / 2, mx + hw * 1.08, y1);
            c.quadraticCurveTo(mx + 3, y1 - 5 * k, mx - hw * 1.02, y1);
            c.quadraticCurveTo(mx - hw + 8 * k, (y0 + y1) / 2, mx - hw, y0);
            c.fillStyle = sail; c.fill(); K.line([[mx - hw - 2, y0], [mx + hw + 2, y0]], hull, 2);
            if (cross && w === 1 && k > .6) { K.line([[mx + 4, y0 + 5], [mx + 4, y1 - 7]], cross, 3); K.line([[mx - 5, (y0 + y1) / 2 - 1], [mx + 13, (y0 + y1) / 2 - 1]], cross, 3); }
          });
          if (flag && i === (masts > 1 ? 1 : 0)) poly([[mx, -mh], [mx - 17, -mh + 4], [mx, -mh + 9]], flag);
        });
        K.line([[46, -10], [76, -26]], hull, 3);
        if (!furl) poly([[72, -23], [38, -50], [44, -14]], sail);
        c.beginPath(); c.moveTo(-58, -20); c.lineTo(-54, 6); c.quadraticCurveTo(-46, 20, -20, 20); c.lineTo(30, 20); c.quadraticCurveTo(48, 18, 58, -10); c.lineTo(38, -4); c.lineTo(-30, -4); c.lineTo(-34, -18); c.closePath();
        c.fillStyle = hull; c.fill(); K.line([[-56, -6], [-32, 1], [38, 1], [53, -4]], trim, 2.5);
        for (let i = 0; i < ports; i++) { c.fillStyle = lamps ? '#ffd27a' : '#120b06'; c.fillRect(-38 + i * 76 / ports, 6, 4.5, 4.5); }
      });
    };
    // Βάρκα με κωπηλάτες
    K.boat = (x, y, s, t, o = {}) => K.at(x, y, [s * (o.dir || 1), s], Math.sin(t * 2) * .04, () => {
      for (let i = 0; i < 4; i++) { const px = -21 + i * 13; K.dot(px, -13, 4, o.skin || '#d9a57a'); poly([[px - 5, 2], [px - 4, -9], [px + 4, -9], [px + 5, 2]], i % 2 ? '#8f2f2f' : '#e8dcc3'); poly([[px - 4.6, -14], [px, -20], [px + 4.6, -14]], '#a51f2d'); K.line([[px + 2, -3], [px - 9 + Math.sin(t * 4) * 7, 13]], '#6b4a2b', 1.8); }
      c.beginPath(); c.moveTo(-36, -3); c.quadraticCurveTo(-26, 12, 0, 12); c.quadraticCurveTo(28, 12, 40, -6); c.closePath(); c.fillStyle = o.col || '#24160c'; c.fill();
    });
    K.fire = (x, y, s, t, seed = 0) => {
      K.glow(x, y - 22 * s, 95 * s, '#ff6a1f', .5 + Math.sin(t * 13 + seed) * .06);
      [['#e2401b', 1], ['#ff8a1f', .72], ['#ffd34d', .45]].forEach(([col, k], j) => {
        for (let i = 0; i < 5; i++) {
          const fx = x + (i - 2) * 9 * s, f = .7 + .3 * Math.sin(t * (9 + i) + i * 2.1 + seed + j), h = (34 + (2 - Math.abs(i - 2)) * 13) * s * k * f, w = 9 * s * k + 1;
          c.beginPath(); c.moveTo(fx - w, y); c.quadraticCurveTo(fx - w, y - h * .5, fx + Math.sin(t * 7 + i + seed) * 5 * s, y - h); c.quadraticCurveTo(fx + w, y - h * .5, fx + w, y); c.closePath(); c.fillStyle = col; c.fill();
        }
      });
    };
    K.smoke = (x, y, t, o = {}) => {
      const { start = 0, end = 99, rate = 5, life = 3, rise = 45, drift = 12, size = 16, col = '#ddd6cc', a = .55, spread = 8 } = o;
      const n0 = Math.max(0, Math.ceil((t - start - life) * rate)), n1 = Math.floor((Math.min(t, end) - start) * rate);
      for (let i = n0; i <= n1; i++) {
        const age = t - start - i / rate, k = age / life; if (k < 0 || k > 1) continue;
        K.alpha(a * Math.min(1, k * 6) * (1 - k), () => K.dot(x + (rnd(i) - .5) * spread * 2 + drift * age, y - rise * age * (1 - k * .3), size * (.35 + k), col));
      }
    };
    K.flash = (x, y, r, a) => { if (a > 0) { K.glow(x, y, r, '#ffc65c', a); K.alpha(a, () => K.dot(x, y, r * .2, '#fff6d8')); } };
    // Αγωνιστής του 1821 με φουστανέλα
    K.fighter = (x, y, s, o = {}) => K.at(x, y, [s * (o.dir || 1), s], o.lean || 0, () => {
      const st = Math.sin((o.walk || 0) * TAU) * 5, up = o.up || 0;
      K.line([[-3, -12], [-4 - st, 0]], '#efe5d0', 4); K.line([[3, -12], [4 + st, 0]], '#efe5d0', 4);
      K.line([[-4 - st, 0], [-1 - st, 0]], '#a51f2d', 3.5); K.line([[4 + st, 0], [8 + st, 0]], '#a51f2d', 3.5);
      poly([[-6, -25], [6, -25], [12, -9], [-12, -9]], '#f7f1e3'); K.line([[-2, -23], [-5, -10]], '#d8cdb5', 1); K.line([[2, -23], [5, -10]], '#d8cdb5', 1);
      poly([[-6, -39], [6, -39], [7, -24], [-7, -24]], o.vest || '#7d1f2c'); K.line([[-6, -25], [6, -25]], '#d9a441', 3);
      K.dot(0, -44, 5.2, '#d3a077'); poly([[-6, -46], [-5, -52], [5, -52], [6, -46]], '#a51f2d'); K.line([[-5, -44], [-7, -37]], '#2a1a12', 3); K.line([[1, -42], [6, -42]], '#2a1a12', 1.8);
      if (o.scope) { K.line([[4, -36], [13, -43]], '#efe5d0', 4); K.line([[6, -45], [24, -48]], '#d9a441', 3); }
      else if (o.gun !== 0) { K.line([[4, -36], [12, -34 - up * 5]], '#efe5d0', 4); K.line([[-4, -29], [28, -37 - up * 8]], '#4a2e18', 2.6); }
    });
    // Πεζός σε φάλαγγα, απλή σιλουέτα
    K.soldier = (x, y, s, walk, col = '#30384f', hat = '#8b2230') => K.at(x, y, s, 0, () => {
      const st = Math.sin(walk * TAU) * 4; K.line([[-2, -10], [-3 - st, 0]], col, 3.5); K.line([[2, -10], [3 + st, 0]], col, 3.5);
      poly([[-5, -26], [5, -26], [6, -9], [-6, -9]], col); K.dot(0, -30, 4, '#c99870'); poly([[-4.5, -32], [-3.5, -39], [3.5, -39], [4.5, -32]], hat); K.line([[5, -10], [8, -38]], '#1b1410', 1.6);
    });
    K.text = (s, x, y, o = {}) => {
      const { size = 30, col = '#fff', a = 1, bg, align = 'center', font = 'Poster' } = o;
      K.alpha(a, () => {
        c.font = `900 ${size}px ${font}, "Arial Narrow", sans-serif`; c.textAlign = align; c.textBaseline = 'middle';
        if (bg) { const w = c.measureText(s).width + size * .7, h = size * 1.25, x0 = align === 'left' ? x - size * .35 : align === 'right' ? x - w + size * .35 : x - w / 2; c.fillStyle = bg; c.beginPath(); c.roundRect ? c.roundRect(x0, y - h / 2, w, h, size * .25) : c.rect(x0, y - h / 2, w, h); c.fill(); }
        c.fillStyle = col; c.fillText(s, x, y + size * .04);
      });
    };
    return K;
  }

  // Παίκτης: επιστρέφει { play, pause, seek, stop }
  IL.player = function (box, sc, opt = {}) {
    const { esc } = IL, ic = opt.ic;
    box.innerHTML = `<canvas aria-hidden="true"></canvas>
      <button class="tap" aria-label="Παύση ή συνέχεια"></button>
      <div class="rt"><p class="tag">Κινούμενη ιστορία · σκίτσο</p><h2>${esc(sc.title)}</h2></div>
      <div class="rc"><p class="say" aria-live="off"></p><i class="rp"><b></b></i></div>
      <p class="vh">${sc.beats.map(b => esc(b[1])).join(' ')}</p>`;
    const cv = box.querySelector('canvas'), c = cv.getContext('2d'), K = kit(c), say = box.querySelector('.say'), bar = box.querySelector('.rp b');
    let t = 0, on = false, raf = 0, last = 0, beat = -1, cw = 0, chh = 0;
    const size = () => { const r = box.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cw = r.width; chh = r.height; cv.width = Math.round(cw * d); cv.height = Math.round(chh * d); draw(); };
    const draw = () => {
      if (!cw) return;
      const k = Math.max(cw / W, chh / H), d = cv.width / cw;
      c.setTransform(d * k, 0, 0, d * k, d * (cw - W * k) / 2, d * (chh - H * k) * .65);
      c.save(); sc.draw(K, t); c.restore();
      bar.style.transform = `scaleX(${t / sc.dur})`;
      let b = 0; while (b + 1 < sc.beats.length && t >= sc.beats[b + 1][0]) b++;
      if (b !== beat) { beat = b; say.textContent = sc.beats[b][1]; say.classList.remove('in'); void say.offsetWidth; say.classList.add('in'); }
    };
    const step = now => {
      if (!on) return;
      t = Math.min(sc.dur, t + Math.min(.1, (now - last) / 1000)); last = now; draw();
      if (t >= sc.dur) { pause(); box.classList.add('fin'); opt.end?.(); return; }
      raf = requestAnimationFrame(step);
    };
    const play = () => { if (on) return; if (t >= sc.dur) t = 0; on = true; box.classList.add('on'); box.classList.remove('fin'); last = performance.now(); raf = requestAnimationFrame(step); };
    const pause = () => { on = false; cancelAnimationFrame(raf); box.classList.remove('on'); };
    const seek = x => { t = clamp(x, 0, sc.dur); draw(); };
    box.querySelector('.tap').innerHTML = `<span>${ic('play')}</span>`;
    box.querySelector('.tap').onclick = () => on ? pause() : play();
    document.fonts?.load?.('900 30px Poster', 'ΑΩ').then(draw, () => {});
    size();
    return { play, pause, seek, size, get t() { return t; } };
  };
}
