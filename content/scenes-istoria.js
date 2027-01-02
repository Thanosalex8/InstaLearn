/* Κινούμενες ιστορίες για την Ιστορία ΣΤ’. Δείχνουν την ιδέα του γεγονότος, όχι ακριβή αναπαράσταση.
   Χώρος σχεδίασης 400×640. Κάτω από το 470 περίπου είναι το κείμενο. */

/* 1. Ο Κολόμβος: υδρόγειος χωρίς Αμερική, ταξίδι, «Γη!», η Αμερική εμφανίζεται */
IL.scene('st-istoria-neo', 1, {
  title: 'Το μεγάλο λάθος του Κολόμβου', dur: 27,
  beats: [[0, 'Αύγουστος 1492. Τρία καράβια φεύγουν από την Ισπανία.'], [5, 'Ο Κολόμβος έχει ένα σχέδιο: αφού η Γη είναι στρογγυλή, αν πάει δυτικά θα φτάσει στην Ασία.'], [11, 'Μετά τα Κανάρια Νησιά, για πάνω από έναν μήνα βλέπουν μόνο νερό.'], [17, '12 Οκτωβρίου. Μια φωνή από το κατάρτι: «Γη!»'], [21.5, 'Δεν είναι η Ασία. Στη μέση υπήρχε μια ολόκληρη ήπειρος που οι Ευρωπαίοι δεν ήξεραν.']],
  draw(K, t) {
    const { seg, lin, mix } = K;
    const globe = (cx, cy, r, lon0, usa) => {
      const c = K.c, L = Math.PI / 180, b0 = 22 * L;
      K.glow(cx, cy, r * 1.7, '#3d7cff', .5); K.dot(cx, cy, r, '#1457d9');
      c.save(); c.beginPath(); c.arc(cx, cy, r, 0, K.TAU); c.clip();
      const pt = (lon, lat) => { const l = (lon - lon0) * L, p = lat * L, z = Math.sin(b0) * Math.sin(p) + Math.cos(b0) * Math.cos(p) * Math.cos(l); let x = Math.cos(p) * Math.sin(l), y = Math.cos(b0) * Math.sin(p) - Math.sin(b0) * Math.cos(p) * Math.cos(l); if (z < 0) { const m = Math.hypot(x, y) || 1; x /= m; y /= m; } return [cx + x * r, cy - y * r, z]; };
      for (const g of IL.land.wo) {
        let sum = 0, any = false; for (let i = 0; i < g.length; i += 2) sum += g[i]; const west = sum / (g.length / 2) < -30;
        const p = []; for (let i = 0; i < g.length; i += 2) { const q = pt(g[i], g[i + 1]); any ||= q[2] > 0; p.push(q); }
        if (any && (!west || usa > 0)) K.alpha(west ? usa : 1, () => K.poly(p, west ? '#f7b32b' : '#f3e6cc'));
      }
      c.restore(); return pt;
    };
    if (t < 5 || (t >= 11 && t < 21.5)) {
      const v = t < 5 ? t : t - 11 + 20, day = t < 5 ? 1 : t < 17 ? .5 + .5 * Math.cos((t - 11) * 2.1) : seg(t, 16.6, 18);
      K.sky('#0a1238', '#1c2f6b', '#35528f'); K.stars(1 - day);
      K.alpha(day, () => K.sky('#5fb4e8', '#a9dcf0', '#ffe9bd'));
      K.dot(90, mix(470, 150, day), 26, day > .4 ? '#fff3c4' : '#ffb35c');
      for (let i = 0; i < 4; i++) K.alpha(.35 + day * .5, () => K.cloud(((i * 170 + v * 9) % 640) - 100, 120 + i * 34, .8 + i * .1, '#fff'));
      if (t < 5) K.at(-lin(t, 0, 5) * 150, 0, 1, 0, () => { K.ridge(385, 60, 2, '#8d7a4c', 900); });
      if (t >= 17) { const k = seg(t, 17, 20.5); K.at(mix(330, 0, k), 0, 1, 0, () => { K.c.beginPath(); K.c.ellipse(330, 372, 130, 26, 0, 0, K.TAU); K.c.fillStyle = '#e9cf8e'; K.c.fill(); K.c.beginPath(); K.c.ellipse(345, 356, 100, 24, 0, 0, K.TAU); K.c.fillStyle = '#3f8f4f'; K.c.fill();
        [[270, 1], [310, 1.25], [352, .95]].forEach(([x, s], i) => K.at(x, 352, s, Math.sin(t + i) * .03, () => { K.line([[0, 0], [5, -34], [3, -62]], '#7a5530', 5); for (let j = 0; j < 6; j++) { const a = -2.9 + j * .54; K.c.beginPath(); K.c.moveTo(3, -62); K.c.quadraticCurveTo(3 + Math.cos(a) * 20, -62 + Math.sin(a) * 26 - 6, 3 + Math.cos(a) * 34, -56 + Math.sin(a) * 14 + 8); K.c.lineWidth = 5; K.c.strokeStyle = j % 2 ? '#2f7a40' : '#3f9a52'; K.c.stroke(); } })); });
        for (let i = 0; i < 4; i++) { const x = 300 - (t - 17) * 26 + i * 24, y = 215 + i * 9 + Math.sin(t * 2 + i) * 5, f = Math.sin(t * 9 + i) * 5; K.line([[x - 8, y - f], [x, y], [x + 8, y - f]], '#fff', 2.4); } }
      const drift = t < 5 ? mix(-60, 30, lin(t, 0, 5)) : t >= 17 ? -mix(0, 55, seg(t, 17, 20.5)) : Math.sin(t * .6) * 6;
      K.sea(372, day > .5 ? '#2d7fb0' : '#16305f', v, 4, 120, 1);
      K.ship(300 + drift * .8, 372 + Math.sin(v * 1.4) * 3, .62, { roll: Math.sin(v * 1.2) * .03, sail: '#fff7e4', cross: '#c2263f', masts: 2 });
      K.ship(75 + drift * .7, 384 + Math.sin(v * 1.3 + 2) * 3, .7, { roll: Math.sin(v * 1.2 + 1) * .03, sail: '#fff7e4', cross: '#c2263f', masts: 2 });
      K.sea(394, day > .5 ? '#1f6596' : '#102550', v, 5, 100, 1.2);
      K.ship(185 + drift, 412 + Math.sin(v * 1.2 + 1) * 4, 1.25, { roll: Math.sin(v * 1.1) * .035, sail: '#fff7e4', cross: '#c2263f' });
      K.sea(428, day > .5 ? '#154f7c' : '#0b1b3e', v, 7, 130, 1.5);
      if (t >= 17) K.text('ΓΗ!', 200, 170, { size: 70 * mix(.5, 1, seg(t, 17.2, 17.6)), a: seg(t, 17.2, 17.5) * (1 - seg(t, 20, 20.8)) });
      if (t < 5) K.text('ΔΥΣΗ', 330, 180, { size: 26, a: seg(t, 1.5, 2.3), bg: '#0008' });
    } else {
      const end = t >= 21.5, u = end ? t - 21.5 : t - 5, usa = end ? seg(u, .8, 2.2) : 0;
      K.sky('#050818', '#0b1433', '#14225a'); K.stars(1, 480);
      const lon0 = end ? mix(-45, -62, seg(u, 0, 4)) : mix(-10, -45, seg(u, .3, 2.5)), pt = globe(200, 285, 148, lon0, usa), a = pt(-6.9, 37.2), z = pt(-74.5, 24);
      const n = 30, k = end ? 1 : seg(u, 2, 5.2), path = []; for (let i = 0; i <= n * k; i++) { const f = i / n; path.push(pt(mix(-6.9, -74.5, f), mix(37.2, 24, f) - Math.sin(f * Math.PI) * 3)); }
      if (path.length > 1) K.line(path, '#fff', 3, [7, 7]);
      K.dot(a[0], a[1], 6, '#c2263f'); K.text('ΙΣΠΑΝΙΑ', Math.min(330, a[0] + 6), a[1] - 22, { size: 22, bg: '#0009' });
      if (!end) { const q = path[path.length - 1] || a; if (k > 0) K.ship(q[0], q[1] - 8, .32, { dir: -1, masts: 2, cross: '#c2263f' }); K.text('ΑΣΙΑ;', 108, 300, { size: 46, a: seg(u, 3.6, 4.6) }); }
      else { K.dot(z[0], z[1], 6 + Math.sin(t * 5), '#c2263f'); K.text('ΑΜΕΡΙΚΗ', 128, 196, { size: 40, col: '#2e1d06', bg: '#ffd27a', a: seg(u, 1.8, 2.6) }); }
    }
  }
});

