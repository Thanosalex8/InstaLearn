/* ΣΤ’ Δημοτικού · Αγγλικά · Ενότητες 7-10. Ίδια μορφή με το st-agglika-1.js. */
{
const unit = u => { IL.unit('st-agglika-palio', u); IL.drill('st-agglika-palio', Object.fromEntries(u.chapters.map(c => [c.n, c.d]))); };
const MEANS = 'Τι σημαίνει «%»;';

unit({ id: 'u7', n: 7, title: 'Share your experiences', short: 'Εμπειρίες', color: 'saffron', chapters: [
  { n: 19, title: 'Famous record holders: Present Perfect', short: 'Ρεκόρ', when: 'Present Perfect', where: 'Olympics', art: 'New record',
    hook: 'Have you ever…; Τι έχεις κάνει που δεν το έχει κάνει κανείς στην τάξη;',
    slides: [
      ['t', 'Present Perfect', '*have / has + μετοχή*. Για κάτι που έγινε κάποτε, χωρίς να μας νοιάζει *πότε*: I *have visited* Olympia.'],
      ['r', 'Οι μορφές', [['I, you, we, they', '*have* seen'], ['he, she, it', '*has* seen'], ['άρνηση', 'I *haven’t* seen'], ['ερώτηση', '*Have* you *ever* seen…?']], 'ever = ποτέ (σε ερώτηση), never = ποτέ (δεν).'],
      ['r', 'Μετοχές', [['play', 'played'], ['win', 'won'], ['break', 'broken'], ['see', 'seen'], ['write', 'written'], ['swim', 'swum']], ''],
      ['c', 'Perfect ή Simple;', 'She *has won* a medal. (κάποτε)', 'She *won* a medal *in 2004*. (ξέρουμε πότε)', 'Με yesterday, last year, in 2004 βάζουμε Past Simple.']
    ],
    keys: ['have / has + μετοχή.', 'Δεν λέμε πότε. Αν πούμε πότε: Past Simple.', 'Have you ever…? – No, never.'],
    quiz: [
      { k: 'gap', q: 'He has _ a world record.', a: 'broken', o: ['broke', 'break'], why: 'Μετά το has θέλουμε μετοχή: broken.' },
      { k: 'gap', q: 'We _ to Olympia last year.', a: 'went', o: ['have gone', 'have went'], why: 'last year λέει πότε: Past Simple.' },
      { k: 'build', q: 'Φτιάξε: «Έχεις δει ποτέ μιούζικαλ;»', a: ['Have', 'you', 'ever', 'seen', 'a musical?'], why: 'Have + ποιος + ever + μετοχή.' },
      ['Τι σημαίνει «record holder»;', 'κάτοχος ρεκόρ', 'προπονητής', 'κριτής', 'hold = κρατώ.'],
      ['Ποιο είναι στυλ κολύμβησης;', 'butterfly', 'ramp', 'skewer', 'butterfly = πεταλούδα.'],
      ['Λέμε «She have finished».', false, 'Με she: has finished.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'have / has + μετοχή όταν δεν λέμε πότε. Με yesterday, last…, in 2004: Past Simple.', i: [
        ['I have _ that film.', 'seen', 'saw', 'see'], ['She _ visited Rome.', 'has', 'have', 'is'], ['They _ never won a race.', 'have', 'has', 'are'], ['Have you ever _ a horse?', 'ridden', 'rode', 'ride'], ['He _ a medal in 2004.', 'won', 'has won', 'has win'], ['Yesterday I _ pizza.', 'ate', 'have eaten', 'has eaten'], ['My dad has _ two books.', 'written', 'wrote', 'write'], ['_ he finished his homework?', 'Has', 'Have', 'Is'], ['We have _ in the sea.', 'swum', 'swam', 'swim']] },
      { f: [3, 4], tip: 'record ρεκόρ, champion πρωταθλητής, medal μετάλλιο. Στυλ: freestyle, backstroke, breaststroke, butterfly.', q: MEANS, i: [
        ['champion', 'πρωταθλητής', 'θεατής', 'διαιτητής'], ['medal', 'μετάλλιο', 'κύπελλο', 'σημαία'], ['relay race', 'σκυταλοδρομία', 'άλμα εις ύψος', 'μαραθώνιος'], ['freestyle', 'ελεύθερο', 'ύπτιο', 'πρόσθιο'], ['backstroke', 'ύπτιο', 'πεταλούδα', 'ελεύθερο'], ['win', 'κερδίζω', 'χάνω', 'προπονούμαι'], ['race', 'αγώνας δρόμου', 'ομάδα', 'στάδιο']] }
    ] },
  { n: 20, title: 'Top stories on the radio: Present Perfect Continuous, for και since', short: 'Νέα στο ραδιόφωνο', when: 'for / since', where: 'Radio', art: 'Since when?',
    hook: 'Πόση ώρα διαβάζεις; Από πότε μαθαίνεις αγγλικά;',
    slides: [
      ['t', 'have been + -ing', 'Κάτι που *άρχισε πριν και συνεχίζεται*, ή μόλις σταμάτησε: I *have been studying* for two hours.'],
      ['r', 'Οι μορφές', [['I, you, we, they', '*have been* playing'], ['he, she, it', '*has been* playing'], ['ερώτηση', '*How long have* you *been* playing?']], ''],
      ['c', 'for ή since', '*for* two years, *for* ten minutes: *πόσο καιρό*.', '*since* 2025, *since* Monday, *since* 9 o’clock: *από πότε*.', 'for + διάρκεια, since + σημείο στον χρόνο.'],
      ['t', 'Προσοχή', 'Το *have* (έχω) δεν παίρνει -ing: I *have had* this dog for a year.']
    ],
    keys: ['have / has been + -ing: ακόμη συνεχίζεται.', 'for = πόσο καιρό, since = από πότε.', 'How long have you been…?'],
    quiz: [
      { k: 'gap', q: 'I have been waiting _ an hour.', a: 'for', o: ['since', 'from'], why: 'an hour είναι διάρκεια.' },
      { k: 'gap', q: 'She has been singing _ 2024.', a: 'since', o: ['for', 'at'], why: '2024 είναι σημείο στον χρόνο.' },
      { k: 'sort', q: 'for ή since;', b: ['for', 'since'], i: [['three days', 0], ['Monday', 1], ['a long time', 0], ['Christmas', 1], ['five minutes', 0], ['8 o’clock', 1]], why: 'Διάρκεια με for, αρχή με since.' },
      { k: 'gap', q: 'It has been _ all day.', a: 'raining', o: ['rain', 'rained'], why: 'has been + -ing.' },
      ['Τι σημαίνει «How long…?»', 'Πόσο καιρό;', 'Πόσο μακριά;', 'Πόσο ψηλός;', 'Ρωτά για διάρκεια.'],
      ['Λέμε «since two weeks».', false, 'for two weeks.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'for + διάρκεια (two weeks), since + αρχή (Monday, 2024, 9 o’clock).', i: [
        ['I have lived here _ ten years.', 'for', 'since', 'ago'], ['He has been ill _ Tuesday.', 'since', 'for', 'during'], ['We haven’t met _ last summer.', 'since', 'for', 'from'], ['They have been playing _ two hours.', 'for', 'since', 'at'], ['She has had this bike _ May.', 'since', 'for', 'in'], ['I have known him _ a month.', 'for', 'since', 'before'], ['It has been snowing _ the morning.', 'since', 'for', 'of']] },
      { f: [3, 4], tip: 'have / has been + -ing. How long…? = πόσο καιρό;', i: [
        ['She has been _ for an hour.', 'reading', 'read', 'reads'], ['They _ been watching TV.', 'have', 'has', 'are'], ['He _ been running.', 'has', 'have', 'is'], ['How long have you been _ English?', 'learning', 'learn', 'learned'], ['I have _ cooking since noon.', 'been', 'be', 'being'], ['_ long have you been here?', 'How', 'What', 'When'], ['We have been _ to the radio.', 'listening', 'listen', 'listened']] }
    ] },
  { n: 21, title: 'Going for the gold: τα δικά μου ρεκόρ', short: 'Προσωπικό ρεκόρ', when: 'Achievements', where: 'Class', art: 'My best',
    hook: 'Πόσες λέξεις στα αγγλικά μπορείς να γράψεις σε ένα λεπτό;',
    slides: [
      ['t', 'Το δικό σου καλύτερο', 'Το σημαντικό δεν είναι να είσαι πρώτος στον κόσμο, αλλά να κάνεις το *personal best* σου.'],
      ['r', 'Μιλάω για επιτυχίες', [['I have read 10 books.', 'Έχω διαβάσει 10 βιβλία.'], ['I have done 20 push-ups.', 'Έχω κάνει 20 κάμψεις.'], ['I have never given up.', 'Ποτέ δεν τα παράτησα.']], ''],
      ['s', 'Το καλύτερο που έχω ποτέ…', [['It’s the best film', 'υπερθετικό'], ['I have', 'have'], ['ever', 'ποτέ'], ['seen.', 'μετοχή']], 'Υπερθετικό + Present Perfect με *ever*.'],
      ['t', 'Η αρχαία Ολυμπία', 'Οι Ολυμπιακοί Αγώνες ξεκίνησαν στην *Ολυμπία* το *776 π.Χ.* Οι σύγχρονοι γίνονται από το *1896*.']
    ],
    keys: ['personal best = η καλύτερη δική σου επίδοση.', 'the best … I have ever …', 'Ολυμπία 776 π.Χ., σύγχρονοι Αγώνες από το 1896.'],
    quiz: [
      { k: 'gap', q: 'It’s the funniest story I have _ heard.', a: 'ever', o: ['never', 'since'], why: 'Υπερθετικό + ever.' },
      { k: 'gap', q: 'The Olympic Games _ in Greece in 776 BC.', a: 'started', o: ['have started', 'start'], why: 'Ξέρουμε πότε: Past Simple.' },
      ['Τι σημαίνει «give up»;', 'τα παρατάω', 'χαρίζω', 'σηκώνω το χέρι', 'Never give up = μην τα παρατάς.'],
      ['Τι σημαίνει «achievement»;', 'επίτευγμα', 'προπόνηση', 'διαγωνισμός', 'Κάτι που κατάφερες.'],
      { k: 'build', q: 'Φτιάξε: «Είναι ο πιο ευγενικός άνθρωπος που έχω γνωρίσει.»', a: ['He’s', 'the kindest', 'person', 'I have', 'ever met.'], why: 'the + -est + I have ever + μετοχή.' },
      ['Οι σύγχρονοι Ολυμπιακοί Αγώνες ξεκίνησαν το 1896.', true, 'Οι πρώτοι έγιναν στην Αθήνα.']
    ],
    d: [
      { f: [0, 1, 4, 5], tip: 'the best / the -est … I have ever + μετοχή. Με χρονολογία: Past Simple. Ολυμπία 776 π.Χ., σύγχρονοι 1896.', i: [
        ['She’s the nicest girl I have ever _.', 'met', 'meet', 'meeting'], ['It’s the best cake I have _ eaten.', 'ever', 'never', 'yet not'], ['This is the _ song I have ever heard.', 'most beautiful', 'more beautiful', 'beautifuller'], ['The first modern Games _ in Athens.', 'were', 'have been', 'are'], ['Πού γεννήθηκαν οι Ολυμπιακοί Αγώνες;', 'στην Ολυμπία', 'στους Δελφούς', 'στη Σπάρτη'], ['Πότε άρχισαν οι αρχαίοι Αγώνες;', '776 π.Χ.', '1896', '490 π.Χ.'], ['I have never _ a medal.', 'won', 'win', 'winned']] },
      { f: [2, 3], tip: 'give up τα παρατάω, achievement επίτευγμα, try προσπαθώ, practise εξασκούμαι.', q: MEANS, i: [
        ['try', 'προσπαθώ', 'κουράζομαι', 'σταματώ'], ['practise', 'εξασκούμαι', 'ξεκουράζομαι', 'κερδίζω'], ['collect', 'συλλέγω', 'διορθώνω', 'πετάω'], ['witness', 'μάρτυρας', 'νικητής', 'αντίπαλος'], ['proud', 'περήφανος', 'θλιμμένος', 'αγχωμένος'], ['goal', 'στόχος', 'κανόνας', 'λάθος'], ['team', 'ομάδα', 'αγώνας', 'προπονητής']] }
    ] }
] });

