/* Εργαλεία για τα Μαθηματικά. Κάθε ερώτηση γράφεται ως «συνταγή» που φτιάχνει όσες παρόμοιες χρειαζόμαστε,
   με σωστές απαντήσεις από υπολογισμό. Η μορφή εξηγείται στο README.md. */
{
  // Τυχαίοι αριθμοί με σπόρο: η ερώτηση του κουίζ μένει ίδια σε κάθε άνοιγμα, οι παρόμοιες αλλάζουν.
  const maker = random => {
    const R = {
      int: (a, b) => a + Math.floor(random() * (b - a + 1)),
      pick: list => list[R.int(0, list.length - 1)],
      mix(list) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = R.int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; }
    };
    return R;
  };
  const seeded = seed => maker(() => { // mulberry32
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  });

  // 12500.5 -> «12.500,5»
  const fmt = x => {
    const [i, d] = String(Math.round(x * 1000) / 1000).split('.');
    return i.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (d ? ',' + d : '');
  };
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const lcm = (a, b) => a / gcd(a, b) * b;

  // Δύο διαφορετικά λάθη, ποτέ ίδια με το σωστό
  const wrongs = (x, R) => {
    const w = [...new Set((x.w || []).map(String))].filter(v => v !== String(x.a));
    // όταν δύο «λάθη» συμπίπτουν με το σωστό ή μεταξύ τους, συμπληρώνουμε με κοντινούς αριθμούς
    const n = Number(String(x.a).replace(/\./g, '').replace(',', '.'));
    for (const v of [n + 1, n + 2, n + 10].map(fmt)) if (w.length < 2 && Number.isFinite(n) && !w.includes(v)) w.push(v);
    if (w.length < 2) throw new Error('λίγα λάθη: ' + x.q);
    return R.mix(w).slice(0, 2);
  };

  /* Ερώτηση: { tip: ο κανόνας, gen: R => { q, a, w, why } ή { q, tf, why }, show: άσκηση με τα δάχτυλα (προαιρετικά) } */
  function unit(bookId, u) {
    const drills = {};
    const chapters = u.chapters.map(chapter => {
      // extra: συνταγές που προστέθηκαν στο τέλος, ώστε οι παλιές ερωτήσεις να μη μετακινηθούν
      const { extra = [], ...ch } = { ...chapter, ask: [...chapter.ask, ...(chapter.extra || [])] };
      const seen = new Set(), key = x => x.q + '|' + x.a;
      const quiz = ch.ask.map((ask, i) => {
        if (ask.show) return { why: ask.tip, ...ask.show };
        const R = seeded(ch.n * 100 + i + 1);
        let x, t = 0; do x = ask.gen(R); while (seen.has(key(x)) && ++t < 50);
        seen.add(key(x));
        const why = x.why || ask.tip;
        return x.tf !== undefined ? [x.q, x.tf, why] : [x.q, String(x.a), ...wrongs(x, R), why];
      });
      drills[ch.n] = ch.ask.map((ask, i) => {
        const R = maker(Math.random), used = new Set([quiz[i].q || quiz[i][0] + '|' + quiz[i][1]]), items = [];
        for (let t = 0; items.length < 9 && t < 300; t++) {
          const x = ask.gen(R);
          const k = x.q + '|' + (x.a ?? x.tf);
          if (used.has(k)) continue;
          used.add(k);
          items.push(x.tf !== undefined ? [x.q, x.tf] : [x.q, String(x.a), ...wrongs(x, R)]);
        }
        return { f: [i], tip: ask.tip, i: items };
      });
      const { ask, ...rest } = ch;
      return { where: 'Μαθηματικά', ...rest, quiz };
    });
    IL.unit(bookId, { ...u, chapters });
    IL.drill(bookId, drills);
  }

  // Ερωτήσεις γνώσης από λίστα: [ερώτηση, σωστό, λάθος, λάθος] ή [πρόταση, true/false]
  const know = (tip, list) => ({ tip, gen: R => { const x = R.pick(list); return typeof x[1] === 'boolean' ? { q: x[0], tf: x[1] } : { q: x[0], a: x[1], w: x.slice(2) }; } });

  IL.math = { unit, fmt, gcd, lcm, know };
}