/* 10. Η Φιλική Εταιρεία: ένα μυστικό απλώνεται στον χάρτη */
IL.scene('st-istoria-neo', 10, {
  title: 'Ένα μυστικό ταξιδεύει', dur: 27,
  beats: [[0, 'Οδησσός, 1814. Τρεις Έλληνες κλείνουν την πόρτα και δίνουν έναν όρκο.'], [5.5, 'Γράφουν με αριθμούς αντί για γράμματα. Όποιος δεν έχει το κλειδί, δεν βγάζει νόημα.'], [11, 'Ένας το λέει σε έναν. Εκείνος σε άλλον. Από λιμάνι σε λιμάνι, από χωριό σε χωριό.'], [17, '1818. Η έδρα πάει στην Κωνσταντινούπολη, μέσα στην πόλη του σουλτάνου!'], [21.5, 'Το 1820 βρίσκουν αρχηγό, τον Αλέξανδρο Υψηλάντη. Έναν χρόνο μετά, το μυστικό γίνεται επανάσταση.']],
  draw(K, t) {
    const { seg, lin, mix } = K, c = K.c;
    if (t < 5.5) {
      K.sky('#0a0f24', '#15203f', '#1d2b52'); K.stars(.8, 200);
      K.poly([[-300, 90], [700, 90], [700, 900], [-300, 900]], '#2b1c14');
      for (let i = 0; i < 9; i++) K.line([[-100 + i * 75, 90], [-100 + i * 75, 640]], '#24170f', 3);
      c.fillStyle = '#0d1734'; c.fillRect(135, 118, 130, 105); K.dot(232, 146, 10, '#f4ecd0'); K.at(200, 218, .34, 0, () => K.ship(0, 0, 1, { hull: '#050914', sail: '#1c2a55', trim: '#050914', flag: '' })); K.line([[200, 118], [200, 223]], '#5a3a22', 5); K.line([[135, 170], [265, 170]], '#5a3a22', 5); c.strokeStyle = '#5a3a22'; c.lineWidth = 9; c.strokeRect(135, 118, 130, 105);
      const fl = .85 + Math.sin(t * 11) * .05 + Math.sin(t * 17) * .04; K.glow(200, 330, 250, '#ff9a3d', .55 * fl);
      const man = (x, coat, hair, f, hat) => K.at(x, 400, [f, 1], 0, () => { K.poly([[-42, 60], [-36, -26], [-14, -40], [14, -40], [36, -26], [42, 60]], coat); K.poly([[-9, -40], [9, -40], [4, -12], [-4, -12]], '#f3ead6'); K.dot(0, -62, 21, '#d9a77c'); c.beginPath(); c.arc(0, -67, 22, Math.PI * .95, K.TAU * 1.02); c.fillStyle = hair; c.fill(); K.line([[8, -60], [11, -60]], '#2a1a12', 3); K.line([[4, -50], [14, -50]], hair, 4); if (hat) K.poly([[-20, -78], [-16, -104], [16, -104], [20, -78], [30, -76], [-30, -76]], '#15131a'); const u = seg(t, 2.4, 3.3); K.line([[26, -14], [mix(44, 50, u), mix(20, -16, u)]], coat, 13); K.dot(mix(48, 58, u), mix(26, -22, u), 8, '#d9a77c'); });
      man(78, '#22355f', '#3a2415', 1, 1); man(322, '#5a2230', '#1d1410', -1); K.at(200, 384, .94, 0, () => { K.at(-200, -400, 1, 0, () => man(200, '#2f4a3a', '#6b4a2b', 1)); });
      K.poly([[-300, 428], [700, 428], [700, 900], [-300, 900]], '#5a3a22'); K.poly([[-300, 428], [700, 428], [700, 440], [-300, 440]], '#75502f');
      c.fillStyle = '#f0e6cf'; c.fillRect(192, 392, 16, 38); K.fire(200, 393, .24, t); K.glow(200, 385, 90, '#ffd27a', .5 * fl);
      K.poly([[120, 446], [176, 440], [186, 462], [128, 470]], '#efe2c2');
    } else if (t < 11) {
      const u = t - 5.5; K.sky('#3b2616', '#4a301b', '#2e1c10'); K.glow(330, 90, 300, '#ff9a3d', .35);
      K.at(200, 285, mix(.94, 1.02, lin(u, 0, 5.5)), -.035, () => {
        K.poly([[-150, -170], [150, -170], [150, 175], [-150, 175]], '#0004'); K.poly([[-155, -178], [145, -178], [145, 167], [-155, 167]], '#efe2c2');
        const rows = ['7 14 3  22 9 5', '18 2  11 6 27 4', '9 31 8  14 5 12', '20 3 7  16 1 25'], plain = ['ΑΓΑΠΗΤΕ ΦΙΛΕ', 'ΤΑ ΠΛΟΙΑ ΕΙΝΑΙ', 'ΕΤΟΙΜΑ. ΚΑΝΕΙΣ', 'ΝΑ ΜΗΝ ΤΟ ΜΑΘΕΙ'];
        rows.forEach((r, i) => { const k = seg(u, 2.6 + i * .45, 3.1 + i * .45), n = Math.floor(lin(u, .1 + i * .35, .9 + i * .35) * r.length); K.text(r.slice(0, n), -128, -118 + i * 62, { size: 38, col: '#3a2415', align: 'left', a: 1 - k }); K.text(plain[i], -128, -118 + i * 62, { size: 38, col: '#a51f2d', align: 'left', a: k }); });
        K.dot(104, 128, 24, '#a51f2d'); K.dot(104, 128, 17, '#c2384a'); K.text('Φ', 104, 128, { size: 26, col: '#ffe1d8' });
      });
    } else {
      const Z = seg(t, 21.5, 24), k0 = 31, X = l => 200 + (l - 25.4) * .74 * k0, Y = b => 285 - (b - 41.8) * k0;
      K.sky('#071f5c', '#0c2c7c', '#071f5c');
      this.p ||= (() => { const p = new Path2D(); for (const r of IL.land.eu) { for (let i = 0; i < r.length; i += 2) p[i ? 'lineTo' : 'moveTo'](X(r[i]), Y(r[i + 1])); p.closePath(); } return p; })();
      c.fillStyle = '#5d93f5'; c.fill(this.p); K.alpha(Z * .5, () => { c.fillStyle = '#c2263f'; c.save(); c.beginPath(); c.arc(X(22.4), Y(37.8), Z * 95, 0, K.TAU); c.clip(); c.fill(this.p); c.restore(); });
      const C = { od: [30.73, 46.48], ia: [27.6, 47.16], bu: [26.1, 44.43], co: [28.97, 41.01], sm: [27.14, 38.42], th: [22.94, 40.64], hy: [23.47, 37.33], pa: [21.73, 38.25], ma: [22.4, 36.75], za: [20.9, 37.79], ps: [25.57, 38.55] };
      const E = [['od', 'ia', 11.3], ['od', 'co', 11.8], ['ia', 'bu', 12.6], ['co', 'sm', 13.3], ['bu', 'th', 13.8], ['co', 'ps', 14.2], ['sm', 'hy', 14.7], ['hy', 'ma', 15.4], ['th', 'pa', 15.2], ['pa', 'za', 16], ['ps', 'hy', 15.8]], at = { od: 10 };
      E.forEach(([a, b, s]) => {
        at[b] = Math.min(at[b] ?? 99, s + .8); const p = [X(C[a][0]), Y(C[a][1])], q = [X(C[b][0]), Y(C[b][1])], m = [(p[0] + q[0]) / 2 + (q[1] - p[1]) * .16, (p[1] + q[1]) / 2 - (q[0] - p[0]) * .16], k = lin(t, s, s + .8), pts = [];
        for (let i = 0; i <= 20 * k; i++) { const f = i / 20; pts.push([(1 - f) ** 2 * p[0] + 2 * f * (1 - f) * m[0] + f * f * q[0], (1 - f) ** 2 * p[1] + 2 * f * (1 - f) * m[1] + f * f * q[1]]); }
        if (k > 0 && pts.length > 1) K.line(pts, '#ffd27a', 2.4, [2, 6]); if (k > 0 && k < 1) K.dot(...pts[pts.length - 1], 4.5, '#fff');
      });
      for (const n in C) { const k = seg(t, at[n], at[n] + .4); if (!k) continue; const x = X(C[n][0]), y = Y(C[n][1]); K.glow(x, y, 26, '#ffd27a', .6 * k); K.dot(x, y, 6 * k + Math.sin(t * 4 + x) * .6, Z > .5 && C[n][1] < 39.5 ? '#c2263f' : '#ffd27a'); K.dot(x, y, 2.4 * k, '#fff'); if (Z > 0 && C[n][1] < 39 && n !== 'sm' && n !== 'ps') K.fire(x, y + 3, .26 * Z, t, x); }
      K.text('ΟΔΗΣΣΟΣ', X(30.73) - 4, Y(46.48) - 22, { size: 24, bg: '#0009' });
      const h = seg(t, 17, 17.6) * (1 - seg(t, 22, 22.6)); if (h) { const x = X(28.97), y = Y(41.01), r = 14 + (t * 16 % 22); K.alpha(h * (1 - (r - 14) / 22), () => { c.beginPath(); c.arc(x, y, r, 0, K.TAU); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke(); }); K.text('ΚΩΝΣΤΑΝΤΙΝΟΥΠΟΛΗ', x - 6, y - 28, { size: 25, a: h, bg: '#c2263f' }); }
      if (Z) K.text('1821', 118, 190, { size: 96, a: Z });
    }
  }
});