unit({ id: 'u8', n: 8, title: 'Blow your own trumpet', short: 'Μουσική και χρήματα', color: 'plum', chapters: [
  { n: 22, title: 'Harmony, melody and rhythm: Conditional τύπου 1', short: 'Όργανα και φεστιβάλ', when: 'If… will…', where: 'Festival', art: 'Rock on',
    hook: 'If you practise, you will…; Συμπλήρωσε εσύ τη συνέχεια.',
    slides: [
      ['r', 'Όργανα σε ομάδες', [['wind (πνευστά)', 'flute, trumpet, clarinet, oboe'], ['string (έγχορδα)', 'violin, guitar'], ['percussion (κρουστά)', 'drums, tambourine']], ''],
      ['s', 'Αν συμβεί αυτό, θα γίνει εκείνο', [['If you like music,', 'if + Present Simple'], ['you will love', 'will + ρήμα'], ['this festival.', '']], 'Για κάτι *πιθανό* τώρα ή στο μέλλον.'],
      ['r', 'Και άλλα στο αποτέλεσμα', [['can', 'If you come, you *can* sing.'], ['must', 'If you are late, you *must* wait.'], ['προσταγή', 'If you like it, *buy* it.']], ''],
      ['t', 'Το κόμμα', 'Αν το *if* είναι πρώτο, βάζουμε κόμμα. Αν είναι δεύτερο, όχι: You will learn *if* you try.']
    ],
    keys: ['If + Present Simple, will + ρήμα.', 'Ποτέ will αμέσως μετά το if.', 'wind πνευστά, string έγχορδα, percussion κρουστά.'],
    quiz: [
      { k: 'gap', q: 'If it _, we will stay at home.', a: 'rains', o: ['will rain', 'rained'], why: 'Μετά το if: Present Simple.' },
      { k: 'gap', q: 'If you practise, you _ better.', a: 'will play', o: ['played', 'plays'], why: 'Στο αποτέλεσμα: will + ρήμα.' },
      { k: 'sort', q: 'Τι όργανο είναι;', b: ['Wind', 'String', 'Percussion'], i: [['flute', 0], ['violin', 1], ['drums', 2], ['trumpet', 0], ['guitar', 1], ['tambourine', 2]], why: 'Πνευστά φυσάς, έγχορδα έχουν χορδές, κρουστά χτυπάς.' },
      { k: 'build', q: 'Φτιάξε: «Αν πας, θα διασκεδάσεις.»', a: ['If', 'you go,', 'you', 'will have', 'fun.'], why: 'if + Present Simple, will + ρήμα.' },
      ['Τι σημαίνει «violin»;', 'βιολί', 'φλάουτο', 'τρομπέτα', 'violin = βιολί.'],
      ['«If I will see him, I tell him.» είναι σωστό.', false, 'If I see him, I will tell him.']
    ],
    d: [
      { f: [0, 1, 3, 5], tip: 'Conditional 1: If + Present Simple, will / can / must + ρήμα. Όχι will μετά το if.', i: [
        ['If you _ hungry, eat something.', 'are', 'will be', 'were'], ['If she calls, I _ you.', 'will tell', 'told', 'tells'], ['If we run, we _ the bus.', 'will catch', 'caught', 'catching'], ['If he _ hard, he will pass.', 'studies', 'will study', 'study'], ['You can come if you _.', 'want', 'will want', 'wanting'], ['If you _ the concert, you will enjoy it.', 'attend', 'will attend', 'attended'], ['I will be happy if they _ me.', 'invite', 'will invite', 'invited'], ['If it is sunny, we _ to the beach.', 'will go', 'went', 'going']] },
      { f: [2, 4], tip: 'wind: flute, trumpet, clarinet. string: violin, guitar. percussion: drums, tambourine.', i: [
        ['Το clarinet είναι:', 'wind', 'string', 'percussion'], ['Το cello είναι:', 'string', 'wind', 'percussion'], ['Το drum είναι:', 'percussion', 'wind', 'string'], ['Τι σημαίνει «flute»;', 'φλάουτο', 'βιολί', 'τύμπανο'], ['Τι σημαίνει «drums»;', 'τύμπανα', 'πλήκτρα', 'χορδές'], ['Τι σημαίνει «song»;', 'τραγούδι', 'χορός', 'σκηνή'], ['Η κιθάρα έχει χορδές.', true]] }
    ] },
  { n: 23, title: 'Feel the rhythm: Conditional τύπου 2 και χαρτζιλίκι', short: 'Αν ήμουν πλούσιος', when: 'If… would…', where: 'Dream', art: 'If only',
    hook: 'Αν κέρδιζες ένα εκατομμύριο, τι θα έκανες πρώτα;',
    slides: [
      ['s', 'Φαντασία', [['If I won a lot of money,', 'if + Past Simple'], ['I would buy', 'would + ρήμα'], ['a piano.', '']], 'Για κάτι *φανταστικό* ή πολύ απίθανο. Δεν μιλάμε για το παρελθόν!'],
      ['t', 'If I were you', 'Για συμβουλή: *If I were you, I would* save some money. Στον τύπο 2 προτιμάμε *were* και με το I.'],
      ['r', 'Χρήματα', [['pocket money', 'χαρτζιλίκι'], ['save', 'αποταμιεύω'], ['spend', 'ξοδεύω'], ['waste', 'σπαταλώ'], ['borrow / lend', 'δανείζομαι / δανείζω'], ['owe', 'χρωστάω']], ''],
      ['c', 'Τύπος 1 ή 2;', 'If I *have* time, I *will* help. (πιθανό)', 'If I *had* wings, I *would* fly. (φανταστικό)', '']
    ],
    keys: ['If + Past Simple, would + ρήμα: φανταστικό.', 'If I were you, I would…', 'borrow = παίρνω δανεικά, lend = δίνω δανεικά.'],
    quiz: [
      { k: 'gap', q: 'If I had a boat, I _ round the world.', a: 'would sail', o: ['will sail', 'sailed'], why: 'Φανταστικό: would + ρήμα.' },
      { k: 'gap', q: 'If I _ you, I would tell the truth.', a: 'were', o: ['am', 'will be'], why: 'Η φράση είναι If I were you.' },
      { k: 'bug', q: 'If she have money, she would travel.', bad: 'have', fix: 'had', why: 'Φανταστικό: μετά το if Past Simple.' },
      { k: 'pair', q: 'Ταίριαξε', p: [['save', 'αποταμιεύω'], ['spend', 'ξοδεύω'], ['borrow', 'δανείζομαι'], ['lend', 'δανείζω']], why: 'borrow παίρνεις, lend δίνεις.' },
      ['Τι σημαίνει «pocket money»;', 'χαρτζιλίκι', 'πορτοφόλι', 'ρέστα', 'Τα χρήματα της τσέπης.'],
      ['«If I were a bird, I would fly.» μιλάει για κάτι φανταστικό.', true, 'Δεν γίνεται να είμαι πουλί.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'Conditional 2: If + Past Simple (were), would + ρήμα. Όχι would μετά το if.', i: [
        ['If I _ rich, I would help people.', 'were', 'am', 'would be'], ['If he had a dog, he _ happy.', 'would be', 'will be', 'is'], ['If we _ near the sea, we would swim daily.', 'lived', 'live', 'would live'], ['I would buy it if I _ enough money.', 'had', 'have', 'would have'], ['If you could fly, where _ you go?', 'would', 'will', 'do'], ['If I were you, I _ study.', 'would', 'will', 'am'], ['She would call if she _ your number.', 'knew', 'knows', 'would know'], ['If there were no school, I _ my friends.', 'would miss', 'will miss', 'missed']] },
      { f: [3, 4], tip: 'save αποταμιεύω, spend ξοδεύω, waste σπαταλώ, borrow δανείζομαι, lend δανείζω, owe χρωστάω.', q: MEANS, i: [
        ['waste', 'σπαταλώ', 'μαζεύω', 'κερδίζω'], ['owe', 'χρωστάω', 'έχω δικό μου', 'πληρώνομαι'], ['earn', 'κερδίζω με δουλειά', 'χάνω', 'δανείζω'], ['wealthy', 'πλούσιος', 'φτωχός', 'τσιγκούνης'], ['allowance', 'τακτικό χαρτζιλίκι', 'λογαριασμός ρεύματος', 'δώρο γενεθλίων'], ['pay back', 'ξεπληρώνω', 'ξοδεύω', 'αγοράζω'], ['bill', 'λογαριασμός', 'νόμισμα', 'τράπεζα']] }
    ] },
  { n: 24, title: 'The problem page: ζητάω και δίνω συμβουλή', short: 'Συμβουλές', when: 'Advice', where: 'Magazine', art: 'Help me!',
    hook: 'Ο φίλος σου θέλει να μάθει κιθάρα αλλά δεν έχει δάσκαλο. Τι του λες;',
    slides: [
      ['r', 'Ζητάω συμβουλή', [['I have a problem.', 'Έχω ένα πρόβλημα.'], ['What could I do?', 'Τι θα μπορούσα να κάνω;'], ['What should I do?', 'Τι πρέπει να κάνω;']], ''],
      ['r', 'Δίνω συμβουλή', [['You should…', 'Καλό θα ήταν να…'], ['You could…', 'Θα μπορούσες να…'], ['Why don’t you…?', 'Γιατί δεν…;'], ['If I were you, I would…', 'Στη θέση σου θα…']], 'Όλα συνεχίζουν με *σκέτο ρήμα*.'],
      ['r', 'Το γράμμα', [['αρχή', 'Dear Maria,'], ['άνοιγμα', 'I hope I can help you.'], ['συμβουλή', 'You could…'], ['κλείσιμο', 'Keep in touch.'], ['υπογραφή', 'Yours, Sonia']], ''],
      ['t', 'Στα αλήθεια', 'Αν κάτι σε στενοχωρεί πολύ, *μίλα σε έναν μεγάλο* που εμπιστεύεσαι.']
    ],
    keys: ['You should / You could + ρήμα.', 'Why don’t you + ρήμα?', 'If I were you, I would + ρήμα.'],
    quiz: [
      { k: 'gap', q: 'Why don’t you _ a music teacher?', a: 'ask', o: ['to ask', 'asking'], why: 'Why don’t you + σκέτο ρήμα.' },
      { k: 'gap', q: 'You could _ to the cultural centre.', a: 'go', o: ['going', 'to go'], why: 'could + σκέτο ρήμα.' },
      { k: 'build', q: 'Φτιάξε: «Στη θέση σου θα εξασκούμουν.»', a: ['If', 'I were', 'you,', 'I would', 'practise.'], why: 'If I were you, I would…' },
      ['Τι σημαίνει «advice»;', 'συμβουλή', 'διαφήμιση', 'περιπέτεια', 'advice δεν παίρνει -s.'],
      ['Πώς αρχίζει το γράμμα συμβουλής;', 'Dear Maria,', 'Yours, Maria', 'Keep in touch', 'Πρώτα ο χαιρετισμός.'],
      ['Λέμε «an advice».', false, 'Το advice δεν μετριέται: some advice ή a piece of advice.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'should / could / Why don’t you / I would + σκέτο ρήμα. advice δεν μετριέται.', i: [
        ['You should _ to your parents.', 'talk', 'to talk', 'talking'], ['Why don’t you _ a club?', 'join', 'joining', 'joined'], ['If I were you, I would _ harder.', 'practise', 'practising', 'practised'], ['You could _ an advert.', 'write', 'writing', 'wrote'], ['What should I _?', 'do', 'doing', 'did'], ['Can you give me _ advice?', 'some', 'an', 'many'], ['_ don’t you call her?', 'Why', 'What', 'Who']] },
      { f: [3, 4], tip: 'advice συμβουλή, problem πρόβλημα. Γράμμα: Dear…, συμβουλή, Yours.', i: [
        ['Τι σημαίνει «village»;', 'χωριό', 'πόλη', 'γειτονιά με πολυκατοικίες'], ['Τι σημαίνει «remote»;', 'απομακρυσμένος', 'κοντινός', 'πολυσύχναστος'], ['Τι σημαίνει «worried»;', 'ανήσυχος', 'ήρεμος', 'πεινασμένος'], ['Τι σημαίνει «learn»;', 'μαθαίνω', 'διδάσκω', 'ξεχνώ'], ['Πώς τελειώνει ένα φιλικό γράμμα;', 'Yours,', 'Dear,', 'Hello,'], ['«Keep in touch» σημαίνει «να μιλάμε».', true], ['Τι σημαίνει «neighbour»;', 'γείτονας', 'ξάδελφος', 'συμμαθητής']] }
    ] }
] });

