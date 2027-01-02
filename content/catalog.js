/* Το δέντρο: Τάξη -> Μάθημα -> Βιβλίο -> Ενότητα -> Κεφάλαιο.
   Κάθε επίπεδο είναι ξεχωριστή οντότητα με δικό της id και δείκτη στον γονέα της.
   Τα μαθήματα ακολουθούν το ωρολόγιο πρόγραμμα του εξαθέσιου δημοτικού (2026-2027). */
IL.catalog = {
  grades: [
    { id: 'a', n: 1, name: 'Α’ Δημοτικού', short: 'Α’' },
    { id: 'b', n: 2, name: 'Β’ Δημοτικού', short: 'Β’' },
    { id: 'g', n: 3, name: 'Γ’ Δημοτικού', short: 'Γ’' },
    { id: 'd', n: 4, name: 'Δ’ Δημοτικού', short: 'Δ’' },
    { id: 'e', n: 5, name: 'Ε’ Δημοτικού', short: 'Ε’' },
    { id: 'st', n: 6, name: 'ΣΤ’ Δημοτικού', short: 'ΣΤ’' }
  ],

  // Τύποι μαθημάτων: σε ποιες τάξεις διδάσκεται το καθένα.
  subjectTypes: [
    { id: 'istoria', name: 'Ιστορία', color: 'sea', grades: ['g', 'd', 'e', 'st'],
      about: { g: 'Μυθολογία και πρώτοι πολιτισμοί', d: 'Στα αρχαία χρόνια', e: 'Στα βυζαντινά χρόνια', st: 'Στα νεότερα και σύγχρονα χρόνια' } },
    { id: 'glossa', name: 'Γλώσσα', color: 'crimson', grades: ['a', 'b', 'g', 'd', 'e', 'st'], about: { a: 'Γράμματα, συλλαβές και λέξεις', b: 'Διάβασμα, λέξεις και προτάσεις', g: 'Γραμματική, λεξιλόγιο και γράψιμο', d: 'Γραμματική, λεξιλόγιο και γράψιμο', e: 'Γραμματική, λεξιλόγιο και γράψιμο', st: 'Γραμματική, λεξιλόγιο και γράψιμο' } },
    { id: 'mathimatika', name: 'Μαθηματικά', color: 'pine', grades: ['a', 'b', 'g', 'd', 'e', 'st'], about: { st: 'Αριθμοί, αναλογίες και γεωμετρία' } },
    { id: 'meleti', name: 'Μελέτη Περιβάλλοντος', grades: ['a', 'b', 'g', 'd'] },
    { id: 'fysika', name: 'Φυσικά', color: 'plum', grades: ['e', 'st'], about: { e: 'Ύλη, ενέργεια, θερμότητα, ρεύμα, φως και ήχος', st: 'Ενέργεια, φύση, σώμα και πειράματα' } },
    { id: 'geografia', name: 'Γεωγραφία', color: 'teal', grades: ['e', 'st'], about: { st: 'Η Γη, η φύση, οι άνθρωποι και οι ήπειροι' } },
    { id: 'kpa', name: 'Κοινωνική και Πολιτική Αγωγή', color: 'ochre', grades: ['e', 'st'], about: { st: 'Οικογένεια, δημοκρατία, Ευρώπη και δικαιώματα' } },
    { id: 'thriskeftika', name: 'Θρησκευτικά / Ηθική', color: 'indigo', grades: ['a', 'b', 'g', 'd', 'e', 'st'], about: { st: 'Πρώτοι χριστιανοί, Αγία Γραφή, λατρεία και μνημεία' } },
    { id: 'agglika', name: 'Αγγλικά', color: 'saffron', grades: ['a', 'b', 'g', 'd', 'e', 'st'], about: { st: 'Γραμματική, λέξεις και μικρές ιστορίες' } },
    { id: 'glossa2', name: 'Δεύτερη ξένη γλώσσα', grades: ['e', 'st'], about: { e: 'Γαλλικά ή Γερμανικά', st: 'Γαλλικά ή Γερμανικά' } },
    { id: 'tpe', name: 'Πληροφορική (ΤΠΕ)', grades: ['a', 'b', 'g', 'd', 'e', 'st'] },
    { id: 'eikastika', name: 'Εικαστικά', grades: ['a', 'b', 'g', 'd', 'e', 'st'] },
    { id: 'mousiki', name: 'Μουσική', grades: ['a', 'b', 'g', 'd', 'e', 'st'] },
    { id: 'theatriki', name: 'Θεατρική Αγωγή', grades: ['a', 'b', 'g', 'd'] },
    { id: 'fa', name: 'Φυσική Αγωγή', grades: ['a', 'b', 'g', 'd', 'e', 'st'] },
    { id: 'dexiotites', name: 'Εργαστήρια Δεξιοτήτων', grades: ['a', 'b', 'g', 'd', 'e', 'st'] }
  ],

  // Βιβλία: ένα μάθημα μπορεί να έχει πολλές εκδόσεις δίπλα δίπλα.
  books: [
    { id: 'e-fysika-palio', subjectId: 'e-fysika', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'e-glossa-palio', subjectId: 'e-glossa', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'd-glossa-palio', subjectId: 'd-glossa', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'g-glossa-palio', subjectId: 'g-glossa', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'b-glossa-palio', subjectId: 'b-glossa', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'a-glossa-palio', subjectId: 'a-glossa', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'st-istoria-palio', subjectId: 'st-istoria', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'st-istoria-neo', subjectId: 'st-istoria', name: 'Νέο βιβλίο', note: 'Έρχεται το 2027-2028' },
    { id: 'st-glossa-palio', subjectId: 'st-glossa', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'st-glossa-neo', subjectId: 'st-glossa', name: 'Νέο βιβλίο', note: 'Έρχεται το 2027-2028' },
    { id: 'st-mathimatika-palio', subjectId: 'st-mathimatika', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'st-mathimatika-neo', subjectId: 'st-mathimatika', name: 'Νέο βιβλίο', note: 'Έρχεται το 2027-2028' },
    { id: 'st-fysika-palio', subjectId: 'st-fysika', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'st-fysika-neo', subjectId: 'st-fysika', name: 'Νέο βιβλίο', note: 'Έρχεται το 2027-2028' },
    { id: 'st-geografia-palio', subjectId: 'st-geografia', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'st-geografia-neo', subjectId: 'st-geografia', name: 'Νέο βιβλίο', note: 'Έρχεται το 2027-2028' },
    { id: 'st-kpa-palio', subjectId: 'st-kpa', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'st-kpa-neo', subjectId: 'st-kpa', name: 'Νέο βιβλίο', note: 'Έρχεται το 2027-2028' },
    { id: 'st-thriskeftika-palio', subjectId: 'st-thriskeftika', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'st-thriskeftika-neo', subjectId: 'st-thriskeftika', name: 'Νέο βιβλίο', note: 'Έρχεται το 2027-2028' },
    { id: 'st-agglika-palio', subjectId: 'st-agglika', name: 'Τωρινό βιβλίο', note: 'Αυτό που έχεις στο σχολείο' },
    { id: 'st-agglika-neo', subjectId: 'st-agglika', name: 'Νέο βιβλίο', note: 'Έρχεται το 2027-2028' }
  ],
  units: [],     // γεμίζουν από τα αρχεία περιεχομένου
  chapters: []
};