/* 14. Κανάρης: το πυρπολικό στη νύχτα */
IL.scene('st-istoria-neo', 14, {
  title: 'Η νύχτα του Κανάρη', dur: 28,
  beats: [[0, 'Χίος, Ιούνιος του 1822. Νύχτα. Στη ναυαρχίδα του Καρά Αλή έχουν γιορτή.'], [5.5, 'Από το σκοτάδι πλησιάζει ένα μικρό καράβι γεμάτο εύφλεκτα υλικά. Αρχηγός ο Κωνσταντίνος Κανάρης.'], [12, 'Το κολλούν πάνω στη ναυαρχίδα, ανάβουν το φιτίλι και πηδούν στη βάρκα.'], [17.5, 'Η φωτιά ανεβαίνει στα πανιά. Κανείς δεν μπορεί πια να τη σταματήσει.'], [23, 'Μια χούφτα ναύτες νίκησαν τη ναυαρχίδα ενός ολόκληρου στόλου.']],
  draw(K, t) {
    const { seg, lin, mix } = K, f = seg(t, 15, 21), z = mix(1, 1.06, seg(t, 0, 28));
    K.at(200, 330, z, 0, () => K.at(-200, -330, 1, 0, () => {
      K.sky('#050a1f', '#0d1a40', '#1f3168'); K.stars(1 - f * .6, 300);
      K.alpha(f, () => K.sky('#1a0a14', '#5c1c1a', '#c2551f'));
      K.glow(70, 120, 90, '#cfd9ff', .5 * (1 - f * .7)); K.dot(70, 120, 20, '#f2efdc'); K.dot(78, 114, 17, f > .5 ? '#3a1318' : '#0a1433');
      K.ridge(362, 75, 4, f > .5 ? '#2b1019' : '#0a1330', 40);
      K.sea(360, f > .5 ? '#5b2420' : '#122450', t, 2, 90, .7);
      K.alpha((1 - f) * .5, () => { for (let i = 0; i < 9; i++) K.line([[58 + K.rnd(i) * 26 + Math.sin(t + i) * 4, 372 + i * 9], [80 + K.rnd(i) * 26 + Math.sin(t + i) * 4, 372 + i * 9]], '#e9ecff', 1.6); });
      // ναυαρχίδα
      const bx = 262, by = 386 + Math.sin(t) * 2;
      K.ship(bx, by, 1.95, { hull: '#1a0f12', trim: '#d9a441', sail: f > .35 ? '#7a3a1c' : '#a89c86', furl: .72, flag: '#c2263f', dir: -1, ports: 9, lamps: 1, roll: Math.sin(t * .8) * .01 });
      if (t < 16) for (let i = 0; i < 13; i++) { const x = 172 + i * 15, y = 300 - Math.sin(i / 12 * Math.PI * 3) ** 2 * -14 - 50; K.glow(x, y, 15, ['#ffd27a', '#ff8a5c', '#a9ffcf'][i % 3], .8 * (1 - seg(t, 14, 16)) * (.75 + .25 * Math.sin(t * 3 + i))); K.dot(x, y, 2.8, ['#ffd27a', '#ff9a6c', '#b9ffd8'][i % 3]); }
      // φωτιά στη ναυαρχίδα
      if (f > 0) { K.smoke(bx, 240, t, { start: 16, rate: 7, life: 4.5, rise: 48, drift: -10, size: 26, col: '#2a1418', a: .6, spread: 55 });
        [[-88, 372, 16], [-60, 352, 16.8], [-20, 356, 17.4], [18, 350, 18.2], [60, 352, 19], [-66, 262, 18], [0, 232, 18.8], [66, 258, 19.8], [-66, 310, 17.6], [0, 296, 18.3], [66, 306, 19.3]].forEach(([dx, y, s], i) => { const k = seg(t, s, s + 1.4); if (k) K.fire(bx + dx, y, (.8 + K.rnd(i + 5) * .75) * k, t, i * 3); });
        K.glow(bx, 300, 330, '#ff6a1f', f * .5);
        for (let i = 0; i < 34; i++) { const p = (t * .32 + K.rnd(i)) % 1; K.alpha(f * (1 - p), () => K.dot(bx + (K.rnd(i + 40) - .5) * 200 + Math.sin(t * 2 + i) * 9, 370 - p * 330, 1.7, '#ffd27a')); } }
      K.sea(402, f > .5 ? '#451a1c' : '#0d1b40', t, 4, 110, 1);
      // πυρπολικό
      const k = seg(t, 5, 12.4), x = mix(-90, 122, k), y = 412 + Math.sin(t * 1.5) * 3, burn = seg(t, 15, 16.2);
      K.ship(x, y, .86, { hull: '#0f0a0c', trim: '#4a3020', sail: burn > .5 ? '#6b2f14' : '#3a4468', flag: '', masts: 2, roll: Math.sin(t * 1.3) * .03 });
      if (t > 13.4 && t < 15.6) { const q = lin(t, 13.4, 15.4); K.glow(mix(70, 112, q), 402, 22, '#ffd34d', 1); K.dot(mix(70, 112, q), 402, 2.6, '#fff'); }
      if (burn) { [-26, 0, 26].forEach((d, i) => K.fire(x + d, 405, .8 * burn, t, i)); [-14, 18].forEach((d, i) => K.fire(x + d, 360, .7 * seg(t, 16, 17.2), t, i + 5)); }
      K.sea(424, f > .5 ? '#33141a' : '#091533', t, 5, 130, 1.3);
      // βάρκα
      if (t > 13) { const q = seg(t, 13, 14), g = seg(t, 14.6, 27); K.alpha(q, () => K.boat(mix(66, -8, g) + (t > 23 ? seg(t, 23, 26) * 70 : 0), mix(430, 452, g), mix(.75, 1.25, g), t, { dir: 1, col: '#0c0709' })); }
      K.sea(462, f > .5 ? '#240d14' : '#060f26', t, 6, 150, 1.5);
    }));
  }
});

