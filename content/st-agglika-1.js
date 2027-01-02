/* ΣΤ’ Δημοτικού · Αγγλικά · Ενότητες 1-3. Ένα κεφάλαιο για κάθε μάθημα του σχολικού Βιβλίου Μαθητή.
   Κείμενα, παραδείγματα και ασκήσεις είναι πρωτότυπα. Το d έχει τις ομάδες με τις παρόμοιες ασκήσεις (εξάσκηση μετά από λάθος). */
{
const unit = u => { IL.unit('st-agglika-palio', u); IL.drill('st-agglika-palio', Object.fromEntries(u.chapters.map(c => [c.n, c.d]))); };
const MEANS = 'Τι σημαίνει «%»;', SAY = 'Πώς λέμε «%» στα αγγλικά;';

unit({ id: 'u1', n: 1, title: 'Our multicultural class', short: 'Η τάξη μας', color: 'sea', chapters: [
  { n: 1, title: 'Meeting the newcomers: συνήθειες με Present Simple', short: 'Νέοι συμμαθητές', when: 'Present Simple', where: 'School', art: 'Hello friends',
    hook: 'Ήρθε νέο παιδί στην τάξη. Πώς θα του πεις τι κάνεις κάθε μέρα;',
    slides: [
      ['r', 'Χώρα και εθνικότητα', [['Greece', 'Greek'], ['Albania', 'Albanian'], ['Georgia', 'Georgian'], ['Ukraine', 'Ukrainian'], ['France', 'French']], 'Χώρες και εθνικότητες γράφονται πάντα με *κεφαλαίο*.'],
      ['t', 'Present Simple', 'Τον χρησιμοποιούμε για ό,τι γίνεται *συχνά* ή *ισχύει γενικά*: I live in Patras. We have English on Monday.'],
      ['r', 'He, she, it: βάλε s', [['I play', 'she play*s*'], ['I watch', 'he watch*es*'], ['I go', 'he go*es*'], ['I study', 'she stud*ies*']], 'Στην άρνηση: *he doesn’t play*. Στην ερώτηση: *Does he play?*'],
      ['s', 'Πόσο συχνά;', [['My brother', 'ποιος'], ['often', 'πόσο συχνά'], ['walks', 'ρήμα'], ['to school.', 'πού']], 'Το *always, usually, often, sometimes, never* μπαίνει πριν από το ρήμα, αλλά μετά το *to be*: He is *always* early.']
    ],
    keys: ['Present Simple: συνήθειες και γενικές αλήθειες.', 'Με he, she, it το ρήμα παίρνει -s ή -es.', 'always, often, never: πριν το ρήμα, μετά το to be.'],
    quiz: [
      { k: 'gap', q: 'Maria _ to school by bus.', a: 'goes', o: ['go', 'going'], why: 'Maria = she, άρα goes.' },
      { k: 'gap', q: '_ your friend speak English?', a: 'Does', o: ['Do', 'Is'], why: 'Your friend = he ή she, άρα η ερώτηση αρχίζει με Does.' },
      { k: 'build', q: 'Φτιάξε: «Έχω πάντα μαθηματικά τη Δευτέρα.»', a: ['I', 'always', 'have', 'maths', 'on Monday.'], why: 'Το always μπαίνει πριν από το ρήμα.' },
      ['Ποια είναι η εθνικότητα κάποιου από την Albania;', 'Albanian', 'Albanish', 'Albanese', 'Albania → Albanian.'],
      ['Τι σημαίνει «mountain»;', 'βουνό', 'πεδιάδα', 'ποτάμι', 'Mountain είναι το βουνό, plain η πεδιάδα.'],
      ['Η πρόταση «He don’t like fish.» είναι σωστή.', false, 'Με he λέμε doesn’t: He doesn’t like fish.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'Present Simple: με he, she, it βάζουμε -s / -es, και στην ερώτηση ή άρνηση does / doesn’t.', i: [
        ['My sister _ milk every morning.', 'drinks', 'drink', 'drinking'], ['We _ in Volos.', 'live', 'lives', 'living'], ['He _ TV after dinner.', 'watches', 'watch', 'watchs'], ['Nikos _ like onions.', 'doesn’t', 'don’t', 'isn’t'], ['_ you play chess?', 'Do', 'Does', 'Are'], ['The Moon _ round the Earth.', 'goes', 'go', 'going'], ['She _ English on Friday.', 'studies', 'study', 'studys'], ['My parents _ work on Sunday.', 'don’t', 'doesn’t', 'aren’t'], ['He is _ late.', 'never', 'doesn’t', 'not ever']] },
      { f: [3, 4], tip: 'Γεωγραφία και εθνικότητες: mountain βουνό, river ποτάμι, plain πεδιάδα, coast ακτή, border σύνορο.', q: MEANS, i: [
        ['river', 'ποτάμι', 'λίμνη', 'νησί'], ['coast', 'ακτή', 'κάμπος', 'δάσος'], ['plain', 'πεδιάδα', 'βουνό', 'πόλη'], ['border', 'σύνορο', 'λιμάνι', 'γέφυρα'], ['capital', 'πρωτεύουσα', 'χωριό', 'ήπειρος'], ['I am from _. I am Greek.', 'Greece', 'Greek', 'Greekish'], ['She is from France. She is _.', 'French', 'France', 'Francian']] }
    ] },
  { n: 2, title: 'At the school lab: τι γίνεται τώρα με Present Continuous', short: 'Στο εργαστήριο', when: 'Present Continuous', where: 'School lab', art: 'Right now',
    hook: 'Look! Τι κάνει ο διπλανός σου αυτή τη στιγμή;',
    slides: [
      ['t', 'Αυτή τη στιγμή', 'Ο *Present Continuous* λέει τι γίνεται τώρα ή αυτόν τον καιρό: *Look! Anna is printing a photo.*'],
      ['r', 'am / is / are + -ing', [['I', '*am* reading'], ['he, she, it', '*is* reading'], ['we, you, they', '*are* reading'], ['άρνηση', 'She *isn’t* reading.'], ['ερώτηση', '*Is* she reading?']], ''],
      ['r', 'Προσοχή στην ορθογραφία', [['come', 'com*ing*'], ['sit', 'sit*ting*'], ['swim', 'swim*ming*'], ['lie', 'l*ying*']], 'Το τελικό e φεύγει. Σε ρήματα όπως sit και swim το σύμφωνο διπλασιάζεται.'],
      ['c', 'Κάθε μέρα ή τώρα;', 'My uncle *works* in a bank. (γενικά)', 'My uncle *is working* at home today. (σήμερα)', 'every day → Present Simple. now, today, Look! → Present Continuous.']
    ],
    keys: ['Present Continuous: am / is / are + ρήμα με -ing.', 'Το λέμε για ό,τι γίνεται τώρα.', 'now, Look!, at the moment δείχνουν ότι γίνεται τώρα.'],
    quiz: [
      { k: 'gap', q: 'Look! The boys _ football.', a: 'are playing', o: ['play', 'is playing'], why: 'Look! = τώρα, και the boys = they.' },
      { k: 'gap', q: 'Water _ at 100 degrees.', a: 'boils', o: ['is boiling', 'boil'], why: 'Ισχύει πάντα, άρα Present Simple.' },
      { k: 'bug', q: 'Listen, someone is sing in the classroom.', bad: 'sing', fix: 'singing', why: 'Μετά το is θέλουμε -ing.' },
      ['Τι σημαίνει «science»;', 'φυσικές επιστήμες', 'ιστορία', 'γυμναστική', 'Science: τα μαθήματα για τη φύση.'],
      ['Πώς λέμε «εκτυπώνω»;', 'print', 'paste', 'copy', 'print = εκτυπώνω, paste = επικολλώ.'],
      { k: 'sort', q: 'Κάθε μέρα ή τώρα;', b: ['Συνήθεια', 'Τώρα'], i: [['every day', 0], ['at the moment', 1], ['on Sundays', 0], ['Look!', 1], ['usually', 0], ['right now', 1]], why: 'every day, usually, on Sundays δείχνουν συνήθεια.' }
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'Τώρα: am / is / are + -ing. Κάθε μέρα ή πάντα: Present Simple.', i: [
        ['I _ my homework now.', 'am doing', 'do', 'does'], ['She _ a photo at the moment.', 'is taking', 'takes', 'take'], ['We usually _ lunch at two.', 'have', 'are having', 'has'], ['Look! It _.', 'is snowing', 'snows', 'snow'], ['_ they listening to us?', 'Are', 'Do', 'Is'], ['He _ to music every evening.', 'listens', 'is listening', 'listen'], ['The dog is _ under the table.', 'sitting', 'siting', 'sit'], ['Shh! The baby _.', 'is sleeping', 'sleeps', 'sleep'], ['My mum _ coffee every morning.', 'drinks', 'is drinking', 'drink']] },
      { f: [3, 4], tip: 'Στο σχολείο: maths, science, history, art, PE (γυμναστική). Στον υπολογιστή: search, copy, paste, print.', q: MEANS, i: [
        ['search', 'ψάχνω', 'σβήνω', 'τυπώνω'], ['copy', 'αντιγράφω', 'κλείνω', 'ζωγραφίζω'], ['paste', 'επικολλώ', 'διαβάζω', 'αποθηκεύω'], ['art', 'εικαστικά', 'μουσική', 'γεωγραφία'], ['PE', 'γυμναστική', 'πληροφορική', 'θρησκευτικά'], ['lab', 'εργαστήριο', 'βιβλιοθήκη', 'αυλή'], ['subject', 'μάθημα', 'διάλειμμα', 'τετράδιο']] }
    ] },
  { n: 3, title: 'A Geography project: γράφω για μια χώρα', short: 'Γεωγραφικό project', when: 'Γράψιμο', where: 'Europe', art: 'My country',
    hook: 'Ένα παιδί από άλλη χώρα θέλει να μάθει για την Ελλάδα. Τι θα του γράψεις;',
    slides: [
      ['r', 'Πέντε παράγραφοι', [['1', 'Ποιος είμαι, ποια χώρα'], ['2', 'Landscape: βουνά, ποτάμια'], ['3', 'Weather: ο καιρός'], ['4', 'People: οι άνθρωποι'], ['5', 'My opinion: η γνώμη μου']], 'Κάθε παράγραφος μιλά για *ένα* θέμα.'],
      ['r', 'Λέξεις για τον καιρό', [['hot / warm', 'ζεστός'], ['cool / cold', 'δροσερός / κρύος'], ['sunny', 'με ήλιο'], ['rainy / wet', 'βροχερός'], ['It snows.', 'Χιονίζει.']], ''],
      ['c', 'Ένωσε με and', 'Greece has mountains. It has islands.', 'Greece has mountains *and* islands.', 'Με το *and* οι προτάσεις δεν ακούγονται κοφτές.'],
      ['t', 'Έλεγξε πριν το δώσεις', 'Κεφαλαίο στην αρχή και στα ονόματα, τελεία στο τέλος, και *Present Simple* για όσα ισχύουν γενικά.']
    ],
    keys: ['Κάθε παράγραφος έχει ένα θέμα.', 'landscape = τοπίο, weather = καιρός, people = άνθρωποι.', 'Το and ενώνει δύο ιδέες.'],
    quiz: [
      ['Σε ποια παράγραφο ταιριάζει το «It is cold in winter.»;', 'Weather', 'People', 'Landscape', 'Μιλά για τον καιρό.'],
      { k: 'gap', q: 'Greece _ lots of islands.', a: 'has', o: ['have', 'is'], why: 'Greece = it, άρα has.' },
      { k: 'pair', q: 'Ταίριαξε τα αντίθετα', p: [['north', 'south'], ['east', 'west'], ['hot', 'cold'], ['wet', 'dry']], why: 'north – south: βορράς – νότος. east – west: ανατολή – δύση.' },
      ['Τι σημαίνει «island»;', 'νησί', 'λίμνη', 'ακτή', 'Island = νησί.'],
      ['Πώς λέμε «καιρός»;', 'weather', 'landscape', 'people', 'weather = καιρός.'],
      ['Γράφουμε «i live in greece.» με μικρά γράμματα.', false, 'I live in Greece. Το I και οι χώρες θέλουν κεφαλαίο.']
    ],
    d: [
      { f: [0, 1, 5], tip: 'Κάθε παράγραφος ένα θέμα. Για όσα ισχύουν γενικά Present Simple, και κεφαλαίο στα ονόματα και στο I.', i: [
        ['It often rains in April.', 'Weather', 'People', 'Landscape'], ['We speak Greek.', 'People', 'Weather', 'Landscape'], ['There are high mountains.', 'Landscape', 'Weather', 'My opinion'], ['I think it is a beautiful place.', 'My opinion', 'Weather', 'Landscape'], ['Greece _ a warm summer.', 'has', 'have', 'having'], ['The river _ through the city.', 'runs', 'run', 'running'], ['People here _ friendly.', 'are', 'is', 'am'], ['Πώς γράφεται σωστά;', 'I come from Italy.', 'i come from Italy.', 'I come from italy.']] },
      { f: [2, 3, 4], tip: 'north βορράς, south νότος, east ανατολή, west δύση, island νησί, weather καιρός.', q: MEANS, i: [
        ['north', 'βορράς', 'νότος', 'δύση'], ['south', 'νότος', 'ανατολή', 'βορράς'], ['east', 'ανατολή', 'δύση', 'νότος'], ['west', 'δύση', 'βορράς', 'ανατολή'], ['sea', 'θάλασσα', 'λίμνη', 'πηγή'], ['landscape', 'τοπίο', 'καιρός', 'χάρτης'], ['windy', 'με αέρα', 'με χιόνι', 'με ήλιο']] }
    ] }
] });