unit({ id: 'u9', n: 9, title: 'Earth Day everyday', short: 'Ο πλανήτης', color: 'pine', chapters: [
  { n: 25, title: 'An Earth Day story: Past Perfect', short: 'Αστερίες στην άμμο', when: 'Past Perfect', where: 'Beach', art: 'One starfish',
    hook: 'Χιλιάδες αστερίες στην άμμο και ένα παιδί. Αξίζει να προσπαθήσει;',
    slides: [
      ['t', 'Η ιστορία', 'Ένα παιδί ρίχνει πίσω στη θάλασσα έναν-έναν τους αστερίες. Δεν μπορεί να τους σώσει όλους, αλλά *για τον καθένα που σώζει, κάνει τη διαφορά*.'],
      ['t', 'Past Perfect', '*had + μετοχή*: κάτι που έγινε *πριν* από κάτι άλλο στο παρελθόν.'],
      ['c', 'Ποιο έγινε πρώτο;', 'The sea *had washed up* starfish (πρώτο)', 'before the man *arrived*. (δεύτερο)', 'Το πιο παλιό μπαίνει σε Past Perfect.'],
      ['r', 'Οι μορφές', [['κατάφαση', 'She *had left*.'], ['άρνηση', 'She *hadn’t left*.'], ['ερώτηση', '*Had* she *left*?']], 'Το had είναι ίδιο για όλα τα πρόσωπα.']
    ],
    keys: ['had + μετοχή.', 'Δείχνει ό,τι έγινε πρώτο από δύο παλιά γεγονότα.', 'Μικρές πράξεις κάνουν διαφορά.'],
    quiz: [
      { k: 'gap', q: 'When we arrived, the train had _.', a: 'left', o: ['leave', 'leaving'], why: 'had + μετοχή: left.' },
      { k: 'gap', q: 'I was hungry because I _ not eaten.', a: 'had', o: ['have', 'was'], why: 'Πριν πεινάσω: had + μετοχή.' },
      ['«She had cooked dinner before he came.» Τι έγινε πρώτα;', 'Μαγείρεψε', 'Ήρθε εκείνος', 'Έγιναν μαζί', 'Το had cooked δείχνει το πρώτο.'],
      ['Τι σημαίνει «starfish»;', 'αστερίας', 'δελφίνι', 'αχινός', 'star = αστέρι, fish = ψάρι.'],
      ['Τι σημαίνει «pollution»;', 'ρύπανση', 'ανακύκλωση', 'προστασία', 'pollute = ρυπαίνω.'],
      { k: 'build', q: 'Φτιάξε: «Δεν είχα δει ποτέ αστερία.»', a: ['I', 'had', 'never', 'seen', 'a starfish.'], why: 'had + never + μετοχή.' }
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'Past Perfect: had + μετοχή, για ό,τι έγινε πριν από άλλο παλιό γεγονός.', i: [
        ['The film had _ when I got there.', 'started', 'start', 'starting'], ['He had already _ his homework.', 'done', 'did', 'do'], ['They were tired because they had _ all day.', 'walked', 'walk', 'walking'], ['She _ gone before I called.', 'had', 'has', 'was'], ['I didn’t know him: I had never _ him.', 'seen', 'saw', 'see'], ['_ you finished before the bell rang?', 'Had', 'Have', 'Were'], ['«The birds had flown away before we came.» Τι έγινε πρώτα;', 'Έφυγαν τα πουλιά', 'Ήρθαμε', 'Έγιναν μαζί'], ['The ground was wet because it _ rained.', 'had', 'has', 'is']] },
      { f: [3, 4], tip: 'pollution ρύπανση, waste απόβλητα, protect προστατεύω, shore ακτή, tide παλίρροια.', q: MEANS, i: [
        ['protect', 'προστατεύω', 'ρυπαίνω', 'καταστρέφω'], ['waste', 'απόβλητα', 'νερό', 'καύσιμα'], ['environment', 'περιβάλλον', 'εργοστάσιο', 'καιρός'], ['shore', 'ακτή', 'βυθός', 'κύμα'], ['extinct', 'εξαφανισμένος', 'σπάνιος αλλά ζωντανός', 'επικίνδυνος'], ['litter', 'σκουπίδια πεταμένα', 'λίτρο', 'γράμμα'], ['save', 'σώζω', 'πετάω', 'μολύνω']] }
    ] },
  { n: 26, title: 'Save the endangered species: αιτία και αποτέλεσμα', short: 'Ζώα σε κίνδυνο', when: 'because / so', where: 'Zakynthos', art: 'Save them',
    hook: 'Γιατί ένα χελωνάκι μόλις γεννηθεί μπορεί να πάρει τον λάθος δρόμο;',
    slides: [
      ['t', 'Δύο κάτοικοι της Ελλάδας', 'Η χελώνα *Caretta caretta* γεννά στην άμμο, π.χ. στη Ζάκυνθο. Η μεσογειακή φώκια *Monachus monachus* ζει σε καθαρές θάλασσες. Κινδυνεύουν και οι δύο.'],
      ['r', 'Αποτέλεσμα', [['so', 'έτσι, γι’ αυτό'], ['as a result', 'ως αποτέλεσμα']], 'The lights are bright, *so* the baby turtles get lost.'],
      ['r', 'Αιτία', [['because / as + πρόταση', 'because there are lights'], ['because of + ουσιαστικό', 'because of the lights']], ''],
      ['r', 'Λέξεις για τα ζώα', [['endangered species', 'είδη σε κίνδυνο'], ['habitat', 'φυσικός χώρος ζωής'], ['lay eggs', 'γεννάω αυγά'], ['seal', 'φώκια']], '']
    ],
    keys: ['so / as a result δείχνουν αποτέλεσμα.', 'because / as + πρόταση, because of + ουσιαστικό.', 'habitat = το σπίτι του ζώου στη φύση.'],
    quiz: [
      { k: 'gap', q: 'Seals are in danger because _ pollution.', a: 'of', o: ['for', 'to'], why: 'pollution είναι ουσιαστικό: because of.' },
      { k: 'gap', q: 'The water was dirty, _ the fish died.', a: 'so', o: ['because', 'because of'], why: 'Ακολουθεί το αποτέλεσμα.' },
      { k: 'sort', q: 'Αιτία ή αποτέλεσμα;', b: ['because / because of', 'so'], i: [['… the hotel lights', 0], ['… the turtle got lost', 1], ['… people hunt them', 0], ['… there are few seals now', 1], ['… tourism', 0], ['… we must help', 1]], why: 'Με so λέμε τι έγινε, με because γιατί.' },
      ['Τι σημαίνει «habitat»;', 'φυσικός χώρος ζωής', 'συνήθεια', 'κλουβί', 'Όχι habit (συνήθεια).'],
      ['Τι σημαίνει «seal»;', 'φώκια', 'χελώνα', 'γλάρος', 'seal = φώκια.'],
      ['Οι χελώνες Caretta caretta γεννούν τα αυγά τους στην άμμο.', true, 'Γι’ αυτό δεν πειράζουμε τις παραλίες ωοτοκίας.']
    ],
    d: [
      { f: [0, 1, 2], tip: 'so / as a result: αποτέλεσμα. because / as + πρόταση, because of + ουσιαστικό.', i: [
        ['We stayed in _ the rain.', 'because of', 'because', 'so'], ['I wore a coat _ it was cold.', 'because', 'because of', 'so'], ['It was late, _ we went home.', 'so', 'because', 'of'], ['He failed _ he didn’t study.', 'as', 'so', 'because of'], ['Trees die because _ acid rain.', 'of', 'so', 'as'], ['The road was closed; as a _, we were late.', 'result', 'reason', 'so'], ['She is happy _ she won.', 'because', 'so', 'because of']] },
      { f: [3, 4, 5], tip: 'habitat χώρος ζωής, seal φώκια, turtle χελώνα, wolf λύκος, bear αρκούδα.', i: [
        ['Τι σημαίνει «turtle»;', 'χελώνα', 'φώκια', 'βάτραχος'], ['Τι σημαίνει «wolf»;', 'λύκος', 'αλεπού', 'τσακάλι'], ['Τι σημαίνει «bear»;', 'αρκούδα', 'ελάφι', 'κάπρος'], ['Τι σημαίνει «endangered»;', 'που κινδυνεύει', 'επικίνδυνος', 'εξημερωμένος'], ['Τι σημαίνει «lay eggs»;', 'γεννάω αυγά', 'τρώω αυγά', 'ψάχνω αυγά'], ['Η μεσογειακή φώκια χρειάζεται καθαρή θάλασσα.', true], ['Τα φώτα κοντά στην παραλία μπερδεύουν τα χελωνάκια.', true]] }
    ] },
  { n: 27, title: 'The Awful 5: οι ρύποι του αέρα', short: 'Πέντε ρύποι', when: 'Ρύπανση', where: 'City', art: 'Clean air',
    hook: 'Πέντε «κακοί» μπαίνουν στον αέρα που αναπνέεις. Τους ξέρεις;',
    slides: [
      ['r', 'Η συμμορία των πέντε', [['carbon monoxide', 'μονοξείδιο του άνθρακα'], ['sulphur dioxide', 'διοξείδιο του θείου'], ['carbon dioxide', 'διοξείδιο του άνθρακα'], ['bad ozone', 'το «κακό» όζον κοντά στη γη'], ['toxins', 'τοξικές ουσίες']], ''],
      ['r', 'Τι κάνουν', [['carbon monoxide', 'headaches, πονοκέφαλο'], ['sulphur dioxide', 'acid rain, όξινη βροχή'], ['carbon dioxide', 'warms up the Earth'], ['ozone', 'smog, νέφος'], ['toxins', 'diseases, ασθένειες']], ''],
      ['r', 'Από πού βγαίνουν', [['cars and trucks', 'αυτοκίνητα, φορτηγά'], ['chimneys', 'καμινάδες'], ['power plants', 'εργοστάσια ρεύματος'], ['factories', 'εργοστάσια']], ''],
      ['t', 'Τι κάνω εγώ', '*Walk or ride a bike. Switch off the lights. Plant a tree. Recycle.*']
    ],
    keys: ['carbon dioxide ζεσταίνει τη Γη.', 'sulphur dioxide φέρνει όξινη βροχή.', 'Με τα πόδια, σβηστά φώτα, ανακύκλωση.'],
    quiz: [
      ['Ποιος ρύπος φέρνει όξινη βροχή;', 'sulphur dioxide', 'carbon monoxide', 'oxygen', 'Ενώνεται με το νερό στον ουρανό και γίνεται acid rain.'],
      ['Ποιο αέριο ζεσταίνει τη Γη;', 'carbon dioxide', 'oxygen', 'nitrogen', 'Κρατά τη ζέστη στην ατμόσφαιρα.'],
      { k: 'gap', q: '_ off the lights when you leave.', a: 'Switch', o: ['Switches', 'Switching'], why: 'Προσταγή: σκέτο ρήμα.' },
      ['Τι σημαίνει «chimney»;', 'καμινάδα', 'εργοστάσιο', 'αποχέτευση', 'Από εκεί βγαίνει ο καπνός.'],
      { k: 'pair', q: 'Ταίριαξε', p: [['smog', 'νέφος'], ['acid rain', 'όξινη βροχή'], ['disease', 'ασθένεια'], ['headache', 'πονοκέφαλος']], why: 'Τα αποτελέσματα της ρύπανσης.' },
      ['Το carbon monoxide το βλέπεις και το μυρίζεις εύκολα.', false, 'Δεν φαίνεται και δεν μυρίζει, γι’ αυτό είναι ύπουλο.']
    ],
    d: [
      { f: [0, 1, 5], tip: 'sulphur dioxide → acid rain. carbon dioxide → ζεσταίνει τη Γη. carbon monoxide → αόρατο, φέρνει πονοκέφαλο.', i: [
        ['Το acid rain σημαίνει:', 'όξινη βροχή', 'νέφος', 'καταιγίδα'], ['Το smog είναι:', 'βρόμικη θολούρα στον αέρα', 'καθαρή ομίχλη βουνού', 'δυνατή βροχή'], ['Το carbon monoxide φέρνει:', 'headache', 'toothache', 'sunburn'], ['Τα αυτοκίνητα ρυπαίνουν τον αέρα.', true], ['Το οξυγόνο είναι ένας από τους Awful 5.', false], ['Το carbon monoxide δεν μυρίζει.', true], ['Τα toxins είναι:', 'δηλητήρια', 'βιταμίνες', 'καύσιμα']] },
      { f: [2, 3, 4], tip: 'switch off σβήνω, plant φυτεύω, recycle ανακυκλώνω, chimney καμινάδα, factory εργοστάσιο.', i: [
        ['_ a tree.', 'Plant', 'Planting', 'Plants'], ['_ paper and glass.', 'Recycle', 'Recycling', 'Recycles'], ['Τι σημαίνει «factory»;', 'εργοστάσιο', 'καμινάδα', 'αγρόκτημα'], ['Τι σημαίνει «recycle»;', 'ανακυκλώνω', 'κάνω ποδήλατο', 'πετάω'], ['Τι σημαίνει «switch off»;', 'σβήνω', 'ανάβω', 'αλλάζω'], ['Τι σημαίνει «breathe»;', 'αναπνέω', 'βήχω', 'μυρίζω'], ['Τι σημαίνει «air»;', 'αέρας', 'αυτί', 'έδαφος']] }
    ] }
] });