/* 15. Δερβενάκια: η παγίδα στο στενό */
IL.scene('st-istoria-neo', 15, {
  title: 'Η παγίδα στα Δερβενάκια', dur: 28,
  beats: [[0, 'Καλοκαίρι 1822. Ο Δράμαλης φτάνει στο Άργος. Βρίσκει καμένα σιτάρια και άδεια πηγάδια.'], [6.5, 'Ο Κολοκοτρώνης σκέφτεται: χωρίς φαγητό θα γυρίσουν πίσω. Από πού; Από το στενό.'], [12, '26 Ιουλίου. Ο στρατός μπαίνει στα Δερβενάκια. Ψηλά, κανείς δεν μιλά.'], [17.5, 'Τώρα! Οι Έλληνες πετάγονται και από τις δύο πλαγιές.'], [23, 'Στο στενό οι πολλοί δεν χωρούν να πολεμήσουν. Οι λίγοι νικούν και η Επανάσταση σώζεται.']],
  draw(K, t) {
    const { seg, lin, mix } = K, c = K.c;
    if (t < 6.5) {
      K.sky('#f0a955', '#f7cf86', '#fbe6b4'); K.dot(300, 130, 34, '#fff3cf'); K.glow(300, 130, 150, '#ffd27a', .4);
      K.ridge(330, 90, 3, '#b98a52', 0); K.ridge(360, 50, 6, '#9a6c3b', 120);
      K.poly([[-300, 352], [700, 352], [700, 900], [-300, 900]], '#4a3322');
      for (let r = 0; r < 7; r++) for (let i = 0; i < 26; i++) { const y = 366 + r * r * 4.2, x = -40 + i * 19 + (r % 2) * 9; K.line([[x, y], [x + K.rnd(i + r * 30) * 6 - 3, y - 5 - r * 1.8]], '#1f140d', 1.6 + r * .2); }
      [[60, 1], [180, 3], [330, 2]].forEach(([x, s]) => { K.smoke(x, 372, t + 6, { rate: 2.2, life: 5, rise: 34, drift: 12, size: 15, col: '#5b4a40', a: .45 }); K.fire(x, 376, .26, t, s); });
      const w = t * 1.1; for (let i = 0; i < 9; i++) K.soldier(-150 + i * 27 + t * 34, 398 + (i % 2) * 5 + Math.abs(Math.sin(w * K.TAU + i)) * -2, 1, w + i * .37);
      K.at(300, 438, 1.25, 0, () => { K.poly([[-26, 0], [-22, -26], [22, -26], [26, 0]], '#8b7a66'); K.line([[-22, -26], [22, -26]], '#b5a38d', 5); K.line([[-20, -26], [-20, -62], [20, -62], [20, -26]], '#4a2e18', 4); K.line([[0, -62], [0, -40 + Math.sin(t * 2) * 3]], '#c9b592', 1.6); K.poly([[-7, -40 + Math.sin(t * 2) * 3], [7, -40 + Math.sin(t * 2) * 3], [5, -28 + Math.sin(t * 2) * 3], [-5, -28 + Math.sin(t * 2) * 3]], '#6b4a2b'); });
      K.text('ΑΔΕΙΟ', 300, 352, { size: 24, a: seg(t, 3, 3.6), bg: '#0009' });
    } else if (t < 12) {
      const u = t - 6.5; K.sky('#2b4f86', '#7fa9c9', '#f3d9a4'); K.cloud(90 + u * 6, 130, 1, '#fff9'); K.cloud(300 + u * 4, 180, .8, '#fff7');
      K.ridge(360, 130, 5, '#7d94a5', 60); K.ridge(390, 90, 2, '#5d7466', 0);
      K.poly([[-300, 520], [20, 470], [110, 412], [235, 400], [330, 440], [420, 520], [420, 900], [-300, 900]], '#3b3a2a');
      const arm = '#c9a26a'; K.at(168, 402, 2.7, 0, () => { K.fighter(0, 0, 1, { scope: 1, vest: '#a51f2d', gun: 0 }); K.poly([[-6.5, -47], [-6, -54], [0, -57], [6.5, -53], [7, -47]], '#d9a441'); K.line([[-7, -55], [0, -61], [8, -56]], '#a51f2d', 3.4); });
      const o = seg(u, 1.2, 1.9); K.alpha(o, () => { c.beginPath(); c.arc(302, 235, 74, 0, K.TAU); c.fillStyle = '#fff'; c.fill(); [[238, 283, 9], [228, 300, 5]].forEach(q => K.dot(...q, '#fff')); c.save(); c.beginPath(); c.arc(302, 235, 69, 0, K.TAU); c.clip(); K.sky('#cfe2ea', '#f3e6cc', '#e4c894'); K.poly([[220, 320], [220, 190], [262, 205], [296, 320]], '#6b5a3a'); K.poly([[384, 320], [384, 180], [342, 205], [308, 320]], '#57492f'); K.poly([[292, 320], [299, 240], [305, 240], [314, 320]], '#d9bb84'); const a = seg(u, 2.6, 4.4); K.line([[303, 306], [303, mix(300, 248, a)]], '#c2263f', 5); if (a > .1) { const y = mix(300, 248, a); K.poly([[293, y + 3], [313, y + 3], [303, y - 11]], '#c2263f'); } c.restore(); });
    } else {
      const u = t - 12, atk = t >= 17.5, back = seg(t, 19, 27);
      K.sky('#e88f4a', '#f5bd74', '#fbe0aa'); K.ridge(255, 70, 8, '#d99a63', 0); K.ridge(275, 50, 3, '#c07f4d', 200);
      K.poly([[110, 285], [290, 285], [700, 900], [-300, 900]], '#d2a566');
      K.poly([[186, 285], [204, 285], [215, 330], [178, 392], [246, 470], [150, 640], [20, 640], [170, 470], [130, 392], [180, 330]], '#ebc98c');
      // φάλαγγα στον δρόμο
      const P = [[195, 285], [198, 330], [154, 392], [208, 470], [85, 640], [20, 740]], road = f => { const q = K.clamp(f, 0, .9999) * (P.length - 1), i = Math.floor(q), a = P[i], b = P[i + 1], k = q - i, s = k * k * (3 - 2 * k); return [mix(a[0], b[0], s), mix(a[1], b[1], k)]; };
      const adv = Math.min(.95, .2 + u * .12), list = [];
      for (let i = 0; i < 34; i++) { const g = 1 - adv + i * .024 + back * (.25 + .5 * K.rnd(i)); if (g < .04 || g > 1.02) continue; const [x, y] = road(g); list.push([x + (i % 3 - 1) * 13 * (y / 520) + Math.sin(i * 9) * 4, y, y / 400 * .82, i]); }
      list.sort((a, b) => a[1] - b[1]).forEach(([x, y, s, i]) => K.soldier(x, y, s, t * (atk ? 2 : 1.1) + i * .4));
      // πλαγιές
      const L = [[-300, 150], [-20, 150], [62, 205], [112, 285], [104, 350], [58, 430], [-10, 560], [-300, 900]], R = [[700, 130], [420, 140], [335, 200], [288, 285], [300, 350], [352, 440], [430, 560], [700, 900]];
      K.poly(L, '#6e5231'); K.poly([[-300, 210], [-20, 225], [45, 280], [70, 350], [30, 430], [-60, 560], [-300, 900]], '#573f24');
      K.poly(R, '#64492b'); K.poly([[700, 190], [425, 215], [350, 280], [335, 350], [385, 440], [470, 560], [700, 900]], '#4d371f');
      const spots = [[22, 226, 1], [66, 262, 1], [20, 312, 1], [74, 336, 1], [30, 388, 1], [370, 222, -1], [326, 258, -1], [376, 306, -1], [326, 340, -1], [380, 398, -1]];
      spots.forEach(([x, y, d], i) => { const up = seg(t, 17.5 + K.rnd(i) * .7, 18.2 + K.rnd(i) * .7), peek = seg(t, 13.5 + i * .25, 14.2 + i * .25) * .32, h = Math.max(peek, up), s = .8 + y / 900;
        c.save(); c.beginPath(); c.rect(x - 60, y - 90, 120, 92); c.clip(); K.fighter(x, y + 44 * s * (1 - h), s, { dir: d, up: up, vest: ['#7d1f2c', '#1f3f7d', '#2f5a3a'][i % 3] }); c.restore();
        K.at(x, y, s, 0, () => { K.poly([[-24, 8], [-17, -7], [-3, -12], [12, -8], [24, 8]], '#8a6b45'); K.poly([[-24, 8], [-17, -7], [-9, -1], [-6, 8]], '#a1805a'); });
        if (atk) for (let j = 0; j < 7; j++) { const s0 = 18.3 + j * 1.25 + K.rnd(i * 7 + j) * 1.1, a = t - s0; if (a > 0 && a < 1.6) { if (a < .12) K.flash(x + d * 30 * s, y - 40 * s, 26, 1); K.smoke(x + d * 32 * s, y - 40 * s, t, { start: s0, end: s0 + .2, rate: 22, life: 1.4, rise: 14, drift: d * 14, size: 7, col: '#fff6e4', a: .7, spread: 3 }); } } });
      if (atk) { K.text('ΤΩΡΑ!', 200, 175, { size: 80 * mix(.5, 1, seg(t, 17.5, 17.9)), col: '#7d1f2c', a: 1 - seg(t, 19.2, 20) }); K.alpha(seg(t, 18.5, 21) * .5, () => { for (let i = 0; i < 9; i++) K.dot(130 + K.rnd(i) * 150 + Math.sin(t * .6 + i) * 10, 300 + i * 20, 24 + i * 3, '#f3d9a888'); }); }
    }
  }
});