unit({ id: 'u2', n: 2, title: 'Going shopping', short: 'Ψώνια', color: 'ochre', chapters: [
  { n: 4, title: 'At the supermarket: some, any, how much, how many', short: 'Σούπερ μάρκετ', when: 'Ποσότητες', where: 'Supermarket', art: 'How much?',
    hook: 'Λες «two milks» ή «two bottles of milk»;',
    slides: [
      ['c', 'Μετριούνται ή όχι;', '*Countable*: one apple, two apples, a banana.', '*Uncountable*: milk, sugar, bread, water.', 'Όσα δεν μετριούνται ένα-ένα δεν παίρνουν a, an ούτε -s.'],
      ['r', 'some ή any', [['Κατάφαση', 'There is *some* milk.'], ['Άρνηση', 'There isn’t *any* milk.'], ['Ερώτηση', 'Is there *any* milk?']], ''],
      ['r', 'How much / How many', [['How *many* eggs?', 'μετριούνται'], ['How *much* sugar?', 'δεν μετριέται']], 'Και το *a lot of* πάει με όλα.'],
      ['r', 'Μέτρα με συσκευασίες', [['a bottle of', 'water'], ['a carton of', 'milk'], ['a packet of', 'flour'], ['a jar of', 'jam'], ['a bar of', 'chocolate'], ['a can of', 'lemonade']], '']
    ],
    keys: ['some στην κατάφαση, any στην άρνηση και στην ερώτηση.', 'How many με όσα μετριούνται, How much με όσα δεν μετριούνται.', 'a bottle of, a packet of, a bar of μετράνε τα αμέτρητα.'],
    quiz: [
      { k: 'gap', q: 'How _ apples do you need?', a: 'many', o: ['much', 'any'], why: 'Τα μήλα μετριούνται.' },
      { k: 'gap', q: 'We haven’t got _ bread.', a: 'any', o: ['some', 'a'], why: 'Στην άρνηση βάζουμε any, και το bread δεν παίρνει a.' },
      { k: 'sort', q: 'Μετριέται;', b: ['Countable', 'Uncountable'], i: [['egg', 0], ['milk', 1], ['banana', 0], ['sugar', 1], ['carrot', 0], ['water', 1]], why: 'Countable: one egg, two eggs. Uncountable: some milk.' },
      ['a _ of chocolate', 'bar', 'carton', 'jar', 'a bar of chocolate = μια πλάκα σοκολάτα.'],
      ['Τι σημαίνει «bakery»;', 'φούρνος', 'μανάβικο', 'κρεοπωλείο', 'Bakery: εκεί ψήνουν ψωμί και γλυκά.'],
      ['Λέμε «a sugar».', false, 'Το sugar δεν μετριέται: some sugar ή a packet of sugar.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'Μετριέται: a/an, How many. Δεν μετριέται: How much, χωρίς a. some στην κατάφαση, any στην άρνηση και ερώτηση.', i: [
        ['How _ water do you drink?', 'much', 'many', 'any'], ['How _ eggs are there?', 'many', 'much', 'some'], ['There are _ tomatoes in the basket.', 'some', 'any', 'much'], ['Have you got _ cheese?', 'any', 'a', 'many'], ['I’d like _ apple, please.', 'an', 'a', 'any'], ['There isn’t _ juice.', 'any', 'some', 'a'], ['We need _ rice.', 'some', 'a', 'many'], ['How _ money have you got?', 'much', 'many', 'a lot'], ['She has got _ banana.', 'a', 'an', 'much']] },
      { f: [3, 4], tip: 'a bottle of water, a carton of milk, a bar of chocolate, a jar of jam, a packet of flour. bakery φούρνος, butcher κρεοπώλης.', i: [
        ['a _ of milk', 'carton', 'bar', 'loaf'], ['a _ of jam', 'jar', 'bar', 'slice'], ['a _ of water', 'bottle', 'bar', 'packet'], ['a _ of flour', 'packet', 'can', 'bottle'], ['a _ of cola', 'can', 'bar', 'jar'], ['Πού αγοράζεις κρέας;', 'at the butcher’s', 'at the bakery', 'at the bookshop'], ['Πού αγοράζεις φρούτα και λαχανικά;', 'at the greengrocer’s', 'at the butcher’s', 'at the bank'], ['Τι σημαίνει «dairy»;', 'γαλακτοκομικά', 'γλυκά', 'λαχανικά']] }
    ] },
  { n: 5, title: 'At the mall: αισθήσεις, few και little, σειρά επιθέτων', short: 'Στο εμπορικό', when: 'It looks nice', where: 'Mall', art: 'Nice shirt',
    hook: 'Δοκιμάζεις μια μπλούζα. Πώς λες ότι σου πάει;',
    slides: [
      ['r', 'Οι αισθήσεις', [['It *looks* great.', 'φαίνεται'], ['It *sounds* fun.', 'ακούγεται'], ['It *feels* soft.', 'στο άγγιγμα'], ['It *smells* good.', 'μυρίζει'], ['It *tastes* sweet.', 'έχει γεύση']], 'Μετά από αυτά βάζουμε *επίθετο*, όχι επίρρημα.'],
      ['c', 'few, little', '*a few* biscuits, *a little* milk: λίγα, αλλά φτάνουν.', '*few* biscuits, *little* milk: σχεδόν τίποτα, δεν φτάνουν.', 'few με όσα μετριούνται, little με όσα δεν μετριούνται.'],
      ['s', 'Η σειρά των επιθέτων', [['a nice', 'γνώμη'], ['long', 'μέγεθος'], ['red', 'χρώμα'], ['cotton', 'υλικό'], ['dress', 'το πράγμα']], 'a nice long red cotton dress'],
      ['r', 'Στο δοκιμαστήριο', [['It *fits* me.', 'μου κάνει στο μέγεθος'], ['It *suits* me.', 'μου πάει'], ['It *matches* my jeans.', 'ταιριάζει με το τζιν'], ['How much is it?', 'Πόσο κάνει;']], '']
    ],
    keys: ['looks, feels, tastes + επίθετο.', 'a few / a little φτάνουν, few / little δεν φτάνουν.', 'Σειρά: γνώμη, μέγεθος, χρώμα, υλικό.'],
    quiz: [
      { k: 'gap', q: 'This pizza _ delicious!', a: 'tastes', o: ['sounds', 'taste'], why: 'Για τη γεύση λέμε tastes.' },
      { k: 'gap', q: 'There are _ cookies, so let’s eat them!', a: 'a few', o: ['a little', 'much'], why: 'Τα cookies μετριούνται.' },
      { k: 'build', q: 'Φτιάξε: «ένα ωραίο μπλε μάλλινο πουλόβερ»', a: ['a nice', 'blue', 'woollen', 'sweater'], why: 'Γνώμη, χρώμα, υλικό, πράγμα.' },
      ['Τι σημαίνει «It suits you.»;', 'Σου πάει.', 'Σου είναι μικρό.', 'Είναι ακριβό.', 'suit = πάει σε κάποιον, fit = κάνει στο μέγεθος.'],
      ['Τι σημαίνει «leather»;', 'δέρμα', 'βαμβάκι', 'μετάξι', 'leather = δέρμα, cotton = βαμβάκι, silk = μετάξι.'],
      ['Το «There is little water.» σημαίνει ότι έχουμε αρκετό νερό.', false, 'little = σχεδόν καθόλου.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'looks / sounds / feels / smells / tastes + επίθετο. a few (μετριούνται), a little (δεν μετριούνται). Σειρά: γνώμη, μέγεθος, χρώμα, υλικό.', i: [
        ['This music _ lovely.', 'sounds', 'tastes', 'feels'], ['The flowers _ nice.', 'smell', 'smells', 'sound'], ['This pillow _ soft.', 'feels', 'tastes', 'feel'], ['I have got _ friends, so I am happy.', 'a few', 'a little', 'little'], ['Add _ salt.', 'a little', 'a few', 'many'], ['_ people came, so the room was empty.', 'Few', 'A little', 'Little'], ['Ποια σειρά είναι σωστή;', 'a big black bag', 'a black big bag', 'a bag big black'], ['Ποια σειρά είναι σωστή;', 'a cute pink silk scarf', 'a silk pink cute scarf', 'a pink cute silk scarf'], ['You look _ today.', 'great', 'greatly', 'greatness']] },
      { f: [3, 4], tip: 'fit κάνει στο μέγεθος, suit πάει, match ταιριάζει. cotton βαμβάκι, wool μαλλί, silk μετάξι, leather δέρμα.', q: MEANS, i: [
        ['cotton', 'βαμβάκι', 'δέρμα', 'μαλλί'], ['silk', 'μετάξι', 'νάιλον', 'βαμβάκι'], ['baggy', 'φαρδύ', 'στενό', 'κοντό'], ['tight', 'στενό', 'φαρδύ', 'μακρύ'], ['smart', 'κομψό', 'φτηνό', 'παλιό'], ['receipt', 'απόδειξη', 'τσάντα', 'ράφι'], ['jacket', 'μπουφάν', 'φούστα', 'καπέλο']] }
    ] },
  { n: 6, title: 'E-shopping: παραγγέλνω από το διαδίκτυο', short: 'Ψώνια online', when: 'Παραγγελία', where: 'Internet', art: 'Order online',
    hook: 'Βρήκες στο site ένα διαστημόπλοιο για συναρμολόγηση. Τι γράφεις στη φόρμα;',
    slides: [
      ['r', 'Η φόρμα παραγγελίας', [['item', 'το προϊόν'], ['unit price', 'τιμή του ενός'], ['quantity', 'πόσα'], ['subtotal', 'μερικό σύνολο'], ['total', 'τελικό σύνολο']], ''],
      ['s', 'Υπολογισμός', [['3 balls', 'quantity'], ['× €4', 'unit price'], ['= €12', 'subtotal']], 'Όλα τα subtotal μαζί κάνουν το *total*.'],
      ['r', 'Χρήσιμες φράσεις', [['How much is the robot?', 'Πόσο κάνει;'], ['How much are the cars?', 'Πόσο κάνουν;'], ['I’d like two, please.', 'Θα ήθελα δύο.'], ['I’ll take it.', 'Θα το πάρω.']], ''],
      ['t', 'Προσοχή!', 'Στο διαδίκτυο *μην παραγγέλνεις* ούτε να δίνεις στοιχεία χωρίς έναν μεγάλο δίπλα σου.']
    ],
    keys: ['unit price × quantity = subtotal.', 'How much is it? How much are they?', 'Ποτέ παραγγελία χωρίς έναν μεγάλο.'],
    quiz: [
      { k: 'gap', q: 'How much _ these puzzles?', a: 'are', o: ['is', 'do'], why: 'puzzles = πολλά, άρα are.' },
      ['Δύο robot των €10 έχουν subtotal:', '€20', '€12', '€10', '2 × 10 = 20.'],
      ['Τι σημαίνει «quantity»;', 'ποσότητα', 'τιμή', 'ποιότητα', 'quantity = πόσα κομμάτια.'],
      { k: 'pair', q: 'Ταίριαξε', p: [['item', 'προϊόν'], ['price', 'τιμή'], ['toy', 'παιχνίδι'], ['order', 'παραγγελία']], why: 'Τέσσερις λέξεις για τα ψώνια online.' },
      { k: 'build', q: 'Φτιάξε την ερώτηση «Πόσο κάνει το διαστημόπλοιο;»', a: ['How much', 'is', 'the space', 'shuttle?'], why: 'How much is + ένα πράγμα;' },
      ['Το «I’d like» είναι ευγενικός τρόπος να ζητήσεις κάτι.', true, 'I’d like = I would like, θα ήθελα.']
    ],
    d: [
      { f: [0, 1, 4, 5], tip: 'How much is (ένα); How much are (πολλά); I’d like = θα ήθελα. subtotal = τιμή × ποσότητα.', i: [
        ['How much _ this kite?', 'is', 'are', 'do'], ['How much _ the dolls?', 'are', 'is', 'am'], ['I’d _ a game, please.', 'like', 'liking', 'likes'], ['I’ll _ it.', 'take', 'taking', 'took'], ['3 yo-yos των €2 έχουν subtotal:', '€6', '€5', '€32'], ['4 balls των €5 έχουν subtotal:', '€20', '€9', '€45'], ['_ you help me, please?', 'Can', 'Am', 'Does']] },
      { f: [2, 3], tip: 'item προϊόν, price τιμή, quantity ποσότητα, order παραγγελία, cheap φτηνό, expensive ακριβό.', q: MEANS, i: [
        ['item', 'προϊόν', 'φόρμα', 'κατάστημα'], ['price', 'τιμή', 'μέγεθος', 'βάρος'], ['order', 'παραγγελία', 'απόδειξη', 'ρέστα'], ['cheap', 'φτηνό', 'ακριβό', 'μεγάλο'], ['expensive', 'ακριβό', 'φτηνό', 'καινούργιο'], ['change', 'ρέστα', 'τιμή', 'κουτί'], ['pieces', 'κομμάτια', 'χρώματα', 'σελίδες']] }
    ] }
] });