unit({ id: 'u10', n: 10, title: 'Time for fun', short: 'Ταινίες και βιβλία', color: 'sea', chapters: [
  { n: 28, title: 'The faces of a super spy: Passive στον Present Simple', short: 'Κατάσκοποι και βιβλία', when: 'Passive', where: 'Library', art: 'Top secret',
    hook: '«Smoking is forbidden.» Ποιος το απαγορεύει; Και έχει σημασία;',
    slides: [
      ['c', 'Ενεργητική και παθητική', 'Charlie Higson *writes* the books.', 'The books *are written by* Charlie Higson.', 'Στην παθητική πρώτο μπαίνει αυτό που παθαίνει την πράξη.'],
      ['r', 'am / is / are + μετοχή', [['The film', '*is shown* at 8.'], ['Tickets', '*are sold* here.'], ['I', '*am invited*.']], '*by* + ποιος το κάνει, μόνο όταν θέλουμε να το πούμε.'],
      ['r', 'Σε πινακίδες', [['Smoking is forbidden.', 'Απαγορεύεται το κάπνισμα.'], ['English is spoken here.', 'Μιλάμε αγγλικά.'], ['Photos are not allowed.', 'Όχι φωτογραφίες.']], ''],
      ['t', 'James Bond', 'Ο διάσημος κατάσκοπος *007* δημιουργήθηκε από τον συγγραφέα *Ian Fleming*. Αργότερα γράφτηκαν βιβλία και για τα *μαθητικά του χρόνια*.']
    ],
    keys: ['am / is / are + μετοχή.', 'by δείχνει ποιος το κάνει.', 'is forbidden = απαγορεύεται.'],
    quiz: [
      { k: 'gap', q: 'This book is _ by a Greek writer.', a: 'written', o: ['wrote', 'write'], why: 'is + μετοχή: written.' },
      { k: 'gap', q: 'Tickets _ sold online.', a: 'are', o: ['is', 'do'], why: 'Tickets = πολλά: are.' },
      { k: 'build', q: 'Γύρισέ το: «People love this film.»', a: ['This film', 'is', 'loved', 'by', 'people.'], why: 'is + loved + by.' },
      ['Τι σημαίνει «forbidden»;', 'απαγορευμένο', 'ξεχασμένο', 'δωρεάν', 'forbid = απαγορεύω.'],
      ['Τι σημαίνει «spy»;', 'κατάσκοπος', 'αστυνομικός', 'κλέφτης', 'James Bond: ο πιο γνωστός spy του σινεμά.'],
      ['Ο James Bond δημιουργήθηκε από τον Ian Fleming.', true, 'Ο Fleming έγραψε τα πρώτα βιβλία με τον 007.']
    ],
    d: [
      { f: [0, 1, 2], tip: 'Passive, Present Simple: am / is / are + μετοχή (+ by ποιος).', i: [
        ['The room is _ every day.', 'cleaned', 'clean', 'cleaning'], ['Milk _ sold in cartons.', 'is', 'are', 'does'], ['These cars are _ in Japan.', 'made', 'make', 'making'], ['I _ called Nick.', 'am', 'is', 'do'], ['The films are _ by him.', 'directed', 'direct', 'directs'], ['English is _ all over the world.', 'spoken', 'spoke', 'speak'], ['Lunch is _ at 2.', 'served', 'serve', 'serves'], ['The windows _ washed on Fridays.', 'are', 'is', 'am']] },
      { f: [3, 4, 5], tip: 'forbidden απαγορευμένο, allowed επιτρεπτό, spy κατάσκοπος, writer συγγραφέας.', i: [
        ['Τι σημαίνει «writer»;', 'συγγραφέας', 'αναγνώστης', 'εικονογράφος'], ['Τι σημαίνει «novel»;', 'μυθιστόρημα', 'ποίημα', 'περιοδικό'], ['Τι σημαίνει «allowed»;', 'επιτρέπεται', 'απαγορεύεται', 'χάθηκε'], ['Τι σημαίνει «mission»;', 'αποστολή', 'μυστικό', 'μεταμφίεση'], ['Τι σημαίνει «character» σε βιβλίο;', 'ήρωας της ιστορίας', 'κεφάλαιο', 'εξώφυλλο'], ['Ο 007 είναι ο James Bond.', true], ['Τι σημαίνει «sold out»;', 'εξαντλήθηκε', 'σε έκπτωση', 'ανοιχτό']] }
    ] },
  { n: 29, title: 'The film festival: προτάσεις, και -ing ή -ed', short: 'Πάμε σινεμά;', when: '-ing / -ed', where: 'Cinema', art: 'Movie night',
    hook: 'Η ταινία είναι boring ή εσύ είσαι bored;',
    slides: [
      ['c', 'Το πράγμα ή το πώς νιώθω', 'The film is *boring*, *exciting*, *interesting*. (η ταινία)', 'I am *bored*, *excited*, *interested*. (εγώ)', '*-ing*: τι προκαλεί το συναίσθημα. *-ed*: ποιος το νιώθει.'],
      ['r', 'Θέλω να δω ταινία', [['I’d like to see a film.', 'Θα ήθελα'], ['I feel like seeing a film.', 'Έχω όρεξη'], ['I’m in the mood for a film.', 'Έχω διάθεση'], ['I wouldn’t mind seeing it.', 'Δεν θα με πείραζε']], ''],
      ['r', 'Απαντάω', [['Good idea!', 'Καλή ιδέα!'], ['How about a comedy?', 'Τι θα έλεγες για κωμωδία;'], ['Sorry, I can’t.', 'Δεν μπορώ.']], ''],
      ['r', 'Είδη ταινιών', [['comedy', 'κωμωδία'], ['thriller', 'θρίλερ αγωνίας'], ['horror', 'τρόμου'], ['sci-fi', 'επιστημονικής φαντασίας'], ['cartoon', 'κινούμενα σχέδια']], '']
    ],
    keys: ['-ing για το πράγμα, -ed για το πώς νιώθω.', 'I’d like to see… / I feel like seeing…', 'interested in = με ενδιαφέρει.'],
    quiz: [
      { k: 'gap', q: 'The lesson was long. I was _.', a: 'bored', o: ['boring', 'bore'], why: 'Πώς ένιωσα: -ed.' },
      { k: 'gap', q: 'What an _ match!', a: 'exciting', o: ['excited', 'excite'], why: 'Το ματς προκαλεί τον ενθουσιασμό: -ing.' },
      { k: 'gap', q: 'I feel like _ a film.', a: 'seeing', o: ['see', 'to see'], why: 'feel like + -ing.' },
      ['Τι σημαίνει «I’m frightened.»;', 'Φοβάμαι.', 'Είμαι τρομακτικός.', 'Βαριέμαι.', '-ed: το νιώθω εγώ.'],
      { k: 'pair', q: 'Είδη ταινιών', p: [['comedy', 'κωμωδία'], ['horror', 'τρόμου'], ['cartoon', 'κινούμενα σχέδια'], ['adventure', 'περιπέτεια']], why: 'Τα είδη που θα συναντήσεις στο πρόγραμμα.' },
      ['«I’m interesting in space.» είναι σωστό.', false, 'I’m interested in space.']
    ],
    d: [
      { f: [0, 1, 3, 5], tip: '-ing: αυτό που προκαλεί το συναίσθημα (a boring film). -ed: αυτός που το νιώθει (I am bored).', i: [
        ['I’m _ in dinosaurs.', 'interested', 'interesting', 'interest'], ['This book is really _.', 'interesting', 'interested', 'interest'], ['The children were _ about the trip.', 'excited', 'exciting', 'excite'], ['That was a _ story, I cried.', 'moving', 'moved', 'move'], ['We were _ by the news.', 'surprised', 'surprising', 'surprise'], ['The film was so _ that I slept.', 'boring', 'bored', 'bore'], ['I was _ of the ghost.', 'frightened', 'frightening', 'fright'], ['What _ news!', 'surprising', 'surprised', 'surprise']] },
      { f: [2, 4], tip: 'I feel like seeing, I’d like to see, How about a…? comedy, horror, adventure, cartoon.', i: [
        ['I’d like _ a comedy.', 'to see', 'seeing', 'see'], ['I wouldn’t mind _ it again.', 'watching', 'to watch', 'watch'], ['How about _ to the cinema?', 'going', 'go', 'to go'], ['I feel like _ popcorn.', 'eating', 'eat', 'to eat'], ['Τι σημαίνει «thriller»;', 'ταινία αγωνίας', 'κωμωδία', 'μιούζικαλ'], ['Τι σημαίνει «ticket office»;', 'εκδοτήριο', 'αίθουσα', 'οθόνη'], ['Τι σημαίνει «screen»;', 'οθόνη', 'κουρτίνα', 'θέση']] }
    ] },
  { n: 30, title: 'A film review: γράφω κριτική', short: 'Κριτική ταινίας', when: 'Review', where: 'School magazine', art: 'Five stars',
    hook: 'Είδες μια ταινία και την λάτρεψες. Πώς θα πείσεις τους άλλους χωρίς να πεις το τέλος;',
    slides: [
      ['r', 'Τα μέρη της κριτικής', [['Τι είναι', 'It’s a comedy.'], ['Ποιος παίζει', '… is starring in it.'], ['Πού και πότε', 'It’s set in London.'], ['Υπόθεση', 'It’s about a boy who…'], ['Γνώμη', 'I loved it because…']], ''],
      ['c', 'who και which', 'It’s about a girl *who* can fly. (άνθρωπος)', 'It’s about a ship *which* travels in time. (πράγμα)', ''],
      ['r', 'Τι είπαν οι κριτικοί', [['They got great reviews.', 'πολύ καλές κριτικές'], ['The critics raved about it.', 'την αποθέωσαν'], ['The critics panned it.', 'την «έθαψαν»'], ['poor reviews', 'κακές κριτικές']], ''],
      ['t', 'Χωρίς spoiler', 'Πες αρκετά για να θέλει ο άλλος να τη δει, αλλά *μην πεις το τέλος*.']
    ],
    keys: ['It’s set in… = διαδραματίζεται σε…', 'It’s about someone who…', 'who για ανθρώπους, which για πράγματα.'],
    quiz: [
      { k: 'gap', q: 'The story is set _ New York.', a: 'in', o: ['on', 'at'], why: 'is set in + τόπο.' },
      { k: 'gap', q: 'It’s about a boy _ talks to animals.', a: 'who', o: ['which', 'where'], why: 'Για άνθρωπο: who.' },
      { k: 'build', q: 'Φτιάξε: «Είναι για ένα κορίτσι που μπορεί να πετάει.»', a: ['It’s about', 'a girl', 'who', 'can', 'fly.'], why: 'It’s about + ποιον + who.' },
      ['Τι σημαίνει «The critics panned it.»;', 'Οι κριτικοί την έκριναν πολύ άσχημα.', 'Οι κριτικοί την βράβευσαν.', 'Οι κριτικοί δεν την είδαν.', 'pan = «θάβω».'],
      ['Τι σημαίνει «review»;', 'κριτική', 'σενάριο', 'αφίσα', 'review: η γνώμη για ταινία ή βιβλίο.'],
      ['Σε μια καλή κριτική λέμε όλο το τέλος της ταινίας.', false, 'Όχι spoiler!']
    ],
    d: [
      { f: [0, 1, 2], tip: 'It’s set in + τόπο / εποχή. It’s about + ποιον + who (άνθρωπος) ή which (πράγμα).', i: [
        ['It’s set _ the future.', 'in', 'on', 'of'], ['It’s about a dog _ saves people.', 'which', 'where', 'whose'], ['The man _ wrote it is English.', 'who', 'which', 'where'], ['The city _ is in the film is Rome.', 'which', 'who', 'when'], ['It takes place _ a ship.', 'on', 'of', 'to'], ['It’s _ two friends.', 'about', 'for to', 'set'], ['My favourite actor is starring _ it.', 'in', 'at', 'to']] },
      { f: [3, 4, 5], tip: 'review κριτική, plot υπόθεση, actor ηθοποιός, great reviews καλές κριτικές.', i: [
        ['Τι σημαίνει «plot»;', 'υπόθεση του έργου', 'αφίσα', 'μουσική'], ['Τι σημαίνει «director»;', 'σκηνοθέτης', 'ηθοποιός', 'θεατής'], ['Τι σημαίνει «award»;', 'βραβείο', 'εισιτήριο', 'σκηνή'], ['Τι σημαίνει «hero»;', 'ήρωας', 'κακός', 'κομπάρσος'], ['Τι σημαίνει «The ending»;', 'το τέλος', 'η αρχή', 'οι τίτλοι'], ['«great reviews» σημαίνει πολύ καλές κριτικές.', true], ['Το «spoiler» χαλάει την έκπληξη.', true]] }
    ] }
] });
}
