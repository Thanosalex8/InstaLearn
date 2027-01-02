/* ΣΤ’ Δημοτικού · Αγγλικά · Ενότητες 4-6. Ίδια μορφή με το st-agglika-1.js. */
{
const unit = u => { IL.unit('st-agglika-palio', u); IL.drill('st-agglika-palio', Object.fromEntries(u.chapters.map(c => [c.n, c.d]))); };
const MEANS = 'Τι σημαίνει «%»;';

unit({ id: 'u4', n: 4, title: 'The history of the aeroplane', short: 'Αεροπλάνα', color: 'teal', chapters: [
  { n: 10, title: 'A day at the museum: Past Simple', short: 'Αδελφοί Wright', when: 'Past Simple', where: 'Museum', art: 'First flight',
    hook: 'Η πρώτη πτήση κράτησε μόνο 12 δευτερόλεπτα. Πώς το λες στα αγγλικά;',
    slides: [
      ['t', 'Οι αδελφοί Wright', 'Ο *Wilbur* και ο *Orville Wright* πέταξαν το πρώτο τους αεροπλάνο στις ΗΠΑ το *1903*. Πριν από αυτό έφτιαχναν χαρταετούς και επισκεύαζαν ποδήλατα.'],
      ['t', 'Past Simple', 'Για κάτι που *έγινε και τελείωσε*, συχνά με *yesterday, last week, in 1903*.'],
      ['r', 'Ομαλά και ανώμαλα', [['invent', 'invent*ed*'], ['repair', 'repair*ed*'], ['see', '*saw*'], ['fly', '*flew*'], ['make', '*made*'], ['hear', '*heard*']], 'Τα ανώμαλα μαθαίνονται ένα-ένα.'],
      ['r', 'Άρνηση και ερώτηση', [['άρνηση', 'They *didn’t fly*.'], ['ερώτηση', '*Did* they *fly*?']], 'Μετά το *did* και το *didn’t* το ρήμα μένει απλό.']
    ],
    keys: ['Past Simple: κάτι που έγινε και τελείωσε.', 'Ομαλά με -ed, ανώμαλα: saw, flew, made.', 'did / didn’t + απλό ρήμα.'],
    quiz: [
      { k: 'gap', q: 'The Wright brothers _ the first plane in 1903.', a: 'flew', o: ['fly', 'flied'], why: 'fly είναι ανώμαλο: flew.' },
      { k: 'bug', q: 'Did you saw the old planes?', bad: 'saw', fix: 'see', why: 'Μετά το Did το ρήμα είναι απλό.' },
      { k: 'sort', q: 'Ομαλό ή ανώμαλο;', b: ['Ομαλό (-ed)', 'Ανώμαλο'], i: [['visit', 0], ['see', 1], ['repair', 0], ['make', 1], ['invent', 0], ['buy', 1]], why: 'visited, repaired, invented / saw, made, bought.' },
      ['Τι σημαίνει «invent»;', 'εφευρίσκω', 'επισκευάζω', 'προσγειώνομαι', 'invent = φτιάχνω κάτι που δεν υπήρχε.'],
      ['Τι σημαίνει «kite»;', 'χαρταετός', 'ελικόπτερο', 'φτερό', 'kite = χαρταετός.'],
      ['Οι αδελφοί Wright είχαν μαγαζί με ποδήλατα.', true, 'Με τα χρήματα από εκεί πλήρωναν τα πειράματά τους.']
    ],
    d: [
      { f: [0, 1, 2], tip: 'Past Simple: -ed ή ανώμαλο (go-went, see-saw, fly-flew). Με did / didn’t το ρήμα μένει απλό.', i: [
        ['We _ a museum yesterday.', 'visited', 'visit', 'visiting'], ['I _ a big plane last week.', 'saw', 'seed', 'see'], ['She _ to London in May.', 'went', 'goed', 'go'], ['They didn’t _ the bike.', 'repair', 'repaired', 'repairs'], ['Did he _ a kite?', 'make', 'made', 'makes'], ['My father _ me a toy.', 'bought', 'buyed', 'buy'], ['The flight _ 12 seconds.', 'lasted', 'last', 'lasting'], ['_ you enjoy the visit?', 'Did', 'Do', 'Were']] },
      { f: [3, 4, 5], tip: 'invent εφευρίσκω, repair επισκευάζω, kite χαρταετός, wing φτερό. Οι Wright πέταξαν το 1903.', i: [
        ['Τι σημαίνει «repair»;', 'επισκευάζω', 'εφευρίσκω', 'πουλάω'], ['Τι σημαίνει «wing»;', 'φτερό', 'ρόδα', 'ουρά'], ['Τι σημαίνει «pilot»;', 'πιλότος', 'επιβάτης', 'οδηγός λεωφορείου'], ['Τι σημαίνει «flight»;', 'πτήση', 'μάχη', 'φως'], ['Πότε πέταξαν πρώτη φορά οι Wright;', '1903', '1803', '1969'], ['Από ποια χώρα ήταν οι Wright;', 'USA', 'France', 'England'], ['Οι Wright έφτιαχναν χαρταετούς όταν ήταν παιδιά.', true]] }
    ] },
  { n: 11, title: 'An air pocket: Past Continuous και when / while', short: 'Κενό αέρος', when: 'Past Continuous', where: 'Aeroplane', art: 'Fasten belts',
    hook: 'Πίνεις χυμό στο αεροπλάνο και ξαφνικά… τι έκανες εκείνη τη στιγμή;',
    slides: [
      ['t', 'Past Continuous', 'Κάτι που *βρισκόταν σε εξέλιξη* κάποια στιγμή στο παρελθόν: *was / were + -ing*. I *was reading* at six o’clock.'],
      ['c', 'Το μεγάλο και το ξαφνικό', 'I *was drinking* juice (κρατούσε ώρα)', '*when* the plane *shook*. (έγινε ξαφνικά)', 'Το μεγάλο σε Past Continuous, το ξαφνικό σε Past Simple.'],
      ['r', 'when και while', [['*when* + ξαφνικό', '…when the phone rang.'], ['*while* + διαρκεί', 'While I was sleeping, …']], ''],
      ['r', 'Οι 4 δυνάμεις της πτήσης', [['lift', 'σηκώνει το αεροπλάνο'], ['gravity', 'το τραβά κάτω'], ['thrust', 'το σπρώχνει μπροστά'], ['drag', 'το κρατά πίσω']], '']
    ],
    keys: ['was / were + -ing: κάτι σε εξέλιξη τότε.', 'while + αυτό που διαρκούσε, when + το ξαφνικό.', 'lift πάνω, gravity κάτω, thrust μπροστά, drag πίσω.'],
    quiz: [
      { k: 'gap', q: 'I was reading when the lights _ out.', a: 'went', o: ['were going', 'go'], why: 'Το ξαφνικό μπαίνει σε Past Simple.' },
      { k: 'gap', q: 'While we _, the captain spoke.', a: 'were eating', o: ['ate', 'was eating'], why: 'Αυτό που διαρκεί: were + -ing με we.' },
      { k: 'build', q: 'Φτιάξε: «Κοιμόμουν όταν χτύπησε το τηλέφωνο.»', a: ['I was', 'sleeping', 'when', 'the phone', 'rang.'], why: 'was sleeping (διαρκεί), rang (ξαφνικό).' },
      { k: 'pair', q: 'Ποια δύναμη κάνει τι;', p: [['lift', 'προς τα πάνω'], ['gravity', 'προς τα κάτω'], ['thrust', 'προς τα μπρος'], ['drag', 'προς τα πίσω']], why: 'Αυτές οι τέσσερις κρατούν την ισορροπία στην πτήση.' },
      ['Τι σημαίνει «luggage»;', 'αποσκευές', 'εισιτήριο', 'ζώνη', 'luggage = οι βαλίτσες μαζί.'],
      ['Λέμε «They was flying».', false, 'Με they λέμε were: They were flying.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'was (I, he, she, it) / were (we, you, they) + -ing για ό,τι διαρκούσε. Το ξαφνικό σε Past Simple.', i: [
        ['She _ TV at nine last night.', 'was watching', 'were watching', 'watches'], ['They _ football when it started to rain.', 'were playing', 'was playing', 'play'], ['I was walking when I _ a coin.', 'found', 'was finding', 'find'], ['While he _, I cooked.', 'was sleeping', 'slept yet', 'were sleeping'], ['What _ you doing at 5?', 'were', 'was', 'did'], ['We were talking when the teacher _ in.', 'came', 'come', 'were coming'], ['The sun _ shining.', 'was', 'were', 'did'], ['_ he swimming when you saw him?', 'Was', 'Were', 'Did']] },
      { f: [3, 4], tip: 'lift πάνω, gravity κάτω, thrust μπροστά, drag πίσω. luggage αποσκευές, airport αεροδρόμιο.', q: MEANS, i: [
        ['gravity', 'βαρύτητα', 'ώθηση', 'άνωση'], ['thrust', 'ώθηση προς τα μπρος', 'αντίσταση του αέρα', 'βάρος'], ['drag', 'αντίσταση που κρατά πίσω', 'δύναμη προς τα πάνω', 'καύσιμο'], ['airport', 'αεροδρόμιο', 'λιμάνι', 'σταθμός'], ['captain', 'κυβερνήτης', 'επιβάτης', 'μηχανικός'], ['passenger', 'επιβάτης', 'πιλότος', 'φύλακας'], ['engine', 'μηχανή', 'φτερό', 'παράθυρο']] }
    ] },
  { n: 12, title: 'The fall of Icarus: διηγούμαι με σειρά', short: 'Ίκαρος', when: 'Διήγηση', where: 'Crete', art: 'Too high',
    hook: 'Ο Ίκαρος είχε μόνο έναν κανόνα: όχι κοντά στον ήλιο. Τι έγινε μετά;',
    slides: [
      ['t', 'Ο μύθος', 'Ο *Daedalus* και ο γιος του *Icarus* ήταν φυλακισμένοι στην Κρήτη. Ο πατέρας έφτιαξε φτερά με *πούπουλα και κερί* και πέταξαν.'],
      ['t', 'Η πτώση', 'Ο Ίκαρος πέταξε *πολύ ψηλά*. Ο ήλιος έλιωσε το κερί και το αγόρι έπεσε στη θάλασσα.'],
      ['r', 'Λέξεις που βάζουν σειρά', [['First', 'πρώτα'], ['Then', 'ύστερα'], ['After that', 'μετά από αυτό'], ['Later', 'αργότερα'], ['Finally', 'στο τέλος']], ''],
      ['t', 'Στη ζωγραφική', 'Ο ζωγράφος *Bruegel* έδειξε την πτώση ενώ ένας γεωργός, ένας βοσκός και ένας ψαράς συνεχίζουν τη δουλειά τους.']
    ],
    keys: ['Ο ήλιος έλιωσε το κερί από τα φτερά του Ίκαρου.', 'First, then, after that, finally βάζουν τα γεγονότα σε σειρά.', 'melt = λιώνω, fall = πέφτω (fell).'],
    quiz: [
      ['Με τι κόλλησε ο Δαίδαλος τα πούπουλα;', 'wax', 'glue', 'string', 'wax = κερί.'],
      { k: 'gap', q: 'Icarus _ too close to the sun.', a: 'flew', o: ['fly', 'flies'], why: 'Διηγούμαστε στο παρελθόν: flew.' },
      { k: 'build', q: 'Βάλε την ιστορία σε σειρά', a: ['First, he made wings.', 'Then, they flew away.', 'After that, the wax melted.', 'Finally, Icarus fell.'], why: 'φτερά, πέταγμα, λιώσιμο, πτώση.' },
      ['Τι σημαίνει «melt»;', 'λιώνω', 'καίγομαι', 'κολλάω', 'melt = από στερεό γίνεται υγρό.'],
      ['Τι σημαίνει «finally»;', 'στο τέλος', 'πρώτα', 'ξαφνικά', 'Το finally κλείνει την ιστορία.'],
      ['Ο Ίκαρος άκουσε τη συμβουλή του πατέρα του.', false, 'Πέταξε πολύ ψηλά, ενώ του είχαν πει να μην το κάνει.']
    ],
    d: [
      { f: [0, 1, 5], tip: 'Ο Ίκαρος πέταξε με φτερά από πούπουλα και κερί, πλησίασε τον ήλιο και έπεσε. Διηγούμαστε με Past Simple.', i: [
        ['Daedalus _ two pairs of wings.', 'made', 'makes', 'maked'], ['The wax _ in the sun.', 'melted', 'melts yet', 'melting'], ['Icarus _ into the sea.', 'fell', 'falled', 'fall'], ['They _ out of prison.', 'flew', 'flied', 'fly'], ['Daedalus ήταν:', 'ο πατέρας του Ίκαρου', 'ο αδελφός του', 'ένας βασιλιάς'], ['Πού ήταν φυλακισμένοι;', 'στην Κρήτη', 'στην Αθήνα', 'στη Ρόδο'], ['Ο ήλιος έλιωσε το κερί.', true]] },
      { f: [2, 3, 4], tip: 'First πρώτα, then ύστερα, after that μετά, finally στο τέλος. melt λιώνω, feather πούπουλο.', q: MEANS, i: [
        ['First', 'πρώτα', 'στο τέλος', 'αργότερα'], ['Then', 'ύστερα', 'πριν', 'ποτέ'], ['After that', 'μετά από αυτό', 'πριν από αυτό', 'ενώ'], ['Later', 'αργότερα', 'νωρίτερα', 'τώρα'], ['feather', 'πούπουλο', 'κερί', 'σχοινί'], ['prison', 'φυλακή', 'παλάτι', 'νησί'], ['drown', 'πνίγομαι', 'κολυμπώ', 'βουτώ']] }
    ] }
] });