/* 22. Ναυαρίνο: ο κόλπος από ψηλά */
IL.scene('st-istoria-neo', 22, {
  title: 'Μια τουφεκιά στο Ναυαρίνο', dur: 27,
  beats: [[0, 'Ο κόλπος της Πύλου από ψηλά. Ο στόλος του Ιμπραήμ περιμένει, παραταγμένος σαν πέταλο.'], [5.5, 'Μπαίνουν αγγλικά, γαλλικά και ρωσικά πλοία. Έρχονται να πιέσουν, όχι να πολεμήσουν.'], [12, 'Μια βάρκα πάει να μιλήσει. Και τότε πέφτει μια τουφεκιά.'], [16.5, 'Σε λίγα λεπτά πυροβολούν όλοι. Ο καπνός σκεπάζει τον κόλπο.'], [22, 'Σε περίπου τέσσερις ώρες ο στόλος του Ιμπραήμ έχει σχεδόν καταστραφεί. Η ελευθερία πλησιάζει.']],
  draw(K, t) {
    const { seg, lin, mix } = K, c = K.c, fight = t >= 14.6;
    K.sky('#1f7fae', '#1a6c9c', '#155a86');
    for (let i = 0; i < 60; i++) { const x = K.rnd(i) * 460 - 30, y = 90 + K.rnd(i + 80) * 470; K.alpha(.16 + .14 * Math.sin(t * 1.6 + i), () => K.line([[x, y], [x + 7, y - 2.5], [x + 14, y]], '#fff', 1.4)); }
    const land = (p, a, b, e) => { c.lineJoin = 'round'; c.beginPath(); p.forEach((q, i) => c[i ? 'lineTo' : 'moveTo'](...q)); c.closePath(); c.strokeStyle = '#8fd0dd88'; c.lineWidth = 22; c.stroke(); c.strokeStyle = a; c.lineWidth = 9; c.stroke(); c.fillStyle = b; c.fill(); };
    land([[-60, -60], [460, -60], [460, 640], [330, 640], [300, 560], [262, 505], [250, 462], [282, 440], [330, 400], [352, 330], [350, 250], [322, 175], [262, 128], [180, 112], [112, 122], [92, 108], [60, 60], [-60, 40]], '#ecd49a', '#8fa35a');
    land([[72, 150], [96, 172], [104, 230], [92, 300], [104, 370], [98, 430], [74, 452], [54, 420], [48, 330], [58, 240], [56, 180]], '#ecd49a', '#7f9450');
    [[380, 150], [390, 300], [360, 90], [300, 70], [375, 470], [200, 60], [76, 250], [74, 380], [76, 200], [380, 400]].forEach(([x, y], i) => { K.dot(x, y, 9, '#6b8246'); K.dot(x + 11, y + 5, 7, '#76904d'); });
    K.at(272, 474, 1, 0, () => { K.poly([[-14, -9], [-9, -15], [11, -13], [15, 1], [6, 12], [-11, 9]], '#b9a27c'); K.poly([[-8, -5], [-5, -9], [7, -8], [9, 0], [3, 7], [-7, 5]], '#8c7753'); });
    const top = (x, y, r, s, hull, dead = 0) => K.alpha(1 - dead * .75, () => K.at(x, y, s * (1 - dead * .15), r + dead * .6, () => { c.beginPath(); c.moveTo(0, -24); c.quadraticCurveTo(10, -12, 8, 17); c.lineTo(-8, 17); c.quadraticCurveTo(-10, -12, 0, -24); c.fillStyle = hull; c.fill(); c.strokeStyle = '#0006'; c.lineWidth = 1.5; c.stroke(); K.line([[0, -17], [0, 14]], '#e2c48e', 4); if (dead < .5) [[-11, 9], [0, 13], [10, 9]].forEach(([yy, w]) => { K.poly([[-w, yy - 2], [w, yy - 2], [w - 2, yy + 3.5], [2 - w, yy + 3.5]], '#fffaf0'); }); }));
    // στόλος του Ιμπραήμ σε πέταλο
    const O = []; for (let j = 0; j < 2; j++) for (let i = 0; i < 13 - j * 2; i++) { const a = Math.PI * (1.12 - 1.24 * i / (12 - j * 2)) + (j ? 0 : 0), R = 88 + j * 25; O.push([222 + Math.cos(a) * R * 1.02, 262 - Math.sin(a) * R, Math.PI / 2 - a + Math.PI / 2, 17.5 + K.rnd(i + j * 20) * 6]); }
    O.forEach(([x, y, r, d], i) => { const k = i % 9 === 4 ? 0 : seg(t, d, d + 2.5); top(x + Math.sin(t + i) * .8, y, r, .72, '#7d1f2c', k); if (k > 0) { K.fire(x, y + 5, .42 * k * (1 - seg(t, 24, 27) * .4), t, i); } });
    // συμμαχικά
    const A = [[190, 330], [214, 300], [242, 326], [172, 292], [262, 292], [218, 250], [188, 256], [250, 252]], F = ['#c2263f', '#f3f0e6', '#1457d9'];
    A.forEach(([x, y], i) => { const s = 5.4 + i * .55, k = seg(t, s, s + 4.2), sx = 176 + (i % 2) * 22; const px = k < .5 ? mix(sx - 20, sx, k * 2) : mix(sx, x, (k - .5) * 2), py = k < .5 ? mix(640, 440, k * 2) : mix(440, y, (k - .5) * 2); if (k <= 0) return; K.alpha(.35 * (1 - k), () => K.line([[px - 5, py + 20], [px - 11, py + 46]], '#fff', 2)); K.alpha(.35 * (1 - k), () => K.line([[px + 5, py + 20], [px + 11, py + 46]], '#fff', 2)); top(px, py, Math.sin(k * Math.PI) * .25, .84, '#1b2a52'); K.poly([[px, py + 14], [px + 15, py + 18], [px, py + 23]], F[i % 3]); });
    // βάρκα και τουφεκιά
    if (t > 11.6 && t < 18) { const k = seg(t, 12, 14.2), x = mix(188, 140, k), y = mix(258, 232, k); K.at(x, y, 1, -1.1, () => { c.beginPath(); c.ellipse(0, 0, 4, 9, 0, 0, K.TAU); c.fillStyle = '#f7f1e3'; c.fill(); }); if (t < 14.6) { c.beginPath(); c.arc(x, y, 18 + Math.sin(t * 6) * 3, 0, K.TAU); c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.stroke(); } const g = t - 14.6; if (g > 0 && g < .5) K.flash(128, 226, 95, 1 - g * 2); if (g > 0 && g < 1.8) K.text('ΜΠΑΜ!', 210, 205, { size: 66 * mix(.4, 1, seg(g, 0, .2)), a: 1 - seg(g, 1.1, 1.8) }); }
    if (fight) { const all = [...O.map(o => [o[0], o[1]]), ...A]; all.forEach(([x, y], i) => { for (let j = 0; j < 6; j++) { const s = 16 + j * 1.15 + K.rnd(i * 11 + j) * 1.3, a = t - s; if (a > 0 && a < .14) K.flash(x + (K.rnd(i + j) - .5) * 20, y, 34, 1); if (a > 0 && a < 3) K.smoke(x, y, t, { start: s, end: s + .25, rate: 9, life: 2.8, rise: 7, drift: (K.rnd(i + j) - .5) * 16, size: 13, col: '#efeae0', a: .5, spread: 9 }); } }); }
  }
});

