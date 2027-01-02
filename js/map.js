/* Ζωντανός χάρτης: πραγματικές ακτογραμμές, σημεία που εμφανίζονται ένα ένα, διαδρομές που σχεδιάζονται. */
{
  const BOX = { gr: [13, 30, 43, 47.5], eu: [-30, 22, 62, 68], wo: [-130, -60, 125, 75] };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function curve(p) { // Catmull-Rom σε Bezier
    let d = 'M' + p[0].map(n => n.toFixed(1));
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += 'C' + [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, ...c].map(n => n.toFixed(1));
    }
    return d;
  }

  IL.map = function (m, w, h, opt = {}) {
    const pts = m.p.map(([, x, y]) => [x, y]);
    const route = m.r === 1 ? pts : m.r || null;
    const all = m.v || (route ? pts.concat(route) : pts);
    let x0 = Math.min(...all.map(p => p[0])), x1 = Math.max(...all.map(p => p[0]));
    let y0 = Math.min(...all.map(p => p[1])), y1 = Math.max(...all.map(p => p[1]));
    const cy = (y0 + y1) / 2, k = Math.cos(cy * Math.PI / 180), min = opt.min || 2.6;
    const pad = opt.quiet ? 1.5 : 1.45;
    const s = Math.min(w / (Math.max((x1 - x0) * k, min) * pad), h / (Math.max(y1 - y0, min * .8) * pad));
    let cx = (x0 + x1) / 2, my = cy;
    const hw = w / 2 / s / k, hh = h / 2 / s;
    const inside = b => cx - hw >= b[0] && cx + hw <= b[2] && my - hh >= b[1] && my + hh <= b[3];
    const lvl = inside(BOX.gr) ? 'gr' : inside(BOX.eu) ? 'eu' : inside(BOX.wo) || !IL.land.gl ? 'wo' : 'gl';
    const X = lon => w / 2 + (lon - cx) * k * s, Y = lat => h / 2 - (lat - my) * s;

    let land = '';
    for (const r of IL.land[lvl]) {
      let on = false, d = '', a = 1e9, b = -1e9, c = 1e9, e = -1e9;
      for (let i = 0; i < r.length; i += 2) {
        const x = X(r[i]), y = Y(r[i + 1]);
        a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); e = Math.max(e, y);
        d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      on = b > -20 && a < w + 20 && e > -20 && c < h + 20;
      if (on) land += d + 'Z';
    }
    let out = `<svg class="map" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><g class="mland"><path d="${land}"/></g>`;
    if (route) {
      const d = curve(route.map(p => [X(p[0]), Y(p[1])]));
      out += `<path class="mroute0" d="${d}"/><path class="mroute" pathLength="1" d="${d}"/>`;
      out += `<circle class="mship" r="7"><animateMotion dur="2.4s" begin="indefinite" fill="freeze" path="${d}"/></circle>`;
    }
    if (!opt.quiet) {
      const used = m.p.map(([, x, y]) => [X(x) - 9, Y(y) - 9, X(x) + 9, Y(y) + 9]);
      m.p.forEach(([name, lon, lat], i) => {
        const x = X(lon), y = Y(lat), tw = name.length * 7.9 + 14, H = 24;
        const spots = [[x + 11, y - 12], [x - 11 - tw, y - 12], [x - tw / 2, y - 37], [x - tw / 2, y + 13], [x + 7, y - 34], [x + 7, y + 10], [x - tw - 7, y - 34], [x - tw - 7, y + 10]];
        const cost = ([a, b]) => {
          let c = 0;
          if (a < 4 || a + tw > w - 4 || b < 4 || b + H > h - 4) c += 5;
          for (const u of used) if (a < u[2] && a + tw > u[0] && b < u[3] && b + H > u[1]) c += 3;
          return c;
        };
        let best = spots[0]; for (const q of spots) if (cost(q) < cost(best)) best = q;
        const lx = Math.max(4, Math.min(w - tw - 4, best[0])), ly = Math.max(4, Math.min(h - H - 4, best[1]));
        used.push([lx, ly, lx + tw, ly + H]);
        out += `<g class="mpt" style="--i:${i}"><circle class="ring" cx="${x}" cy="${y}" r="6"/><circle class="dot" cx="${x}" cy="${y}" r="6"/>` +
          `<rect x="${lx}" y="${ly}" width="${tw}" height="${H}" rx="6"/><text x="${lx + tw / 2}" y="${ly + 16.5}">${esc(name)}</text></g>`;
      });
    }
    return out + '</svg>';
  };
}