unit({ id: 'u3', n: 3, title: 'Imaginary creatures', short: 'Φανταστικά πλάσματα', color: 'plum', chapters: [
  { n: 7, title: 'Old and modern creatures: συγκρίσεις', short: 'Τέρατα και νεράιδες', when: 'Συγκρίσεις', where: 'Fairyland', art: 'Monster party',
    hook: 'Κύκλωπας ή δράκος: ποιος είναι πιο τρομακτικός;',
    slides: [
      ['r', 'Μικρά επίθετα', [['tall', 'tall*er*, the tall*est*'], ['big', 'big*ger*, the big*gest*'], ['ugly', 'ugl*ier*, the ugl*iest*']], 'Shrek is *taller than* me.'],
      ['r', 'Μεγάλα επίθετα', [['dangerous', '*more* dangerous, *the most* dangerous'], ['beautiful', '*more* beautiful, *the most* beautiful']], 'A dragon is *more dangerous than* a fairy.'],
      ['r', 'Ανώμαλα', [['good', 'better, the best'], ['bad', 'worse, the worst'], ['far', 'farther, the farthest'], ['many', 'more, the most']], ''],
      ['r', 'Αντίθετα', [['friendly', '*un*friendly'], ['kind', '*un*kind'], ['active', '*in*active'], ['huge', 'tiny']], 'Το *un-* και το *in-* γυρίζουν τη σημασία.']
    ],
    keys: ['Μικρά επίθετα: -er than, the -est.', 'Μεγάλα επίθετα: more … than, the most ….', 'good → better → the best.'],
    quiz: [
      { k: 'gap', q: 'A giant is _ than a man.', a: 'taller', o: ['more tall', 'tallest'], why: 'tall είναι μικρό επίθετο: taller.' },
      { k: 'gap', q: 'This is the _ monster in the story.', a: 'most horrible', o: ['horriblest', 'more horrible'], why: 'Μεγάλο επίθετο με the: the most horrible.' },
      { k: 'bug', q: 'Puck is the goodest actor here.', bad: 'goodest', fix: 'best', why: 'good → better → the best.' },
      ['Ποιο είναι το αντίθετο του «friendly»;', 'unfriendly', 'infriendly', 'disfriendly', 'un + friendly.'],
      ['Τι σημαίνει «tiny»;', 'πολύ μικρός', 'τεράστιος', 'άσχημος', 'tiny: το αντίθετο του huge.'],
      { k: 'sort', q: 'Πώς γίνεται το συγκριτικό;', b: ['-er', 'more'], i: [['small', 0], ['dangerous', 1], ['strong', 0], ['beautiful', 1], ['fast', 0], ['careful', 1]], why: 'Τα μικρά παίρνουν -er, τα μεγάλα more.' }
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'Μικρό επίθετο: -er than / the -est. Μεγάλο: more … than / the most …. good-better-best, bad-worse-worst.', i: [
        ['A lion is _ than a cat.', 'bigger', 'more big', 'biger'], ['Puck is the _ fairy of all.', 'smallest', 'smaller', 'most small'], ['This story is _ than that one.', 'more interesting', 'interestinger', 'most interesting'], ['Today is _ than yesterday.', 'better', 'gooder', 'best'], ['It was the _ day of my life.', 'worst', 'baddest', 'worse'], ['My bag is _ than yours.', 'heavier', 'heavyer', 'more heavy'], ['He is the _ boy in class.', 'most careful', 'carefullest', 'more careful'], ['Shrek is _ than his parents.', 'uglier', 'more ugly than', 'ugliest']] },
      { f: [3, 4], tip: 'un- / in- δίνουν το αντίθετο. huge τεράστιος, tiny μικροσκοπικός, kind καλός, wicked κακός.', q: 'Ποιο είναι το αντίθετο του «%»;', i: [
        ['kind', 'unkind', 'inkind', 'kindless'], ['happy', 'unhappy', 'inhappy', 'happyless'], ['active', 'inactive', 'unactive', 'disactive'], ['expensive', 'inexpensive', 'unexpensive', 'expenseless'], ['huge', 'tiny', 'tall', 'ugly'], ['predictable', 'unpredictable', 'impredictable', 'dispredictable'], ['ugly', 'beautiful', 'vicious', 'wicked']] }
    ] },
  { n: 8, title: 'Do you believe in ghosts? as … as και επιρρήματα', short: 'Ιστορίες με φαντάσματα', when: 'as … as', where: 'Old house', art: 'Ghost story',
    hook: 'Ένα σπίτι μέσα στη νύχτα, και το πρωί είναι ερείπια. Τολμάς να ακούσεις;',
    slides: [
      ['c', 'Ίσοι ή όχι;', 'The night is *as dark as* coal.', 'Our house is *not as big as* yours.', 'as + επίθετο + as = το ίδιο. not as … as = λιγότερο.'],
      ['r', 'Από επίθετο σε επίρρημα', [['quiet', 'quiet*ly*'], ['slow', 'slow*ly*'], ['happy', 'happ*ily*'], ['careful', 'careful*ly*']], 'Το επίρρημα απαντά στο *How?* The ghost walks slow*ly*.'],
      ['r', 'Εξαιρέσεις', [['good', '*well*'], ['fast', '*fast*'], ['hard', '*hard*']], 'She plays well. He runs fast.'],
      ['r', 'Σύγκριση επιρρημάτων', [['quickly', '*more* quickly'], ['fast', 'fast*er*'], ['well', '*better*, the *best*']], '']
    ],
    keys: ['as … as σημαίνει «τόσο … όσο».', 'Επίρρημα: συνήθως επίθετο + -ly.', 'good → well, fast → fast, hard → hard.'],
    quiz: [
      { k: 'gap', q: 'Tom is as tall _ his father.', a: 'as', o: ['than', 'like'], why: 'as … as.' },
      { k: 'gap', q: 'The children are playing _.', a: 'quietly', o: ['quiet', 'more quiet'], why: 'Απαντά στο «πώς παίζουν», άρα επίρρημα.' },
      { k: 'bug', q: 'Nina sings very good.', bad: 'good', fix: 'well', why: 'Το επίρρημα του good είναι well.' },
      ['Τι σημαίνει «ghost»;', 'φάντασμα', 'μάγισσα', 'δράκος', 'ghost = φάντασμα.'],
      ['Τι σημαίνει «ruins»;', 'ερείπια', 'σκάλες', 'καμάρες', 'ruins: ό,τι μένει από ένα γκρεμισμένο σπίτι.'],
      ['«A bike is not as fast as a car.» σημαίνει ότι το αυτοκίνητο είναι πιο γρήγορο.', true, 'not as fast as = λιγότερο γρήγορο από.']
    ],
    d: [
      { f: [0, 1, 2, 5], tip: 'as + επίθετο + as. Το «πώς;» θέλει επίρρημα: -ly, αλλά good → well, fast → fast, hard → hard.', i: [
        ['My dog is as clever _ yours.', 'as', 'than', 'so'], ['This room is not as warm _ the other.', 'as', 'than', 'from'], ['The old lady speaks _.', 'softly', 'soft', 'softness'], ['He opened the door _.', 'slowly', 'slow', 'slower'], ['She dances _.', 'happily', 'happyly', 'happy'], ['A horse runs _.', 'fast', 'fastly', 'fastness'], ['We must work _.', 'hard', 'hardly', 'hardness'], ['He swims _ than me.', 'better', 'weller', 'gooder']] },
      { f: [3, 4], tip: 'ghost φάντασμα, witch μάγισσα, dragon δράκος, knight ιππότης, ruins ερείπια, coin νόμισμα.', q: MEANS, i: [
        ['witch', 'μάγισσα', 'νεράιδα', 'πριγκίπισσα'], ['knight', 'ιππότης', 'βασιλιάς', 'νύχτα'], ['coin', 'νόμισμα', 'κλειδί', 'κερί'], ['strange', 'παράξενος', 'δυνατός', 'ήσυχος'], ['dark', 'σκοτεινός', 'φωτεινός', 'παγωμένος'], ['fairy', 'νεράιδα', 'γίγαντας', 'φάντασμα'], ['dragon', 'δράκος', 'λύκος', 'νάνος']] }
    ] },
  { n: 9, title: 'Classroom theatre: Όνειρο καλοκαιρινής νύχτας', short: 'Θέατρο στην τάξη', when: 'Θέατρο', where: 'Magic forest', art: 'Magic forest',
    hook: 'Ένα μαγικό λουλούδι σε κάνει να ερωτευτείς όποιον δεις πρώτο. Τι μπορεί να πάει στραβά;',
    slides: [
      ['t', 'Το έργο', 'Το *A Midsummer Night’s Dream* είναι κωμωδία του *Shakespeare*. Σε ένα μαγικό δάσος οι άνθρωποι μπλέκονται με τα μάγια των ξωτικών.'],
      ['r', 'Ποιος είναι ποιος', [['Oberon', 'ο βασιλιάς των ξωτικών'], ['Titania', 'η βασίλισσα'], ['Puck', 'το σκανταλιάρικο ξωτικό'], ['Nick Bottom', 'ο ηθοποιός που γίνεται γάιδαρος']], ''],
      ['r', 'Λέξεις του θεάτρου', [['play', 'θεατρικό έργο'], ['role / part', 'ρόλος'], ['stage', 'σκηνή'], ['costume', 'κοστούμι'], ['audience', 'κοινό']], ''],
      ['t', 'Παίξε με τη φωνή', 'Διάβασε τον ρόλο δυνατά και με συναίσθημα: *angrily* (θυμωμένα), *sadly* (λυπημένα), *happily* (χαρούμενα).']
    ],
    keys: ['Ο Puck βάζει μαγικό χυμό στα μάτια και όλα μπερδεύονται.', 'stage = σκηνή, audience = κοινό.', 'angrily, sadly, happily: πώς λες τον ρόλο σου.'],
    quiz: [
      ['Ποιος κάνει τις σκανταλιές με το μαγικό λουλούδι;', 'Puck', 'Nick Bottom', 'Titania', 'Ο Puck εκτελεί τις διαταγές του Oberon, με δικά του μπερδέματα.'],
      ['Ποιος έγραψε το «A Midsummer Night’s Dream»;', 'Shakespeare', 'Homer', 'Aesop', 'Είναι κωμωδία του Shakespeare.'],
      ['Τι σημαίνει «audience»;', 'κοινό', 'κουρτίνα', 'πρόβα', 'audience: όσοι παρακολουθούν.'],
      ['Τι σημαίνει «costume»;', 'κοστούμι', 'συνήθεια', 'κόστος', 'costume = η στολή του ρόλου.'],
      { k: 'pair', q: 'Πώς μιλάει;', p: [['angrily', 'θυμωμένα'], ['sadly', 'λυπημένα'], ['happily', 'χαρούμενα'], ['quietly', 'σιγανά']], why: 'Όλα είναι επιρρήματα με -ly.' },
      ['«Learn your part by heart» σημαίνει «μάθε τον ρόλο σου απ’ έξω».', true, 'by heart = απ’ έξω.']
    ],
    d: [
      { f: [0, 1, 5], tip: 'Στο «Όνειρο καλοκαιρινής νύχτας» του Shakespeare: Oberon και Titania βασιλιάδες των ξωτικών, Puck το ξωτικό, Nick Bottom ο ηθοποιός.', i: [
        ['Η Titania είναι:', 'η βασίλισσα των ξωτικών', 'μια μάγισσα', 'μια ηθοποιός'], ['Ο Oberon είναι:', 'ο βασιλιάς των ξωτικών', 'ένας ηθοποιός', 'ένας γίγαντας'], ['Ποιος γίνεται γάιδαρος;', 'Nick Bottom', 'Puck', 'Oberon'], ['Πού γίνονται τα μάγια;', 'σε ένα δάσος', 'σε ένα πλοίο', 'σε ένα κάστρο'], ['Το έργο είναι κωμωδία.', true], ['Ο Puck είναι πολύ σοβαρός και ήσυχος.', false], ['«by heart» σημαίνει:', 'απ’ έξω', 'με την καρδιά σπασμένη', 'γρήγορα']] },
      { f: [2, 3, 4], tip: 'play έργο, stage σκηνή, audience κοινό, costume κοστούμι, angrily θυμωμένα, sadly λυπημένα.', q: MEANS, i: [
        ['stage', 'σκηνή', 'θέση', 'αυλαία'], ['role', 'ρόλος', 'σενάριο', 'μάσκα'], ['play', 'θεατρικό έργο', 'πρόβα', 'διάλειμμα'], ['mask', 'μάσκα', 'στέμμα', 'σπαθί'], ['loudly', 'δυνατά', 'σιγά', 'αργά'], ['angrily', 'θυμωμένα', 'ντροπαλά', 'χαρούμενα'], ['actor', 'ηθοποιός', 'σκηνοθέτης', 'θεατής']] }
    ] }
] });
}