unit({ id: 'u5', n: 5, title: 'Travelling through time', short: 'Ταξίδι στον χρόνο', color: 'crimson', chapters: [
  { n: 13, title: 'Diaries: used to', short: 'Ημερολόγια', when: 'used to', where: '1960s', art: 'Dear diary',
    hook: 'Τι έκανε η γιαγιά σου στην ηλικία σου που εσύ δεν κάνεις;',
    slides: [
      ['t', 'used to + ρήμα', 'Για *παλιές συνήθειες* ή καταστάσεις που *δεν ισχύουν πια*: My grandma *used to wear* a uniform.'],
      ['r', 'Οι τρεις μορφές', [['κατάφαση', 'They *used to* dance.'], ['άρνηση', 'They *didn’t use to* rap.'], ['ερώτηση', '*Did* they *use to* dance?']], 'Με did γράφουμε *use to*, χωρίς d.'],
      ['c', 'used to ή Past Simple', 'I *used to* play with Lego. (συχνά, παλιά)', 'I *played* with Lego yesterday. (μία φορά)', 'Για κάτι σε συγκεκριμένη στιγμή, μόνο Past Simple.'],
      ['r', 'Στη δεκαετία του 1960', [['mini skirt', 'μίνι φούστα'], ['bell-bottomed pants', 'καμπάνα'], ['ponytail', 'αλογοουρά'], ['braids', 'πλεξούδες'], ['beard', 'γένια']], '']
    ],
    keys: ['used to + απλό ρήμα: γινόταν παλιά, όχι τώρα.', 'Did you use to…? I didn’t use to…', 'Για μία φορά στο παρελθόν: Past Simple.'],
    quiz: [
      { k: 'gap', q: 'My grandfather _ have long hair.', a: 'used to', o: ['use to', 'uses to'], why: 'Στην κατάφαση: used to.' },
      { k: 'gap', q: 'Did you _ to be shy?', a: 'use', o: ['used', 'using'], why: 'Μετά το Did: use to.' },
      { k: 'build', q: 'Φτιάξε: «Παλιά φοβόμουν το σκοτάδι.»', a: ['I', 'used to', 'be afraid', 'of', 'the dark.'], why: 'used to + be.' },
      ['Τι σημαίνει «ponytail»;', 'αλογοουρά', 'πλεξούδα', 'φράντζα', 'pony tail: η ουρά του πόνυ.'],
      ['Τι σημαίνει «diary»;', 'ημερολόγιο', 'γαλακτοπωλείο', 'λεξικό', 'diary: εκεί γράφεις τη μέρα σου.'],
      ['«She used to smoke.» σημαίνει ότι καπνίζει ακόμη.', false, 'used to = παλιά ναι, τώρα όχι.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'used to + απλό ρήμα για παλιές συνήθειες. Με did / didn’t γράφουμε use to.', i: [
        ['I _ to play in the street.', 'used', 'use', 'using'], ['Did she _ to sing?', 'use', 'used', 'uses'], ['We didn’t _ to have a computer.', 'use', 'used', 'using'], ['Men used to _ a beard.', 'have', 'had', 'having'], ['People used to _ letters.', 'write', 'wrote', 'writing'], ['Yesterday I _ a cake.', 'ate', 'used to eat', 'use to eat'], ['When I was five, I _ to cry a lot.', 'used', 'use', 'was'], ['«I used to swim.» Τώρα:', 'δεν κολυμπάω πια', 'κολυμπάω κάθε μέρα', 'θα μάθω να κολυμπάω']] },
      { f: [3, 4], tip: 'diary ημερολόγιο, ponytail αλογοουρά, braids πλεξούδες, beard γένια, uniform ποδιά ή στολή.', q: MEANS, i: [
        ['braids', 'πλεξούδες', 'μπούκλες', 'φράντζα'], ['beard', 'γένια', 'μουστάκι', 'φρύδια'], ['uniform', 'στολή', 'παλτό', 'πιτζάμα'], ['skirt', 'φούστα', 'πουκάμισο', 'παντελόνι'], ['shy', 'ντροπαλός', 'θαρραλέος', 'αστείος'], ['memory', 'ανάμνηση', 'συνήθεια', 'φωτογραφία'], ['past', 'παρελθόν', 'μέλλον', 'παρόν']] }
    ] },
  { n: 14, title: 'Transportation: δρόμοι, μέσα μεταφοράς και γράμμα', short: 'Μέσα μεταφοράς', when: 'Οδηγίες', where: 'London', art: 'Turn left',
    hook: 'Χάθηκες στο Λονδίνο. Πώς θα ρωτήσεις τον δρόμο;',
    slides: [
      ['r', 'Ρωτάω τον δρόμο', [['Excuse me, how can I get to…?', 'Πώς πάω στο…;'], ['Can you tell me where … is?', 'Πού είναι το…;'], ['How much is the ticket?', 'Πόσο κάνει το εισιτήριο;']], 'Ξεκίνα με *Excuse me* και τέλειωσε με *Thank you*.'],
      ['r', 'Δίνω οδηγίες', [['Go straight.', 'Πήγαινε ευθεία.'], ['Turn left / right.', 'Στρίψε αριστερά / δεξιά.'], ['It’s on the corner.', 'Στη γωνία.'], ['next to / opposite', 'δίπλα / απέναντι'], ['between', 'ανάμεσα']], ''],
      ['r', 'Μέσα μεταφοράς', [['underground / tube', 'μετρό'], ['double-decker bus', 'διώροφο λεωφορείο'], ['tram', 'τραμ'], ['omnibus', 'παλιό λεωφορείο με άλογα']], 'Λέμε *by bus, by train*, αλλά *on foot*.'],
      ['r', 'Φιλικό γράμμα', [['1', 'Dear Joe,'], ['2', 'I hope you are well.'], ['3', 'Τα νέα σου'], ['4', 'Write soon.'], ['5', 'Love, / Best wishes,']], '']
    ],
    keys: ['Excuse me, how can I get to…?', 'Turn left, turn right, go straight, opposite, next to.', 'Γράμμα: Dear…, νέα, κλείσιμο, υπογραφή.'],
    quiz: [
      { k: 'gap', q: 'Excuse me, how can I _ to the museum?', a: 'get', o: ['getting', 'arrive'], why: 'get to = φτάνω σε.' },
      { k: 'pair', q: 'Ταίριαξε', p: [['turn left', 'στρίψε αριστερά'], ['go straight', 'πήγαινε ευθεία'], ['opposite', 'απέναντι'], ['next to', 'δίπλα']], why: 'Οι βασικές λέξεις για οδηγίες.' },
      { k: 'gap', q: 'I go to school _ foot.', a: 'on', o: ['by', 'with'], why: 'on foot, αλλά by bus.' },
      ['Τι σημαίνει «underground» στο Λονδίνο;', 'το μετρό', 'το υπόγειο του σπιτιού', 'το πάρκινγκ', 'Λέγεται και tube.'],
      { k: 'build', q: 'Φτιάξε την ερώτηση «Μπορείς να μου πεις πού είναι ο σταθμός;»', a: ['Can you', 'tell me', 'where', 'the station', 'is?'], why: 'Μετά το where εδώ το is πάει στο τέλος.' },
      ['Ένα φιλικό γράμμα αρχίζει με «Dear».', true, 'Dear Anna, = Αγαπητή Άννα.']
    ],
    d: [
      { f: [0, 1, 2, 4], tip: 'how can I get to…? turn left / right, go straight, opposite απέναντι, next to δίπλα. by bus / train, on foot.', i: [
        ['We go to Athens _ train.', 'by', 'on', 'with'], ['She walks, she comes _ foot.', 'on', 'by', 'in'], ['_ right at the bank.', 'Turn', 'Turning', 'Turns'], ['The park is next _ the school.', 'to', 'of', 'at'], ['It is _ the corner.', 'on', 'by foot', 'of'], ['Could you show me the way _ the port?', 'to', 'at', 'for'], ['«between» σημαίνει:', 'ανάμεσα', 'απέναντι', 'πίσω'], ['«behind» σημαίνει:', 'πίσω', 'μπροστά', 'δίπλα']] },
      { f: [3, 5], tip: 'underground μετρό, ticket εισιτήριο, station σταθμός. Γράμμα: Dear…, …, Best wishes.', i: [
        ['Τι σημαίνει «ticket»;', 'εισιτήριο', 'χάρτης', 'στάση'], ['Τι σημαίνει «station»;', 'σταθμός', 'πλατεία', 'γέφυρα'], ['Πώς κλείνεις φιλικό γράμμα;', 'Best wishes,', 'Dear,', 'Hello you,'], ['Πού γράφεις την υπογραφή σου;', 'στο τέλος', 'στην αρχή', 'στη μέση'], ['«Write soon» σημαίνει «γράψε μου σύντομα».', true], ['Τι σημαίνει «double-decker»;', 'διώροφο', 'διπλό εισιτήριο', 'γρήγορο'], ['Το «tube» στο Λονδίνο είναι το μετρό.', true]] }
    ] },
  { n: 15, title: 'The museum leaflet: φυλλάδιο και πινακίδες', short: 'Φυλλάδιο μουσείου', when: 'Πληροφορίες', where: 'Transport Museum', art: 'Open daily',
    hook: 'Πότε ανοίγει το μουσείο και πόσο πληρώνει ένα παιδί; Το φυλλάδιο τα λέει όλα.',
    slides: [
      ['r', 'Τι γράφει ένα φυλλάδιο', [['opening hours', 'ώρες λειτουργίας'], ['admission', 'είσοδος (τιμή)'], ['location', 'τοποθεσία'], ['gift shop', 'μαγαζί με αναμνηστικά']], ''],
      ['r', 'Διαβάζω τις τιμές', [['adults: £5', 'μεγάλοι'], ['students: £3', 'μαθητές, φοιτητές'], ['children: FREE', 'δωρεάν']], 'accompanied by adult = με συνοδεία μεγάλου.'],
      ['r', 'Πινακίδες', [['No smoking', 'Απαγορεύεται το κάπνισμα'], ['Way out', 'Έξοδος'], ['Mind the gap', 'Προσοχή στο κενό'], ['Keep clear of the doors', 'Μακριά από τις πόρτες']], ''],
      ['t', 'Το δικό σου φυλλάδιο', 'Διάλεξε ένα μουσείο της περιοχής σου, βρες ένα *σύνθημα* και γράψε ώρες, είσοδο και διεύθυνση.']
    ],
    keys: ['opening hours = πότε είναι ανοιχτό.', 'admission = πόσο κάνει η είσοδος, free = δωρεάν.', 'Way out = έξοδος, Mind the gap = προσοχή στο κενό.'],
    quiz: [
      ['Τι σημαίνει «admission»;', 'η τιμή εισόδου', 'η διεύθυνση', 'το ωράριο', 'admission: τι πληρώνεις για να μπεις.'],
      ['Τι σημαίνει «free» σε ένα φυλλάδιο;', 'δωρεάν', 'κλειστό', 'γεμάτο', 'Δεν πληρώνεις.'],
      { k: 'pair', q: 'Ταίριαξε την πινακίδα', p: [['Way out', 'Έξοδος'], ['No smoking', 'Όχι κάπνισμα'], ['Mind the gap', 'Προσοχή στο κενό'], ['Keep off the seats', 'Όχι πόδια στα καθίσματα']], why: 'Πινακίδες που βλέπεις στο μετρό του Λονδίνου.' },
      { k: 'gap', q: 'The museum _ at 10 o’clock.', a: 'opens', o: ['open', 'opening'], why: 'Ωράριο: Present Simple, the museum = it.' },
      { k: 'gap', q: '_ lean against the door.', a: 'Don’t', o: ['Not', 'No'], why: 'Αρνητική προσταγή: Don’t + ρήμα.' },
      ['«Sat-Thu 10-6» σημαίνει μόνο Σάββατο και Πέμπτη.', false, 'Η παύλα σημαίνει από Σάββατο έως Πέμπτη.']
    ],
    d: [
      { f: [3, 4], tip: 'Το ωράριο θέλει Present Simple (it opens). Απαγόρευση: Don’t + ρήμα ή No + -ing.', i: [
        ['The shop _ at 9.', 'closes', 'close', 'closing'], ['The films _ at 5.', 'start', 'starts', 'starting'], ['_ eat in the museum.', 'Don’t', 'No', 'Not to'], ['No _, please.', 'smoking', 'smoke you', 'to smoke'], ['_ your feet off the seats.', 'Keep', 'Keeping', 'Keeps'], ['The café _ drinks.', 'sells', 'sell', 'selling'], ['_ touch the old cars.', 'Don’t', 'Doesn’t', 'Isn’t']] },
      { f: [0, 1, 2, 5], tip: 'admission είσοδος, free δωρεάν, opening hours ωράριο, Way out έξοδος, adult ενήλικας.', q: MEANS, i: [
        ['opening hours', 'ώρες λειτουργίας', 'τιμή εισόδου', 'ώρα αναχώρησης'], ['adult', 'ενήλικας', 'παιδί', 'μαθητής'], ['gift shop', 'μαγαζί με αναμνηστικά', 'ταμείο', 'καφετέρια'], ['location', 'τοποθεσία', 'φωτογραφία', 'έκθεση'], ['leaflet', 'φυλλάδιο', 'εισιτήριο', 'αφίσα'], ['Way in', 'Είσοδος', 'Έξοδος', 'Σκάλες'], ['guide', 'ξεναγός', 'φύλακας', 'ταμίας']] }
    ] }
] });