/* 36. Η Μάχη της Κρήτης */
IL.scene('st-istoria-neo', 36, {
  title: 'Ο ουρανός της Κρήτης', dur: 27,
  beats: [[0, 'Κρήτη, 20 Μαΐου 1941. Το πρωί ακούγεται ένας βόμβος που δυναμώνει.'], [5.5, 'Ο ουρανός γεμίζει αλεξίπτωτα. Χιλιάδες Γερμανοί στρατιώτες πέφτουν πάνω στο νησί.'], [11, 'Τους περιμένουν Έλληνες, Βρετανοί, Αυστραλοί και Νεοζηλανδοί στρατιώτες.'], [16, 'Αλλά και οι ίδιοι οι Κρητικοί. Με παλιά όπλα, με δρεπάνια, με ό,τι βρουν.'], [21.5, 'Το νησί πέφτει σε περίπου δέκα μέρες. Όμως ο Χίτλερ δεν ξανακάνει τόσο μεγάλη επίθεση από τον αέρα.']],
  draw(K, t) {
    const { seg, lin, mix } = K, c = K.c, dusk = seg(t, 21, 25);
    K.sky('#4a86b8', '#9cc7d6', '#fbe2b0'); K.alpha(dusk, () => K.sky('#2b2148', '#a34a55', '#f7a65a'));
    K.glow(330, mix(150, 300, dusk), 190, '#ffd98a', .6); K.dot(330, mix(150, 300, dusk), 24, '#fff5d6');
    for (let i = 0; i < 4; i++) K.alpha(.6, () => K.cloud(((i * 150 + t * 5) % 620) - 90, 120 + i * 40, .9, dusk > .5 ? '#d98a86' : '#fff'));
    const plane = (x, y, s) => K.at(x, y, s, -.03, () => { const g = '#39424d'; c.beginPath(); c.ellipse(0, 0, 42, 6.5, 0, 0, K.TAU); c.fillStyle = g; c.fill(); K.poly([[-40, -2], [-50, -19], [-41, -19], [-28, -4]], g); K.poly([[-6, 0], [12, 0], [2, 13], [-14, 13]], '#2a323b'); K.poly([[-2, -2], [14, -2], [6, -9], [-2, -9]], '#4b5663'); K.dot(41, 0, 4.5, '#20262d'); K.alpha(.5, () => K.line([[45, -13 * Math.abs(Math.sin(t * 30))], [45, 13 * Math.abs(Math.sin(t * 30))]], '#20262d', 2)); K.line([[8, 7], [8, 14]], g, 2.5); K.dot(8, 15, 3.5, '#20262d'); });
    for (let i = 0; i < 9; i++) { const s = .55 + K.rnd(i) * .5, x = -80 - i * 62 + t * (62 + s * 22) - (t > 13 ? 0 : 0); if (x < 520) plane(x, 118 + K.rnd(i + 3) * 120, s); }
    K.ridge(372, 170, 1.7, dusk > .5 ? '#5a4668' : '#8ba5ad', 30); K.ridge(396, 105, 4.2, dusk > .5 ? '#4b3550' : '#6f8d7d', 80);
    // αλεξίπτωτα
    for (let i = 0; i < 30; i++) { const s0 = 4.4 + K.rnd(i) * 9, a = t - s0; if (a < 0) continue; const y = 150 + K.rnd(i + 60) * 60 + a * 27, x = K.rnd(i + 20) * 400 + Math.sin(a + i) * 8 + a * 2, s = .55 + K.rnd(i + 9) * .55, end = 400 + s * 45; if (y > end) continue; K.at(x, y, s * seg(a, 0, .6), Math.sin(a * 1.3 + i) * .1, () => { [[-19, -28], [-7, -28], [7, -28], [19, -28]].forEach(p => K.line([p, [0, 6]], '#fff9', .9)); c.beginPath(); c.moveTo(-22, -27); c.quadraticCurveTo(-20, -52, 0, -52); c.quadraticCurveTo(20, -52, 22, -27); c.quadraticCurveTo(14, -32, 7, -27); c.quadraticCurveTo(0, -32, -7, -27); c.quadraticCurveTo(-14, -32, -22, -27); c.fillStyle = i % 5 ? '#f7f3e8' : '#d8d2c0'; c.fill(); K.poly([[-4, 6], [4, 6], [3, 19], [-3, 19]], '#3d4a3a'); K.dot(0, 3, 3.6, '#4a5548'); }); }
    K.ridge(428, 46, 2.5, dusk > .5 ? '#3a2738' : '#7d8a4a', 10);
    // χωριό
    [[36, 408, 1], [78, 414, .85], [346, 410, 1], [386, 415, .9]].forEach(([x, y, s]) => K.at(x, y, s, 0, () => { K.poly([[-19, 0], [-19, -27], [19, -27], [19, 0]], dusk > .5 ? '#c79a86' : '#f7f1e3'); K.poly([[-19, -27], [19, -27], [19, -31], [-19, -31]], '#b5684a'); c.fillStyle = '#2f6aa8'; c.fillRect(-4, -15, 9, 15); c.fillRect(9, -21, 6, 7); }));
    const olive = (x, y, s) => K.at(x, y, s, Math.sin(t + x) * .015, () => { K.line([[0, 0], [-3, -15], [3, -27]], '#5b4630', 6); [[-13, -34, 13], [5, -41, 16], [17, -30, 11], [0, -28, 12]].forEach(q => K.dot(...q, '#5d7546')); [[-9, -39, 8], [9, -46, 9]].forEach(q => K.dot(...q, '#7a9460')); });
    olive(140, 432, 1); olive(268, 430, 1.1); olive(-4, 446, 1.4); olive(404, 448, 1.5);
    K.poly([[-300, 436], [60, 442], [200, 434], [340, 443], [700, 436], [700, 900], [-300, 900]], dusk > .5 ? '#2a1a28' : '#5f6a38');
    // υπερασπιστές
    const trooper = (x, y, s, d, col, i) => K.at(x, y, [s * d, s], 0, () => { K.poly([[-8, 0], [-7, -22], [7, -22], [8, 0]], col); K.dot(0, -27, 5, '#d3a077'); c.beginPath(); c.ellipse(0, -30, i % 2 ? 9 : 7, i % 2 ? 3 : 5, 0, Math.PI, K.TAU); c.fillStyle = i % 2 ? '#8a7a4c' : '#6b6a45'; c.fill(); K.line([[2, -17], [16, -24]], col, 4); K.line([[-2, -17], [30, -32]], '#33241a', 2.6); });
    for (let i = 0; i < 6; i++) { const up = seg(t, 11 + i * .3, 11.8 + i * .3), x = 38 + i * 65; if (up) { c.save(); c.beginPath(); c.rect(x - 50, 340, 100, 122); c.clip(); trooper(x, 462 + 45 * (1 - up), 1.25, i < 3 ? 1 : -1, ['#8a7a4c', '#6f6a45', '#9a8757'][i % 3], i); c.restore(); K.at(x, 462, 1, 0, () => [[-20, -3], [0, -5], [20, -3], [-10, -12], [10, -12]].forEach(([a, b]) => { c.beginPath(); c.ellipse(a, b, 13, 6, 0, 0, K.TAU); c.fillStyle = '#b39a6b'; c.fill(); c.strokeStyle = '#7d6a45'; c.lineWidth = 1; c.stroke(); })); for (let j = 0; j < 9; j++) { const g = t - (12.6 + j * .95 + K.rnd(i * 5 + j)); if (g > 0 && g < .1 && t < 21) K.flash(x + (i < 3 ? 36 : -36), 420, 26, 1); } } }
    // κάτοικοι
    const folk = (x, y, s, d, i, w) => K.at(x, y, [s * d, s], .05, () => { const st = Math.sin(w * K.TAU) * 6, wo = i % 3 === 1; if (wo) { K.poly([[-6, -34], [6, -34], [13, 0], [-13, 0]], '#1f1a22'); K.dot(0, -40, 5.5, '#d3a077'); c.beginPath(); c.arc(0, -41, 6.5, Math.PI * .8, K.TAU * 1.05); c.fillStyle = '#ece4d2'; c.fill(); } else { K.line([[-3, -14], [-4 - st, 0]], '#1a1410', 5); K.line([[3, -14], [4 + st, 0]], '#1a1410', 5); K.poly([[-9, -20], [9, -20], [10, -9], [-10, -9]], '#23304f'); K.poly([[-7, -36], [7, -36], [7, -18], [-7, -18]], i % 2 ? '#efe5d0' : '#7a2430'); K.dot(0, -41, 5.5, '#c99870'); K.line([[-6, -45], [6, -45]], '#15131a', 4); K.line([[1, -38], [6, -38]], '#2a1a12', 2.4); } K.line([[4, -30], [13, -37]], wo ? '#1f1a22' : '#efe5d0', 4); const h = -3 + Math.sin(w * 6) * 2; K.line([[8, -20], [20, -62 + h]], '#6b4a2b', 2.6); if (i % 3 === 0) { c.beginPath(); c.arc(28, -62 + h, 9, Math.PI, K.TAU * .98); c.strokeStyle = '#cfd6da'; c.lineWidth = 3; c.stroke(); } else if (i % 3 === 1) [-4, 0, 4].forEach(o => K.line([[20 + o, -62 + h], [22 + o, -73 + h]], '#cfd6da', 2)); else K.line([[17, -50 + h], [21, -68 + h]], '#33241a', 4); });
    if (t > 15.6) for (let i = 0; i < 7; i++) { const k = seg(t, 15.8 + i * .28, 18.6 + i * .28), l = i % 2; folk(l ? mix(470, 236 + i * 23, k) : mix(-70, 26 + i * 27, k), 480 + (i % 3) * 7, 1.45, l ? -1 : 1, i, k < 1 ? t * 1.6 + i * .3 : 0); }
    if (dusk) K.alpha(dusk * .9, () => { K.smoke(110, 390, t, { start: 20, rate: 2.5, life: 5, rise: 38, drift: 9, size: 16, col: '#3a2738', a: .5 }); K.smoke(310, 392, t, { start: 20, rate: 2.5, life: 5, rise: 34, drift: 11, size: 14, col: '#3a2738', a: .5 }); });
  }
});

// Οι ίδιες ιστορίες στο τωρινό βιβλίο: κεφάλαιο εκεί ← κεφάλαιο του νέου
for (const [n, neo] of [[2, 1], [14, 10], [21, 14], [22, 15], [28, 22], [45, 36]]) IL.scene('st-istoria-palio', n, IL.scenes['st-istoria-neo'][neo]);