unit({ id: 'u6', n: 6, title: 'Me, myself and my future job', short: 'Δουλειές', color: 'pine', chapters: [
  { n: 16, title: 'Talking about jobs: can, may, should', short: 'Επαγγέλματα', when: 'can, may, should', where: 'Career Day', art: 'Dream job',
    hook: 'Τι δουλειά θα έκανες αν διάλεγες σήμερα;',
    slides: [
      ['r', 'Δουλειές', [['nurse', 'νοσοκόμος'], ['ecologist', 'οικολόγος'], ['hairdresser', 'κομμωτής'], ['jewellery designer', 'σχεδιαστής κοσμημάτων'], ['air traffic controller', 'ελεγκτής εναέριας κυκλοφορίας']], ''],
      ['r', 'Τα τρία βοηθητικά', [['*can*', 'μπορώ, ξέρω: I can swim.'], ['*may*', 'ίσως, ή άδεια: I may work at night. May I come in?'], ['*should*', 'συμβουλή: You should rest.']], ''],
      ['t', 'Δύο κανόνες', 'Μετά από *can, may, should* το ρήμα μπαίνει *χωρίς to και χωρίς -s*: She can *drive*. Στην άρνηση: *can’t, may not, shouldn’t*.'],
      ['r', 'Πώς είμαι;', [['creative', 'δημιουργικός'], ['patient', 'υπομονετικός'], ['cheerful', 'χαρούμενος'], ['hardworking', 'εργατικός'], ['responsible', 'υπεύθυνος']], '']
    ],
    keys: ['can = ικανότητα, may = πιθανότητα ή άδεια, should = συμβουλή.', 'Μετά από αυτά: σκέτο ρήμα.', 'patient = υπομονετικός, creative = δημιουργικός.'],
    quiz: [
      { k: 'gap', q: 'A lifeguard _ be a good swimmer.', a: 'should', o: ['may not', 'shoulds'], why: 'Συμβουλή ή απαίτηση: should.' },
      { k: 'bug', q: 'My aunt can speaks three languages.', bad: 'speaks', fix: 'speak', why: 'Μετά το can το ρήμα δεν παίρνει -s.' },
      { k: 'sort', q: 'Τι εκφράζει;', b: ['Ικανότητα', 'Συμβουλή'], i: [['I can cook.', 0], ['You should sleep.', 1], ['He can fly a plane.', 0], ['We should help.', 1], ['She can sing.', 0], ['You shouldn’t shout.', 1]], why: 'can = μπορώ, should = πρέπει καλύτερα να.' },
      ['Ποιος κόβει μαλλιά;', 'hairdresser', 'nurse', 'ecologist', 'hair = μαλλιά.'],
      ['Τι σημαίνει «patient» για χαρακτήρα;', 'υπομονετικός', 'τεμπέλης', 'θυμωμένος', 'Ως ουσιαστικό σημαίνει και «ασθενής».'],
      ['«May I leave early?» είναι πιο ευγενικό από «Can I leave early?»', true, 'Το may για άδεια είναι πιο τυπικό.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'can μπορώ, may ίσως / άδεια, should συμβουλή. Μετά: σκέτο ρήμα, χωρίς to και -s.', i: [
        ['He can _ very fast.', 'run', 'runs', 'to run'], ['You should _ more water.', 'drink', 'drinks', 'to drink'], ['_ I open the window, please?', 'May', 'Should to', 'Am'], ['You _ eat so many sweets.', 'shouldn’t', 'don’t should', 'not should'], ['Birds _ fly, but pigs can’t.', 'can', 'should', 'may not'], ['Take a coat. It _ rain.', 'may', 'cans', 'should to'], ['She _ play the piano very well.', 'can', 'cans', 'is can'], ['I _ swim: I never learned.', 'can’t', 'shouldn’t', 'may']] },
      { f: [3, 4], tip: 'nurse νοσοκόμος, hairdresser κομμωτής, mechanic μηχανικός αυτοκινήτων, lifeguard ναυαγοσώστης.', q: MEANS, i: [
        ['nurse', 'νοσοκόμος', 'γιατρός ζώων', 'δασκάλα'], ['lifeguard', 'ναυαγοσώστης', 'πυροσβέστης', 'φύλακας μουσείου'], ['car mechanic', 'μηχανικός αυτοκινήτων', 'οδηγός', 'αρχιτέκτονας'], ['ecologist', 'οικολόγος', 'οικονομολόγος', 'γεωλόγος'], ['creative', 'δημιουργικός', 'προσεκτικός', 'σοβαρός'], ['cheerful', 'χαρούμενος', 'ντροπαλός', 'κουρασμένος'], ['skill', 'δεξιότητα', 'μισθός', 'ωράριο']] }
    ] },
  { n: 17, title: 'What do they do? will και going to', short: 'Το μέλλον', when: 'will / going to', where: 'Lab', art: 'Next year',
    hook: 'Χτυπάει το κουδούνι. «I’ll open it!» ή «I’m going to open it»;',
    slides: [
      ['r', 'will + ρήμα', [['πρόβλεψη', 'It *will* rain.'], ['υπόσχεση', 'I *will* help you.'], ['προσφορά', 'I’*ll* carry your bag.'], ['απόφαση τώρα', 'I’*ll* have a juice.'], ['προειδοποίηση', 'You *will* fall!']], 'Άρνηση: *won’t* = will not.'],
      ['c', 'Απόφαση τώρα ή σχέδιο;', 'No bread? I’*ll* go and buy some!', 'I’m *going to* buy a bike. I have saved the money.', 'will: το αποφασίζω τώρα. going to: το είχα ήδη αποφασίσει.'],
      ['r', 'Λέξεις του μέλλοντος', [['tomorrow', 'αύριο'], ['next week', 'την άλλη εβδομάδα'], ['in two years', 'σε δύο χρόνια'], ['soon', 'σύντομα']], ''],
      ['r', 'Ασφάλεια στο εργαστήριο', [['Wear goggles.', 'Φόρα γυαλιά προστασίας.'], ['Keep your area clean.', 'Κράτα καθαρό τον χώρο.'], ['Do not touch the switches.', 'Μην πειράζεις τους διακόπτες.']], '']
    ],
    keys: ['will: πρόβλεψη, υπόσχεση, προσφορά, απόφαση της στιγμής.', 'going to: σχέδιο που το έχω ήδη αποφασίσει.', 'won’t = will not.'],
    quiz: [
      { k: 'gap', q: 'Don’t worry, I _ tell anyone.', a: 'won’t', o: ['don’t', 'am not'], why: 'Υπόσχεση για το μέλλον: won’t.' },
      { k: 'gap', q: 'We have the tickets. We are _ see the match.', a: 'going to', o: ['will', 'go to'], why: 'Σχέδιο ήδη αποφασισμένο: going to.' },
      ['Το τηλέφωνο χτυπάει. Τι λες;', 'I’ll answer it!', 'I’m going to answer it next year.', 'I answered it tomorrow.', 'Απόφαση της στιγμής: will.'],
      ['Τι σημαίνει «promise»;', 'υπόσχεση', 'προειδοποίηση', 'πρόβλεψη', 'promise = υπόσχομαι, υπόσχεση.'],
      ['Τι σημαίνει «goggles»;', 'γυαλιά προστασίας', 'γάντια', 'μάσκα', 'Προστατεύουν τα μάτια.'],
      { k: 'build', q: 'Φτιάξε: «Θα με βοηθήσεις αύριο;»', a: ['Will', 'you', 'help', 'me', 'tomorrow?'], why: 'Ερώτηση: Will + ποιος + ρήμα.' }
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'will + ρήμα: απόφαση της στιγμής, πρόβλεψη, υπόσχεση. am / is / are going to + ρήμα: σχέδιο.', i: [
        ['It’s cold. I _ close the window.', 'will', 'am', 'going to'], ['She has bought paint. She is _ paint her room.', 'going to', 'will', 'go to'], ['I think it _ snow tomorrow.', 'will', 'is', 'going'], ['_ you open the door, please?', 'Will', 'Are', 'Going'], ['He _ be late, I promise.', 'won’t', 'doesn’t', 'isn’t'], ['I _ going to study tonight.', 'am', 'will', 'do'], ['Watch out! You _ hurt yourself.', 'will', 'are', 'going'], ['They are going to _ a new house.', 'build', 'building', 'built']] },
      { f: [3, 4], tip: 'promise υπόσχεση, warning προειδοποίηση, goggles γυαλιά προστασίας, gloves γάντια.', q: MEANS, i: [
        ['warning', 'προειδοποίηση', 'συμβουλή μαγειρικής', 'πρόσκληση'], ['offer', 'προσφορά', 'απαίτηση', 'άρνηση'], ['prediction', 'πρόβλεψη', 'συνταγή', 'υπόσχεση'], ['gloves', 'γάντια', 'μπότες', 'κράνος'], ['safety rules', 'κανόνες ασφαλείας', 'ώρες εργασίας', 'ρούχα δουλειάς'], ['switch', 'διακόπτης', 'σωλήνας', 'καλώδιο'], ['accident', 'ατύχημα', 'πείραμα', 'εργαλείο']] }
    ] },
  { n: 18, title: 'What the future holds for you: συνέντευξη και προβλέψεις', short: 'Συνέντευξη', when: 'Προβλέψεις', where: 'Interview', art: 'Job profile',
    hook: 'Αν έπαιρνες συνέντευξη από έναν πυροσβέστη, τι θα ρωτούσες;',
    slides: [
      ['r', 'Κι άλλες δουλειές', [['firefighter', 'πυροσβέστης'], ['vet', 'κτηνίατρος'], ['architect', 'αρχιτέκτονας'], ['accountant', 'λογιστής'], ['cook / chef', 'μάγειρας / σεφ']], ''],
      ['r', 'Ερωτήσεις συνέντευξης', [['What is your job?', 'Τι δουλειά κάνετε;'], ['What is a typical day like?', 'Πώς είναι μια συνηθισμένη μέρα;'], ['What do you like about it?', 'Τι σας αρέσει;'], ['What is the hardest part?', 'Ποιο είναι το δυσκολότερο;']], ''],
      ['c', 'Προβλέπω', 'Maria loves drawing.', 'She *will probably* become an artist.', 'probably = μάλλον. Μπαίνει ανάμεσα στο will και το ρήμα.'],
      ['t', 'a ή an στη δουλειά', 'Με επαγγέλματα θέλουμε *a / an*: He is *a* vet. She is *an* architect.']
    ],
    keys: ['What do you do? = Τι δουλειά κάνεις;', 'will probably = μάλλον θα.', 'a vet, αλλά an architect, an accountant.'],
    quiz: [
      { k: 'gap', q: 'My mother is _ architect.', a: 'an', o: ['a', 'the a'], why: 'architect αρχίζει με φωνήεν.' },
      { k: 'gap', q: 'What _ you like about your job?', a: 'do', o: ['are', 'does'], why: 'Με you: do.' },
      { k: 'pair', q: 'Ποιος τι κάνει;', p: [['vet', 'φροντίζει ζώα'], ['firefighter', 'σβήνει φωτιές'], ['cook', 'ετοιμάζει φαγητό'], ['architect', 'σχεδιάζει κτίρια']], why: 'Κάθε δουλειά με το έργο της.' },
      ['Τι σημαίνει «probably»;', 'μάλλον', 'σίγουρα όχι', 'ποτέ', 'probably: πολύ πιθανό, όχι σίγουρο.'],
      ['Τι σημαίνει «accountant»;', 'λογιστής', 'δικηγόρος', 'ταχυδρόμος', 'Δουλεύει με αριθμούς και λογαριασμούς.'],
      ['«He loves animals, so he will probably be a vet.» είναι πρόβλεψη.', true, 'will probably = μάλλον θα.']
    ],
    d: [
      { f: [0, 1, 5], tip: 'a πριν από σύμφωνο, an πριν από φωνήεν. Ερώτηση: What do you…? What does he…? will probably = πρόβλεψη.', i: [
        ['He is _ actor.', 'an', 'a', 'some'], ['She is _ pilot.', 'a', 'an', 'any'], ['I am _ engineer.', 'an', 'a', 'the a'], ['What _ your father do?', 'does', 'do', 'is'], ['Where _ you work?', 'do', 'does', 'are'], ['He will probably _ a chef.', 'become', 'becomes', 'became'], ['What _ your job?', 'is', 'do', 'does']] },
      { f: [2, 3, 4], tip: 'vet κτηνίατρος, firefighter πυροσβέστης, architect αρχιτέκτονας, accountant λογιστής.', q: MEANS, i: [
        ['vet', 'κτηνίατρος', 'βετεράνος οδηγός', 'παιδίατρος'], ['firefighter', 'πυροσβέστης', 'αστυνομικός', 'ηλεκτρολόγος'], ['pilot', 'πιλότος', 'καπετάνιος πλοίου', 'μηχανοδηγός'], ['waiter', 'σερβιτόρος', 'μάγειρας', 'πωλητής'], ['farmer', 'γεωργός', 'ψαράς', 'κηπουρός μουσείου'], ['teacher', 'δάσκαλος', 'μαθητής', 'διευθυντής τράπεζας'], ['interview', 'συνέντευξη', 'διαγωνισμός', 'εκδρομή']] }
    ] }
] });
}
