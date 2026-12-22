/* ============================================================================
   DIAGNOSIS DETECTIVE: ALL THE CONTENT LIVES HERE
   ----------------------------------------------------------------------------
   Edit any text between the quotation marks. If a text itself needs a quote
   mark, use „ ” or ’ rather than ". Keep the commas at the ends of lines.

   Each case has:
     title     shown before the answer is known, so don't give it away
     clues     6 clues, hardest first. type: symptoms | history | exam | tests | twist
     answer    the diagnosis in Polish, English and Italian
     aliases   other names the search box should understand
     options   3 wrong answers for the four-answer shortlist (ids from "decoys")
     why       the explanation shown afterwards
     fact      the Italian fact (it) and its translations (pl, en)
     sources   where to check it. "for" says which part the source supports
   The patients are invented. The medicine comes from the listed sources.
   ========================================================================== */
window.DD = {

  /* ---------- YOUR GIFT MESSAGE ----------
     Shown when all 12 ornaments are on the tree. Leave "pl" and "en" empty
     to show a ready-made Christmas greeting instead.                        */
  gift: {
    name: "Zosia",
    nameVocativePl: "Zosiu",
    message: {
      pl: "",
      en: ""
    },
    signature: ""
  },

  /* ================= ZOSIA'S 12 CASES (one per ornament) ================= */
  solo: [
    {
      id: "appendicitis",
      title: { pl: "Wędrujący ból", en: "The Wandering Pain" },
      clues: [
        { type: "symptoms", pl: "19-latkę od wczorajszego wieczoru tępo boli brzuch, gdzieś w okolicy pępka. Nie ma ochoty nawet na śniadanie.", en: "A 19-year-old woman has had a dull ache somewhere around her navel since last night. She doesn’t even want breakfast." },
        { type: "history", pl: "Jest jej niedobrze. Przez noc ból się przeprowadził: teraz siedzi w prawym dolnym rogu brzucha.", en: "She feels sick. Overnight the pain moved house: now it sits in the lower right of her abdomen." },
        { type: "exam", pl: "Temperatura 37,9°C. Każde kaszlnięcie nasila ból.", en: "Temperature 37.9°C. Every cough makes the pain worse." },
        { type: "exam", pl: "Uciskasz lewy dół biodrowy, a ona mówi: „Au! Ale po prawej!”", en: "You press on the lower left side and she says: “Ow! But on the right!”" },
        { type: "tests", pl: "Podwyższona liczba leukocytów i podwyższone CRP.", en: "Raised white cell count and raised CRP." },
        { type: "tests", pl: "Największa bolesność w punkcie McBurneya. W USG cienki narząd odchodzący od kątnicy ma aż 9 mm średnicy.", en: "Most tender at McBurney’s point. On ultrasound, a slim organ attached to the caecum is a swollen 9 mm across." }
      ],
      answer: { pl: "Ostre zapalenie wyrostka robaczkowego", en: "Acute appendicitis", it: "Appendicite acuta" },
      aliases: ["appendicitis", "wyrostek", "appendicite", "zapalenie wyrostka"],
      options: ["gastroenteritis", "ectopic", "crohn"],
      why: {
        pl: "Dlaczego ból wędruje? Najpierw odzywają się włókna trzewne Th8–Th10, które dają rozlany ból wokół pępka. Gdy zapalenie podrażni otrzewną ścienną, ból staje się ostry i dobrze umiejscowiony po prawej. Zwykle zaczyna się od zatkania światła wyrostka.",
        en: "Why does the pain wander? Visceral fibres from T8–T10 speak first, giving a vague ache around the navel. Once inflammation irritates the parietal peritoneum, the pain becomes sharp and settles on the right. It usually starts with a blocked appendix lumen."
      },
      fact: {
        it: "Il primo disegno conosciuto dell’appendice è di Leonardo da Vinci, verso il 1508. La prima descrizione strutturata è di Berengario da Carpi, che lavorò soprattutto a Bologna.",
        pl: "Pierwszy znany rysunek wyrostka robaczkowego wykonał Leonardo da Vinci, około 1508 roku. Pierwszy uporządkowany opis zawdzięczamy Berengario da Carpi, który pracował głównie w Bolonii.",
        en: "The first known drawing of the appendix is by Leonardo da Vinci, from around 1508. The first structured description is by Berengario da Carpi, who worked mostly in Bologna."
      },
      sources: [
        { for: "case", name: "StatPearls: Appendicitis", url: "https://www.ncbi.nlm.nih.gov/books/NBK493193/" },
        { for: "fact", name: "Acute appendicitis and its treatment: a historical overview (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11779765/" }
      ]
    },
    {
      id: "otitis",
      title: { pl: "Nocny koncert", en: "The Midnight Concert" },
      clues: [
        { type: "symptoms", pl: "10-miesięczny chłopiec daje nocny koncert: płacze, źle śpi i nie chce jeść.", en: "A 10-month-old boy is giving a midnight concert: crying, sleeping badly and refusing food." },
        { type: "history", pl: "Kilka dni temu miał zwykły katar.", en: "A few days ago he had an ordinary cold." },
        { type: "exam", pl: "Lekka gorączka: 38°C.", en: "A mild fever: 38°C." },
        { type: "symptoms", pl: "Mama zauważyła, że ciągle ciągnie się za jedno ucho.", en: "His mum has noticed that he keeps tugging at one ear." },
        { type: "exam", pl: "Otoskop: błona bębenkowa jest czerwona.", en: "Otoscope: the eardrum is red." },
        { type: "exam", pl: "Błona wyraźnie się uwypukla i prawie nie rusza się przy podmuchu powietrza. Za nią zebrał się płyn.", en: "The drum is clearly bulging and barely moves with a puff of air. There is fluid behind it." }
      ],
      answer: { pl: "Ostre zapalenie ucha środkowego", en: "Acute otitis media", it: "Otite media acuta" },
      aliases: ["otitis media", "zapalenie ucha", "ear infection", "otite", "OZUŚ", "AOM"],
      options: ["otitisexterna", "meningitis", "teething"],
      why: {
        pl: "Katar powoduje obrzęk wąskiej trąbki słuchowej, więc ucho środkowe traci wentylację i zbiera się w nim płyn. Szczyt zachorowań to 6–12 miesięcy. Po 5. roku życia jest ich mniej, bo zmienia się kąt ustawienia trąbki.",
        en: "A cold makes the narrow Eustachian tube swell, so the middle ear loses its ventilation and fluid collects. Cases peak at 6–12 months and fall after age 5, when the angle of the tube changes."
      },
      fact: {
        it: "La tromba di Eustachio porta il nome di Bartolomeo Eustachi, che insegnò alla Sapienza di Roma tra il 1555 e il 1568.",
        pl: "Trąbka Eustachiusza nosi imię Bartolomeo Eustachiego, który w latach 1555–1568 wykładał na rzymskiej Sapienzy.",
        en: "The Eustachian tube is named after Bartolomeo Eustachi, who taught at the Sapienza in Rome between 1555 and 1568."
      },
      sources: [
        { for: "case", name: "StatPearls: Acute Otitis Media", url: "https://www.ncbi.nlm.nih.gov/books/NBK470332/" },
        { for: "fact", name: "Treccani: Bartolomeo Eustachio", url: "https://www.treccani.it/enciclopedia/bartolomeo-eustachio/" }
      ]
    },
    {
      id: "dka",
      title: { pl: "Wieczne pragnienie", en: "The Endless Thirst" },
      clues: [
        { type: "symptoms", pl: "16-latka pije litrami i kilka razy w nocy wstaje do toalety.", en: "A 16-year-old girl drinks by the litre and gets up for the toilet several times a night." },
        { type: "history", pl: "W kilka tygodni schudła 5 kg, choć je więcej niż zwykle.", en: "She has lost 5 kg in a few weeks, although she eats more than usual." },
        { type: "symptoms", pl: "Od wczoraj wymiotuje i boli ją brzuch.", en: "Since yesterday she has been vomiting and her stomach hurts." },
        { type: "exam", pl: "Suche usta, szybkie tętno. Oddycha szybko i bardzo głęboko.", en: "Dry mouth, fast pulse. Her breathing is fast and very deep." },
        { type: "exam", pl: "Jej oddech pachnie… owocami.", en: "Her breath smells… fruity." },
        { type: "tests", pl: "Glikemia 480 mg/dl, pH krwi 7,15, a w moczu ciała ketonowe.", en: "Blood glucose 480 mg/dL, blood pH 7.15, and ketones in the urine." }
      ],
      answer: { pl: "Cukrzycowa kwasica ketonowa (cukrzyca typu 1)", en: "Diabetic ketoacidosis (type 1 diabetes)", it: "Chetoacidosi diabetica (diabete di tipo 1)" },
      aliases: ["DKA", "T1D", "cukrzyca typu 1", "type 1 diabetes", "diabete tipo 1", "ketoacidosis", "kwasica ketonowa", "cukrzyca"],
      options: ["insipidus", "hyperthyroid_adenoma", "gastroenteritis"],
      why: {
        pl: "Bez insuliny organizm rozkłada tłuszcz, a wątroba przerabia kwasy tłuszczowe na ciała ketonowe. Krew robi się kwaśna. Głęboki oddech Kussmaula to próba ratunku: organizm wydycha CO₂, żeby podnieść pH. Owocowy zapach to aceton.",
        en: "Without insulin the body breaks down fat, and the liver turns the fatty acids into ketone bodies. The blood becomes acidic. Deep Kussmaul breathing is a rescue attempt: blowing off CO₂ to raise the pH. The fruity smell is acetone."
      },
      fact: {
        it: "Con la legge 130 del 2023 l’Italia è diventata la prima nazione al mondo a introdurre uno screening pediatrico di massa per il diabete di tipo 1 e la celiachia.",
        pl: "Dzięki ustawie nr 130 z 2023 roku Włochy jako pierwszy kraj na świecie wprowadziły masowe badania przesiewowe dzieci w kierunku cukrzycy typu 1 i celiakii.",
        en: "With law 130 of 2023, Italy became the first nation in the world to introduce mass childhood screening for type 1 diabetes and coeliac disease."
      },
      sources: [
        { for: "case", name: "StatPearls: Adult Diabetic Ketoacidosis", url: "https://www.ncbi.nlm.nih.gov/books/NBK560723/" },
        { for: "fact", name: "Epidemiologia & Prevenzione", url: "https://epiprev.it/editoriali/screening-di-popolazione-per-diabete-di-tipo-1-e-celiachia-qualcuno-ha-visto-il-libretto-delle-istruzioni" }
      ]
    },
    {
      id: "favism",
      title: { pl: "Niedzielny obiad", en: "The Sunday Lunch" },
      clues: [
        { type: "symptoms", pl: "24-latek od wczoraj jest wyczerpany, ma duszność i kołatanie serca.", en: "A 24-year-old man has been exhausted and breathless since yesterday, and his heart is racing." },
        { type: "history", pl: "Dotąd zdrowy, nie bierze leków. Rodzina pochodzi z Sardynii.", en: "Healthy until now, takes no medicines. His family comes from Sardinia." },
        { type: "exam", pl: "Blady, zażółcone twardówki. Wspomina o ciemnym moczu.", en: "Pale, with yellow sclerae. He mentions that his urine is dark." },
        { type: "tests", pl: "Niska hemoglobina i haptoglobina, wysokie LDH i bilirubina pośrednia.", en: "Low haemoglobin and haptoglobin, high LDH and indirect bilirubin." },
        { type: "tests", pl: "Bezpośredni test antyglobulinowy ujemny. W rozmazie nadgryzione krwinki (bite cells), w barwieniu przyżyciowym ciałka Heinza.", en: "Direct antiglobulin test negative. The smear shows bite cells, and a supravital stain shows Heinz bodies." },
        { type: "twist", pl: "Dwa dni temu u babci zjadł górę surowego bobu.", en: "Two days ago, at his grandmother’s, he ate a mountain of raw fava beans." }
      ],
      answer: { pl: "Niedobór G6PD (fawizm)", en: "G6PD deficiency (favism)", it: "Deficit di G6PD (favismo)" },
      aliases: ["favism", "fawizm", "favismo", "dehydrogenaza glukozo-6-fosforanowa", "glucose-6-phosphate dehydrogenase"],
      options: ["spherocytosis", "hepatitis", "aiha"],
      why: {
        pl: "G6PD to pierwszy enzym szlaku pentozofosforanowego, który daje krwinkom NADPH. Bez niego nie odnawia się zredukowany glutation, a bób uruchamia stres oksydacyjny: krwinki pękają. Badanie enzymu w trakcie kryzy może wyjść fałszywie prawidłowe, więc się je powtarza.",
        en: "G6PD is the first enzyme of the pentose phosphate pathway, which gives red cells their NADPH. Without it they can’t renew reduced glutathione, fava beans cause oxidative stress, and the cells burst. An enzyme test during the crisis can look falsely normal, so it is repeated later."
      },
      fact: {
        it: "In Italia circa 400 mila persone hanno il favismo, il più comune difetto enzimatico umano.",
        pl: "We Włoszech fawizm ma około 400 tysięcy osób. To najczęstszy defekt enzymatyczny u człowieka.",
        en: "About 400,000 people in Italy have favism, the most common human enzyme defect."
      },
      sources: [
        { for: "case", name: "StatPearls: G6PD Deficiency", url: "https://www.ncbi.nlm.nih.gov/books/NBK470315/" },
        { for: "case", name: "MedlinePlus Genetics: G6PD deficiency", url: "https://medlineplus.gov/genetics/condition/glucose-6-phosphate-dehydrogenase-deficiency/" },
        { for: "both", name: "ISSalute (Istituto Superiore di Sanità): Favismo", url: "https://www.issalute.it/index.php/la-salute-dalla-a-alla-z-menu/f/favismo" }
      ]
    },
    {
      id: "gout",
      title: { pl: "Król i kołdra", en: "The King and the Blanket" },
      clues: [
        { type: "symptoms", pl: "52-latka budzi w środku nocy nagły, potworny ból stopy. Nie może znieść nawet dotyku kołdry.", en: "A 52-year-old man is woken in the night by sudden, terrible pain in his foot. He can’t bear even the touch of the blanket." },
        { type: "history", pl: "Wieczorem świętował jak król: czerwone mięso, owoce morza i dużo piwa.", en: "That evening he had feasted like a king: red meat, seafood and plenty of beer." },
        { type: "history", pl: "Bierze lek moczopędny na nadciśnienie. Rok temu miał podobny atak.", en: "He takes a diuretic for high blood pressure. He had a similar attack a year ago." },
        { type: "exam", pl: "Tylko jeden staw jest czerwony, gorący i spuchnięty: u nasady palucha.", en: "Just one joint is red, hot and swollen: at the base of the big toe." },
        { type: "tests", pl: "We krwi wysokie stężenie kwasu moczowego.", en: "The uric acid level in his blood is high." },
        { type: "tests", pl: "Płyn stawowy w mikroskopie polaryzacyjnym: igiełkowate kryształy, ujemnie dwójłomne.", en: "Joint fluid under polarised light: needle-shaped, negatively birefringent crystals." }
      ],
      answer: { pl: "Dna moczanowa", en: "Gout", it: "Gotta" },
      aliases: ["podagra", "gotta", "gout", "artretyzm", "dna"],
      options: ["septicarthritis", "pseudogout", "ra"],
      why: {
        pl: "Oksydaza ksantynowa zamienia ksantynę w kwas moczowy: to ostatni krok metabolizmu puryn. Większość ssaków rozkłada go dalej urykazą, a my nie. Gdy jest go za dużo, w stawie powstają kryształy moczanu sodu, a neutrofile ruszają do ataku.",
        en: "Xanthine oxidase turns xanthine into uric acid, the last step of purine metabolism. Most mammals break it down further with uricase, but we don’t. When there is too much, monosodium urate crystals form in the joint and neutrophils attack."
      },
      fact: {
        it: "Piero de’ Medici, padre di Lorenzo il Magnifico, era detto «il Gottoso». Per la malattia riceveva spesso gli ambasciatori a casa, nel palazzo di famiglia a Firenze.",
        pl: "Piero de’ Medici, ojciec Wawrzyńca Wspaniałego, miał przydomek „il Gottoso”, czyli „Podagryk”. Z powodu choroby często przyjmował ambasadorów w domu, w rodzinnym pałacu we Florencji.",
        en: "Piero de’ Medici, father of Lorenzo the Magnificent, was called “il Gottoso”, the Gouty. Because of his illness he often received ambassadors at home, in the family palace in Florence."
      },
      sources: [
        { for: "case", name: "StatPearls: Gout", url: "https://www.ncbi.nlm.nih.gov/books/NBK546606/" },
        { for: "fact", name: "Treccani, Dizionario Biografico: Piero de’ Medici", url: "https://www.treccani.it/enciclopedia/piero-de-medici_(Dizionario-Biografico)/" }
      ]
    },
    {
      id: "mono",
      title: { pl: "Pocałunek po sesji", en: "The Post-Exam Kiss" },
      clues: [
        { type: "symptoms", pl: "20-letnią studentkę od tygodnia boli gardło. Jest tak zmęczona, że zasypia nad notatkami.", en: "A 20-year-old student has had a sore throat for a week. She is so tired that she falls asleep over her notes." },
        { type: "history", pl: "Jakieś sześć tygodni temu, zaraz po sesji, zakochała się z wzajemnością.", en: "About six weeks ago, right after exams, she fell in love, and it was mutual." },
        { type: "exam", pl: "Gorączka. Węzły chłonne na szyi powiększone po obu stronach, migdałki z nalotem.", en: "Fever. Swollen lymph nodes on both sides of the neck, and coated tonsils." },
        { type: "tests", pl: "Test na paciorkowca: ujemny.", en: "Strep test: negative." },
        { type: "exam", pl: "Pod lewym łukiem żebrowym wyczuwasz śledzionę.", en: "You can feel her spleen under the left ribs." },
        { type: "tests", pl: "Dużo limfocytów, w tym atypowe. Test na przeciwciała heterofilne (Monospot) dodatni.", en: "Lots of lymphocytes, some of them atypical. The heterophile antibody test (Monospot) is positive." }
      ],
      answer: { pl: "Mononukleoza zakaźna", en: "Infectious mononucleosis", it: "Mononucleosi infettiva" },
      aliases: ["mono", "EBV", "choroba pocałunków", "glandular fever", "malattia del bacio", "Epstein-Barr", "mononukleoza"],
      options: ["strep", "flu", "lymphoma"],
      why: {
        pl: "Wirus Epsteina-Barr przenosi się głównie ze śliną i namnaża w gardle, a potem na stałe ukrywa się w limfocytach B pamięci. Objawy pojawiają się dopiero po 4–8 tygodniach. Powiększona śledziona może pęknąć, dlatego trzeba na nią uważać.",
        en: "Epstein-Barr virus spreads mostly through saliva, multiplies in the throat, then hides for good in memory B cells. Symptoms take 4–8 weeks to appear. An enlarged spleen can rupture, so it needs care."
      },
      fact: {
        it: "In italiano la mononucleosi è chiamata «malattia del bacio». La studiano anche all’Ospedale Bambino Gesù di Roma, per il suo legame con la sclerosi multipla nei bambini.",
        pl: "Po włosku mononukleozę nazywa się „chorobą pocałunku”. Bada ją między innymi rzymski szpital Bambino Gesù, ze względu na jej związek ze stwardnieniem rozsianym u dzieci.",
        en: "In Italian, mononucleosis is called “the kissing disease”. The Bambino Gesù hospital in Rome studies it too, because of its link with multiple sclerosis in children."
      },
      sources: [
        { for: "case", name: "StatPearls: Mononucleosis", url: "https://www.ncbi.nlm.nih.gov/books/NBK470387/" },
        { for: "fact", name: "Ospedale Pediatrico Bambino Gesù", url: "https://www.ospedalebambinogesu.it/confermato-il-legame-tra-la-malattia-del-bacio-e-la-sclerosi-multipla-nei-bambini-176542/" }
      ]
    },
    {
      id: "bell",
      title: { pl: "Połowa uśmiechu", en: "Half a Smile" },
      clues: [
        { type: "symptoms", pl: "34-latkowi od rana kawa wycieka z kącika ust.", en: "Since this morning, coffee has been dribbling from the corner of a 34-year-old man’s mouth." },
        { type: "history", pl: "Wczoraj czuł tępy ból za prawym uchem. Dziś dźwięki po prawej stronie są nieznośnie głośne.", en: "Yesterday he had a dull ache behind his right ear. Today sounds on the right are unbearably loud." },
        { type: "symptoms", pl: "Mówi, że czuje w ustach metal.", en: "He says he can taste metal." },
        { type: "exam", pl: "Prawe oko się nie domyka, a uśmiech działa tylko po lewej.", en: "His right eye won’t close fully, and his smile only works on the left." },
        { type: "exam", pl: "Ręce i nogi są w pełni sprawne. Nie ma innych objawów neurologicznych.", en: "His arms and legs work perfectly. There are no other neurological signs." },
        { type: "exam", pl: "Nie potrafi zmarszczyć prawej połowy czoła. Nie ma wysypki ani urazu, przyczyny nie znaleziono.", en: "He can’t wrinkle the right half of his forehead. No rash, no injury, and no cause is found." }
      ],
      answer: { pl: "Porażenie Bella", en: "Bell’s palsy", it: "Paralisi di Bell" },
      aliases: ["Bell palsy", "porażenie nerwu twarzowego", "porazenie nerwu VII", "facial nerve palsy", "paralisi facciale"],
      options: ["stroke", "ramsayhunt", "trigeminal"],
      why: {
        pl: "Czoło to cały sekret. Jądro nerwu VII dla czoła dostaje sygnały z obu półkul, więc przy udarze czoło zwykle się marszczy. Gdy zawodzi sam nerw, staje cała połowa twarzy. Głośne dźwięki to słaby mięsień strzemiączkowy, a metaliczny smak to struna bębenkowa.",
        en: "The forehead is the whole secret. The part of the facial nucleus that moves it gets input from both hemispheres, so in a cortical stroke the forehead usually still wrinkles. When the nerve itself fails, the whole half stops. Loud sounds mean a weak stapedius, and the metallic taste is the chorda tympani."
      },
      fact: {
        it: "La chorda tympani, il ramo che qui altera il gusto, fu descritta da Gabriele Falloppio di Modena: lo stesso delle trombe di Falloppio.",
        pl: "Strunę bębenkową, czyli gałązkę, która tu psuje smak, opisał Gabriele Falloppio z Modeny. Ten sam, od którego nazwano jajowody (trąby Fallopia).",
        en: "The chorda tympani, the branch that spoils his taste here, was described by Gabriele Falloppio of Modena: the same man as the Fallopian tubes."
      },
      sources: [
        { for: "case", name: "StatPearls: Bell Palsy", url: "https://www.ncbi.nlm.nih.gov/books/NBK482290/" },
        { for: "fact", name: "Treccani: Gabriele Falloppia", url: "https://www.treccani.it/enciclopedia/gabriele-falloppia/" }
      ]
    },
    {
      id: "co",
      title: { pl: "Zimowy wieczór", en: "A Winter Evening" },
      clues: [
        { type: "symptoms", pl: "Styczniowy wieczór. 38-latkę boli głowa, kręci jej się w głowie i jest jej niedobrze.", en: "A January evening. A 38-year-old woman has a headache, feels dizzy and sick." },
        { type: "history", pl: "Jej mąż i syn mają dokładnie to samo. Nikt nie ma gorączki.", en: "Her husband and son have exactly the same. Nobody has a fever." },
        { type: "exam", pl: "Jest osłabiona i coraz bardziej zdezorientowana.", en: "She is weak and increasingly confused." },
        { type: "tests", pl: "Pulsoksymetr pokazuje 99%. Czyżby wszystko było w porządku?", en: "The pulse oximeter says 99%. So everything is fine… or is it?" },
        { type: "twist", pl: "W łazience działa stary gazowy piecyk, a okna uszczelniono na zimę.", en: "There is an old gas heater in the bathroom, and the windows have been sealed for winter." },
        { type: "tests", pl: "Karboksyhemoglobina we krwi: 32%.", en: "Carboxyhaemoglobin in the blood: 32%." }
      ],
      answer: { pl: "Zatrucie tlenkiem węgla (czadem)", en: "Carbon monoxide poisoning", it: "Avvelenamento da monossido di carbonio" },
      aliases: ["czad", "CO", "tlenek węgla", "zaczadzenie", "monossido", "carbon monoxide"],
      options: ["migraine", "flu", "foodpoisoning"],
      why: {
        pl: "CO wiąże się z hemoglobiną dużo chętniej niż tlen i przesuwa krzywą dysocjacji w lewo, więc tkanki dostają go jeszcze mniej. Zwykły pulsoksymetr nie odróżnia karboksyhemoglobiny od oksyhemoglobiny, dlatego pokazał piękne, fałszywe 99%.",
        en: "CO binds haemoglobin far more eagerly than oxygen does, and shifts the dissociation curve to the left, so tissues get even less. An ordinary pulse oximeter can’t tell carboxyhaemoglobin from oxyhaemoglobin, which is why it showed a lovely, false 99%."
      },
      fact: {
        it: "L’Istituto Superiore di Sanità ha dedicato al monossido di carbonio un podcast. Il titolo: «Un gas silenzioso, invisibile e mortale».",
        pl: "Włoski Istituto Superiore di Sanità poświęcił tlenkowi węgla cały podcast. Tytuł: „Gaz cichy, niewidzialny i śmiertelny”.",
        en: "Italy’s Istituto Superiore di Sanità made a whole podcast about carbon monoxide. Its title: “A silent, invisible and deadly gas”."
      },
      sources: [
        { for: "case", name: "MSD Manual: Carbon Monoxide Poisoning", url: "https://www.msdmanuals.com/professional/injuries-poisoning/poisoning/carbon-monoxide-poisoning" },
        { for: "both", name: "EpiCentro (ISS): Monossido di carbonio", url: "https://www.epicentro.iss.it/ambiente/monossido-carbonio" }
      ]
    },
    {
      id: "celiac",
      title: { pl: "Zdradliwa pasta", en: "The Treacherous Pasta" },
      clues: [
        { type: "symptoms", pl: "26-latka od miesięcy jest zmęczona i ma wzdęcia.", en: "A 26-year-old woman has been tired and bloated for months." },
        { type: "history", pl: "Często ma biegunkę. Schudła 4 kg, choć wcale nie próbowała.", en: "She often has diarrhoea. She has lost 4 kg without trying." },
        { type: "exam", pl: "Jest blada.", en: "She is pale." },
        { type: "tests", pl: "Niedokrwistość z niedoboru żelaza, a do tego mało kwasu foliowego.", en: "Iron deficiency anaemia, with low folate as well." },
        { type: "twist", pl: "Codziennie je makaron, a na przekąskę focaccię.", en: "She eats pasta every day, with focaccia as a snack." },
        { type: "tests", pl: "Przeciwciała tTG-IgA dodatnie. W biopsji dwunastnicy zanik kosmków i przerost krypt.", en: "tTG-IgA antibodies positive. Duodenal biopsy: villous atrophy and crypt hyperplasia." }
      ],
      answer: { pl: "Celiakia", en: "Coeliac disease", it: "Celiachia" },
      aliases: ["celiac disease", "choroba trzewna", "nietolerancja glutenu", "gluten", "celiachia"],
      options: ["ibs", "lactose", "crohn"],
      why: {
        pl: "Fragmenty glutenu (gliadyna) są deamidowane przez transglutaminazę 2 i lepiej pasują wtedy do cząsteczek HLA-DQ2 lub DQ8. Limfocyty T uznają je za wroga, a obrywają kosmki. Mniejsza powierzchnia wchłaniania oznacza mniej żelaza i folianów.",
        en: "Gluten fragments (gliadin) are deamidated by transglutaminase 2 and then fit better into HLA-DQ2 or DQ8. T cells mistake them for an enemy, and the villi take the damage. Less absorbing surface means less iron and folate."
      },
      fact: {
        it: "Si stima che in Italia i celiaci siano circa 600.000, ma alla fine del 2018 i casi diagnosticati erano poco più di 214.000.",
        pl: "Szacuje się, że we Włoszech na celiakię choruje około 600 tysięcy osób, ale pod koniec 2018 roku rozpoznanych było niewiele ponad 214 tysięcy.",
        en: "An estimated 600,000 people in Italy have coeliac disease, but at the end of 2018 only a little over 214,000 had been diagnosed."
      },
      sources: [
        { for: "case", name: "StatPearls: Celiac Disease", url: "https://www.ncbi.nlm.nih.gov/books/NBK441900/" },
        { for: "fact", name: "ISSalute (Istituto Superiore di Sanità): Celiachia", url: "https://www.issalute.it/index.php/la-salute-dalla-a-alla-z-menu/c/celiachia" }
      ]
    },
    {
      id: "graves",
      title: { pl: "Serce na wyścigach", en: "A Heart at the Races" },
      clues: [
        { type: "symptoms", pl: "Grudzień, a 29-latka chodzi w T-shircie, bo ciągle jej gorąco. Serce wali jej jak na wyścigach.", en: "It’s December, and a 29-year-old woman is in a T-shirt because she is always hot. Her heart is pounding as if at the races." },
        { type: "history", pl: "Schudła 6 kg. Nie może spać i wszystko ją denerwuje.", en: "She has lost 6 kg. She can’t sleep and everything makes her nervous." },
        { type: "exam", pl: "Tętno 115/min, drobne drżenie rąk, skóra ciepła i wilgotna.", en: "Pulse 115/min, a fine tremor of the hands, warm and moist skin." },
        { type: "exam", pl: "Szyja z przodu jest równomiernie powiększona, a przez stetoskop słychać nad nią szmer.", en: "The front of her neck is evenly enlarged, and you can hear a bruit over it with your stethoscope." },
        { type: "exam", pl: "Oczy wydają się wysunięte do przodu, a powieki uniesione.", en: "Her eyes seem pushed forward and her eyelids are drawn up." },
        { type: "tests", pl: "TSH niemal zerowe, FT4 wysokie, przeciwciała przeciw receptorowi TSH (TRAb) dodatnie.", en: "TSH almost zero, free T4 high, TSH receptor antibodies (TRAb) positive." }
      ],
      answer: { pl: "Choroba Gravesa-Basedowa", en: "Graves’ disease", it: "Morbo di Basedow-Graves" },
      aliases: ["Graves", "Basedow", "nadczynność tarczycy", "hyperthyroidism", "ipertiroidismo", "Flajani"],
      options: ["hashimoto", "panic", "pheo"],
      why: {
        pl: "Przeciwciała udają TSH: siadają na jego receptorze i każą tarczycy pracować bez przerwy. Przysadka widzi nadmiar hormonów i wycisza TSH. Przeciwciała i cytokiny pobudzają też fibroblasty za oczami, więc tkanki puchną i wypychają gałki do przodu.",
        en: "The antibodies impersonate TSH: they sit on its receptor and order the thyroid to work non-stop. The pituitary sees too much hormone and silences TSH. Antibodies and cytokines also stimulate fibroblasts behind the eyes, so the tissue swells and pushes the eyes forward."
      },
      fact: {
        it: "Tra i primi a descrivere il gozzo esoftalmico ci fu Giuseppe Flajani, chirurgo all’ospedale di Santo Spirito in Sassia, a Roma.",
        pl: "Jednym z pierwszych, którzy opisali wole z wytrzeszczem, był Giuseppe Flajani, chirurg w rzymskim szpitalu Santo Spirito in Sassia.",
        en: "Among the first to describe exophthalmic goitre was Giuseppe Flajani, a surgeon at the Santo Spirito in Sassia hospital in Rome."
      },
      sources: [
        { for: "case", name: "StatPearls: Graves Disease", url: "https://www.ncbi.nlm.nih.gov/books/NBK448195/" },
        { for: "fact", name: "Treccani, Dizionario Biografico: Giuseppe Flaiani", url: "https://www.treccani.it/enciclopedia/giuseppe-flaiani_(Dizionario-Biografico)/" }
      ]
    },
    {
      id: "scurvy",
      title: { pl: "Dieta studenta", en: "The Student Diet" },
      clues: [
        { type: "symptoms", pl: "21-letni student od tygodni jest ospały, nie ma apetytu i bolą go stawy.", en: "A 21-year-old student has been sluggish for weeks, with no appetite and aching joints." },
        { type: "history", pl: "Łatwo robią mu się siniaki, a skaleczenie na goleni nie chce się zagoić.", en: "He bruises easily, and a cut on his shin refuses to heal." },
        { type: "exam", pl: "Dziąsła są spuchnięte i krwawią.", en: "His gums are swollen and bleeding." },
        { type: "exam", pl: "Na nogach drobne wybroczyny, dokładnie wokół mieszków włosowych.", en: "On his legs there are tiny haemorrhages, exactly around the hair follicles." },
        { type: "exam", pl: "Włoski na nogach są poskręcane jak korkociągi.", en: "The hairs on his legs are twisted like corkscrews." },
        { type: "twist", pl: "Od trzech miesięcy żyje na suchym makaronie, tostach i kawie. Ostatni owoc widział na obrazku.", en: "For three months he has lived on plain pasta, toast and coffee. The last fruit he saw was in a picture." }
      ],
      answer: { pl: "Szkorbut (niedobór witaminy C)", en: "Scurvy (vitamin C deficiency)", it: "Scorbuto (carenza di vitamina C)" },
      aliases: ["szkorbut", "gnilec", "scorbuto", "witamina C", "vitamin C deficiency"],
      options: ["itp", "leukemia", "vitk"],
      why: {
        pl: "Witamina C to kofaktor hydroksylaz proliny i lizyny, które stabilizują kolagen. Bez niej kolagen jest słaby, więc pękają drobne naczynia, dziąsła krwawią, a rany się nie goją. Pierwsze objawy pojawiają się po 4–12 tygodniach złej diety.",
        en: "Vitamin C is a cofactor for proline and lysine hydroxylases, which stabilise collagen. Without it collagen is weak, so small vessels break, gums bleed and wounds won’t heal. The first symptoms appear after 4–12 weeks of a poor diet."
      },
      fact: {
        it: "Il nome «ascorbico» contiene la diagnosi: viene da a- privativo e scorb(uto), cioè «contro lo scorbuto».",
        pl: "Nazwa „askorbinowy” zawiera w sobie diagnozę: pochodzi od przeczącego a- i scorb(uto), czyli „przeciw szkorbutowi”.",
        en: "The name “ascorbic” contains the diagnosis: it comes from the negative prefix a- and scorb(uto), meaning “against scurvy”."
      },
      sources: [
        { for: "case", name: "StatPearls: Vitamin C Deficiency", url: "https://www.ncbi.nlm.nih.gov/books/NBK493187/" },
        { for: "fact", name: "Treccani, Vocabolario: ascorbico", url: "https://www.treccani.it/vocabolario/ascorbico/" }
      ]
    },
    {
      id: "malaria",
      title: { pl: "Pamiątka z podróży", en: "A Souvenir from the Trip" },
      clues: [
        { type: "symptoms", pl: "31-latek najpierw trzęsie się z zimna, potem ma wysoką gorączkę, a na koniec oblewa się potem.", en: "A 31-year-old man first shakes with cold, then burns with fever, and finally is drenched in sweat." },
        { type: "history", pl: "Po ataku temperatura wraca do normy. Kolejny przychodzi po dwóch dniach, jak w zegarku.", en: "After an attack his temperature returns to normal. The next one comes two days later, like clockwork." },
        { type: "exam", pl: "Jest blady, a śledziona jest powiększona.", en: "He is pale, and his spleen is enlarged." },
        { type: "tests", pl: "Mało płytek krwi, lekka niedokrwistość, podwyższona bilirubina pośrednia.", en: "Low platelets, mild anaemia, raised indirect bilirubin." },
        { type: "twist", pl: "Dwa tygodnie temu wrócił z podróży po Indiach. O tabletkach ochronnych zapomniał.", en: "Two weeks ago he came back from travelling in India. He forgot his preventive tablets." },
        { type: "tests", pl: "W rozmazie krwi barwionym metodą Giemsy wewnątrz krwinek widać małe pierścienie.", en: "A Giemsa-stained blood smear shows little rings inside the red cells." }
      ],
      answer: { pl: "Malaria", en: "Malaria", it: "Malaria" },
      aliases: ["zimnica", "plasmodium", "zarodziec", "paludyzm"],
      options: ["dengue", "typhoid", "tb"],
      why: {
        pl: "Zarodziec mieszka w krwinkach i namnaża się w stałym rytmie. U Plasmodium vivax cykl trwa zwykle 48 godzin i stąd regularne ataki. Zniszczone krwinki to niedokrwistość i bilirubina, a śledziona, która je usuwa, rośnie.",
        en: "Plasmodium lives inside red cells and multiplies to a steady rhythm. For Plasmodium vivax the cycle is typically 48 hours, hence the regular attacks. Destroyed cells mean anaemia and bilirubin, and the spleen that clears them grows."
      },
      fact: {
        it: "«Malaria» viene da mal’aria, cioè «aria cattiva». Ma nel 1898 Giovanni Battista Grassi, professore a Roma, individuò il vero colpevole: la zanzara Anopheles.",
        pl: "Słowo „malaria” pochodzi od włoskiego mal’aria, czyli „złe powietrze”. Ale w 1898 roku Giovanni Battista Grassi, profesor w Rzymie, wskazał prawdziwego winowajcę: komara Anopheles.",
        en: "“Malaria” comes from mal’aria, meaning “bad air”. But in 1898 Giovanni Battista Grassi, a professor in Rome, identified the real culprit: the Anopheles mosquito."
      },
      sources: [
        { for: "case", name: "StatPearls: Malaria Overview", url: "https://www.ncbi.nlm.nih.gov/books/NBK551711/" },
        { for: "fact", name: "Treccani: Giovanni Battista Grassi", url: "https://www.treccani.it/enciclopedia/giovanni-battista-grassi_(Dizionario-di-Medicina)/" },
        { for: "fact", name: "Treccani, Vocabolario: malaria", url: "https://www.treccani.it/vocabolario/malaria/" }
      ]
    }
  ],

  /* ============== FAMILY DUEL CASES (harder, kept separate) ============== */
  family: [
    {
      id: "botulism",
      title: { pl: "Słoik od cioci", en: "Auntie’s Jar" },
      clues: [
        { type: "symptoms", pl: "45-latek od rana widzi podwójnie, a powieki same mu opadają.", en: "Since this morning a 45-year-old man has been seeing double, and his eyelids keep drooping." },
        { type: "symptoms", pl: "Mówi niewyraźnie i trudno mu przełykać. Ma też zaparcie.", en: "His speech is slurred and he has trouble swallowing. He is constipated too." },
        { type: "exam", pl: "Jest w pełni przytomny, a czucie ma prawidłowe. Źrenice są szerokie i nie reagują na światło.", en: "He is fully alert and his sensation is normal. His pupils are wide and don’t react to light." },
        { type: "exam", pl: "Osłabienie schodzi symetrycznie w dół: twarz, ramiona, potem nogi.", en: "The weakness travels down symmetrically: face, arms, then legs." },
        { type: "tests", pl: "Badanie elektrofizjologiczne: małe potencjały mięśniowe, które rosną po stymulacji tężcowej.", en: "Electrophysiology: small muscle potentials that grow after tetanic stimulation." },
        { type: "twist", pl: "Dwa dni temu otworzył słoik domowych warzyw w oleju od cioci.", en: "Two days ago he opened a jar of his aunt’s home-preserved vegetables in oil." }
      ],
      answer: { pl: "Botulizm (zatrucie jadem kiełbasianym)", en: "Botulism", it: "Botulismo" },
      aliases: ["jad kiełbasiany", "botulismo", "clostridium botulinum", "botulinum"],
      options: ["myasthenia", "gbs", "stroke"],
      why: {
        pl: "Toksyna przecina białka SNARE, bez których pęcherzyki z acetylocholiną nie połączą się z błoną. Sygnał nie dociera do mięśni. Zaczyna się od nerwów czaszkowych i schodzi w dół, odwrotnie niż typowo w zespole Guillaina-Barrégo.",
        en: "The toxin cuts SNARE proteins, and without them acetylcholine vesicles can’t fuse with the membrane. The signal never reaches the muscle. It starts with the cranial nerves and descends, the opposite of typical Guillain-Barré syndrome."
      },
      fact: {
        it: "Tra il 2001 e il 2024 in Italia sono stati confermati in laboratorio 574 casi di botulismo: 526 erano di origine alimentare.",
        pl: "W latach 2001–2024 we Włoszech potwierdzono laboratoryjnie 574 przypadki botulizmu, z czego 526 pochodziło z żywności.",
        en: "Between 2001 and 2024, 574 cases of botulism were laboratory-confirmed in Italy, and 526 of them came from food."
      },
      sources: [
        { for: "case", name: "StatPearls: Botulism", url: "https://www.ncbi.nlm.nih.gov/books/NBK459273/" },
        { for: "fact", name: "Italpress / La Discussione", url: "https://ladiscussione.com/379324/news-italpress/botulino-dal-2001-al-2024-segnalati-1-276-casi-in-italia/" }
      ]
    },
    {
      id: "thaltrait",
      title: { pl: "Żelazo, które nie działa", en: "The Iron That Didn’t Work" },
      clues: [
        { type: "symptoms", pl: "27-latka czuje się świetnie. Trafia do ciebie tylko dlatego, że chciała oddać krew i coś się nie zgadzało.", en: "A 27-year-old woman feels great. She is only here because she tried to donate blood and something didn’t add up." },
        { type: "history", pl: "Od lat słyszy, że ma „lekką anemię”, i dostaje żelazo. Nigdy nie pomogło. Jej mama ma to samo.", en: "For years she has been told she has “mild anaemia” and given iron. It never helped. Her mother has the same thing." },
        { type: "exam", pl: "Badanie całkowicie prawidłowe.", en: "A completely normal examination." },
        { type: "tests", pl: "Hemoglobina 11,2 g/dl, MCV tylko 64 fl, ale erytrocytów jest… więcej niż w normie.", en: "Haemoglobin 11.2 g/dL, MCV only 64 fL, yet the red cell count is… above normal." },
        { type: "tests", pl: "Ferrytyna prawidłowa. W rozmazie krwinki tarczowate i nakrapianie zasadochłonne.", en: "Ferritin is normal. The smear shows target cells and basophilic stippling." },
        { type: "tests", pl: "HbA2: 5,2% (norma do około 3,5%).", en: "HbA2: 5.2% (normal is up to about 3.5%)." }
      ],
      answer: { pl: "Nosicielstwo beta-talasemii", en: "Beta-thalassaemia trait", it: "Trait beta-talassemico (microcitemia)" },
      aliases: ["talasemia", "thalassemia minor", "beta thalassemia", "talassemia", "microcitemia", "niedokrwistość śródziemnomorska"],
      options: ["ironanemia", "chronicanemia", "sideroblastic"],
      why: {
        pl: "Jeden uszkodzony gen beta-globiny daje mniej HbA, więc krwinki są małe, ale szpik robi ich dużo. Wskaźnik Mentzera (MCV podzielone przez liczbę erytrocytów) poniżej 13 przemawia za talasemią. HbA2 rośnie, bo łańcuchy alfa łączą się z delta.",
        en: "One faulty beta-globin gene means less HbA, so the cells are small, but the marrow makes plenty of them. A Mentzer index (MCV divided by red cell count) below 13 favours thalassaemia. HbA2, built from alpha and delta chains, takes a bigger share."
      },
      fact: {
        it: "Il Centro di Studi della Microcitemia di Roma nacque nel 1954. Dal 1975 cercava i portatori anche tra i ragazzi di terza media.",
        pl: "Rzymskie Centrum Badań nad Mikrocytemią powstało w 1954 roku. Od 1975 szukało nosicieli także wśród uczniów trzeciej klasy gimnazjum (scuola media).",
        en: "Rome’s Centre for Microcythaemia Studies was founded in 1954. From 1975 it also looked for carriers among pupils in the third year of middle school."
      },
      sources: [
        { for: "case", name: "StatPearls: Beta Thalassemia", url: "https://www.ncbi.nlm.nih.gov/books/NBK531481/" },
        { for: "fact", name: "MicrocitemieLAB: la storia del Centro", url: "https://www.microcitemielab.info/chi-siamo/la-storia-del-centro-studi-microcitemie/" }
      ]
    },
    {
      id: "duchenne",
      title: { pl: "Chłopiec, który nie lubił schodów", en: "The Boy Who Hated Stairs" },
      clues: [
        { type: "symptoms", pl: "4-latek często się przewraca i nie nadąża za kolegami.", en: "A 4-year-old boy often falls and can’t keep up with his friends." },
        { type: "history", pl: "Chodzi na palcach i nie znosi schodów. Brat jego mamy jeździł na wózku, zanim skończył 12 lat.", en: "He walks on tiptoe and hates stairs. His mother’s brother was using a wheelchair before he turned 12." },
        { type: "exam", pl: "Kaczkowaty chód. Najsłabsze są mięśnie ud i bioder.", en: "A waddling gait. The thigh and hip muscles are the weakest." },
        { type: "exam", pl: "Łydki wyglądają jak u małego piłkarza, choć uda są szczupłe.", en: "His calves look like a little footballer’s, although his thighs are thin." },
        { type: "tests", pl: "Kinaza kreatynowa (CK) 15 razy powyżej normy.", en: "Creatine kinase (CK) is 15 times the upper limit of normal." },
        { type: "tests", pl: "Badanie genetyczne: delecja w ogromnym genie na chromosomie Xp21.", en: "Genetic test: a deletion in an enormous gene on chromosome Xp21." }
      ],
      answer: { pl: "Dystrofia mięśniowa Duchenne’a", en: "Duchenne muscular dystrophy", it: "Distrofia muscolare di Duchenne" },
      aliases: ["DMD", "Duchenne", "dystrofia", "distrofia", "dystrofinopatia"],
      options: ["sma", "cp", "myositis"],
      why: {
        pl: "Dystrofina łączy szkielet komórki mięśniowej z jej otoczeniem. Bez niej błona pęka przy skurczach, a CK ucieka do krwi. Mięsień zastępują tłuszcz i tkanka włóknista, stąd pozornie potężne łydki. Gen leży na X, więc chorują głównie chłopcy.",
        en: "Dystrophin links the muscle cell’s skeleton to its surroundings. Without it the membrane tears as the muscle works, and CK leaks into the blood. Fat and fibrous tissue replace muscle, hence the seemingly mighty calves. The gene is on X, so mostly boys are affected."
      },
      fact: {
        it: "Già nel 1836, 32 anni prima di Duchenne, il medico napoletano Gaetano Conte descrisse due casi di questa malattia.",
        pl: "Już w 1836 roku, 32 lata przed Duchenne’em, neapolitański lekarz Gaetano Conte opisał dwa przypadki tej choroby.",
        en: "Back in 1836, 32 years before Duchenne, the Neapolitan physician Gaetano Conte described two cases of this disease."
      },
      sources: [
        { for: "case", name: "StatPearls: Duchenne Muscular Dystrophy", url: "https://www.ncbi.nlm.nih.gov/books/NBK482346/" },
        { for: "fact", name: "Thirty years of Acta Myologica (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3185834/" }
      ]
    },
    {
      id: "brucellosis",
      title: { pl: "Ser z gór", en: "The Mountain Cheese" },
      clues: [
        { type: "symptoms", pl: "40-latek od tygodni ma gorączkę, która przychodzi i odchodzi, i mocno się poci.", en: "For weeks a 40-year-old man has had a fever that comes and goes, with heavy sweating." },
        { type: "history", pl: "Ból wędruje po stawach. Żona mówi, że jego pot pachnie mokrym sianem.", en: "The pain wanders from joint to joint. His wife says his sweat smells of wet hay." },
        { type: "exam", pl: "Powiększona śledziona i bolesność stawu krzyżowo-biodrowego.", en: "An enlarged spleen, and a tender sacroiliac joint." },
        { type: "tests", pl: "Neutropenia, niedokrwistość i podwyższone enzymy wątrobowe.", en: "Neutropenia, anaemia and raised liver enzymes." },
        { type: "twist", pl: "Na wakacjach na Sycylii zajadał się świeżym serem z niepasteryzowanego koziego mleka.", en: "On holiday in Sicily he feasted on fresh cheese made from unpasteurised goat’s milk." },
        { type: "tests", pl: "Po ponad tygodniu z posiewu krwi rosną małe Gram-ujemne pałeczkoziarenkowce. Test z różem bengalskim dodatni.", en: "After more than a week, small Gram-negative coccobacilli grow from his blood. The Rose Bengal test is positive." }
      ],
      answer: { pl: "Bruceloza", en: "Brucellosis", it: "Brucellosi" },
      aliases: ["gorączka maltańska", "Malta fever", "undulant fever", "febbre maltese", "brucella"],
      options: ["tb", "lyme", "endocarditis"],
      why: {
        pl: "Brucella żyje wewnątrz komórek i chowa się w układzie siateczkowo-śródbłonkowym: w śledzionie, wątrobie i szpiku. Dlatego posiew szpiku wykrywa ją częściej niż posiew krwi. Rośnie powoli, więc warto uprzedzić laboratorium.",
        en: "Brucella lives inside cells and hides in the reticuloendothelial system: spleen, liver and marrow. That is why marrow culture finds it more often than blood culture. It grows slowly, so it’s worth warning the lab."
      },
      fact: {
        it: "In Italia la brucellosi è soggetta a denuncia obbligatoria dal 1934. Oggi persiste soprattutto nel Sud e in Sicilia.",
        pl: "We Włoszech bruceloza podlega obowiązkowemu zgłaszaniu od 1934 roku. Dziś utrzymuje się głównie na południu i na Sycylii.",
        en: "Brucellosis has been a notifiable disease in Italy since 1934. Today it persists mainly in the south and in Sicily."
      },
      sources: [
        { for: "case", name: "StatPearls: Brucellosis", url: "https://www.ncbi.nlm.nih.gov/books/NBK441831/" },
        { for: "fact", name: "ISSalute (Istituto Superiore di Sanità): Brucellosi", url: "https://www.issalute.it/index.php/la-salute-dalla-a-alla-z-menu/b/brucellosi.html" }
      ]
    },
    {
      id: "lead",
      title: { pl: "Sekret garncarza", en: "The Potter’s Secret" },
      clues: [
        { type: "symptoms", pl: "48-latka od miesięcy męczą bóle brzucha i zaparcia.", en: "A 48-year-old man has had abdominal pain and constipation for months." },
        { type: "history", pl: "Ostatnio wykryto u niego nadciśnienie, a zaraz potem dopadł go atak dny.", en: "He was recently found to have high blood pressure, and then came an attack of gout." },
        { type: "exam", pl: "Prawa dłoń opada: nie potrafi unieść nadgarstka.", en: "His right hand droops: he can’t lift his wrist." },
        { type: "tests", pl: "Niedokrwistość.", en: "Anaemia." },
        { type: "tests", pl: "W rozmazie krwi: nakrapianie zasadochłonne erytrocytów.", en: "The blood smear shows basophilic stippling of the red cells." },
        { type: "twist", pl: "W wolnych chwilach lepi ceramikę i sam miesza szkliwo według starej receptury z metalem.", en: "In his free time he makes pottery and mixes his own glaze from an old recipe with metal in it." }
      ],
      answer: { pl: "Zatrucie ołowiem (ołowica)", en: "Lead poisoning", it: "Avvelenamento da piombo (saturnismo)" },
      aliases: ["ołowica", "ołów", "lead toxicity", "plumbism", "saturnismo", "piombo", "Pb"],
      options: ["porphyria", "arsenic", "ibs"],
      why: {
        pl: "Ołów hamuje syntezę hemu i 5′-nukleotydazę pirymidynową, więc w krwinkach zostają resztki RNA. To właśnie te niebieskie kropki. Uszkadza też nerwy ruchowe (opadająca dłoń), podnosi ciśnienie i sprzyja „dnie saturnijskiej”.",
        en: "Lead blocks haem synthesis and pyrimidine 5′-nucleotidase, so scraps of RNA stay in the red cells. Those are the blue dots. It also damages motor nerves (the drooping wrist), raises blood pressure and promotes “saturnine gout”."
      },
      fact: {
        it: "Bernardino Ramazzini, padre della medicina del lavoro, pubblicò a Modena nel 1700 il De morbis artificum diatriba. Vi descrisse anche le intossicazioni da piombo dei ceramisti.",
        pl: "Bernardino Ramazzini, ojciec medycyny pracy, wydał w Modenie w 1700 roku „De morbis artificum diatriba”. Opisał tam między innymi zatrucia ołowiem u ceramików.",
        en: "Bernardino Ramazzini, the father of occupational medicine, published De morbis artificum diatriba in Modena in 1700. In it he described, among others, lead poisoning in potters."
      },
      sources: [
        { for: "case", name: "StatPearls: Lead Toxicity", url: "https://www.ncbi.nlm.nih.gov/books/NBK541097/" },
        { for: "fact", name: "Scienza in rete: Bernardino Ramazzini", url: "https://www.scienzainrete.it/articoli/bernardino-ramazzini-primo-medico-lavoratori/" }
      ]
    },
    {
      id: "acromegaly",
      title: { pl: "Za ciasny pierścionek", en: "The Ring That Stopped Fitting" },
      clues: [
        { type: "symptoms", pl: "44-latkę często boli głowa i nadmiernie pocą jej się dłonie.", en: "A 44-year-old woman has frequent headaches and very sweaty palms." },
        { type: "history", pl: "Chrapie jak lokomotywa, a w nocy drętwieją jej palce. Obrączka, noszona od lat, przestała pasować.", en: "She snores like a train, and her fingers go numb at night. The wedding ring she has worn for years no longer fits." },
        { type: "exam", pl: "Ciśnienie 150/95. Skóra gruba i tłusta, głos wyraźnie niższy niż kiedyś.", en: "Blood pressure 150/95. Thick, oily skin, and a voice clearly deeper than it used to be." },
        { type: "exam", pl: "Duży nos, wysunięta żuchwa i coraz większe przerwy między zębami.", en: "A large nose, a jutting jaw and widening gaps between her teeth." },
        { type: "exam", pl: "Nie widzi tego, co dzieje się po bokach: niedowidzenie połowicze dwuskroniowe.", en: "She can’t see what is happening at the sides: bitemporal hemianopia." },
        { type: "tests", pl: "Wysokie IGF-1. Po wypiciu 75 g glukozy hormon wzrostu wcale nie spada.", en: "High IGF-1. After drinking 75 g of glucose, her growth hormone doesn’t fall." }
      ],
      answer: { pl: "Akromegalia", en: "Acromegaly", it: "Acromegalia" },
      aliases: ["nadmiar hormonu wzrostu", "growth hormone excess", "GH", "gruczolak przysadki"],
      options: ["cushing", "hypothyroid", "pcos"],
      why: {
        pl: "Najczęściej winny jest gruczolak przysadki wydzielający GH. Wątroba odpowiada IGF-1, a tkanki rosną. Kości na długość już nie mogą, bo chrząstki wzrostowe są zamknięte. Guz uciska skrzyżowanie nerwów wzrokowych, stąd ubytki po bokach.",
        en: "The usual culprit is a pituitary adenoma making GH. The liver answers with IGF-1, and tissues grow. Bones can’t lengthen any more because the growth plates have closed. The tumour presses on the optic chiasm, hence the missing side vision."
      },
      fact: {
        it: "Secondo la Treccani, il primo a descrivere l’acromegalia fu Andrea Verga, che la chiamò «prosopectasia». È considerato il padre della psichiatria italiana.",
        pl: "Według encyklopedii Treccani akromegalię pierwszy opisał Andrea Verga, który nazwał ją „prosopectasia”. Uchodzi za ojca włoskiej psychiatrii.",
        en: "According to the Treccani encyclopaedia, acromegaly was first described by Andrea Verga, who called it “prosopectasia”. He is considered the father of Italian psychiatry."
      },
      sources: [
        { for: "case", name: "StatPearls: Acromegaly", url: "https://www.ncbi.nlm.nih.gov/books/NBK431086/" },
        { for: "fact", name: "Treccani, Dizionario Biografico: Andrea Verga", url: "https://www.treccani.it/enciclopedia/andrea-verga_(Dizionario-Biografico)/" }
      ]
    }
  ],

  /* ============ DECOYS: wrong answers that fill the search list ============
     Format: id: [Polish, English, Italian, "extra search words"]            */
  decoys: {
    gastroenteritis: ["Nieżyt żołądkowo-jelitowy (grypa żołądkowa)", "Gastroenteritis", "Gastroenterite", "jelitówka stomach flu"],
    ectopic: ["Ciąża pozamaciczna", "Ectopic pregnancy", "Gravidanza ectopica", "ciąża ektopowa"],
    crohn: ["Choroba Leśniowskiego-Crohna", "Crohn’s disease", "Morbo di Crohn", "IBD"],
    uc: ["Wrzodziejące zapalenie jelita grubego", "Ulcerative colitis", "Colite ulcerosa", "WZJG IBD"],
    otitisexterna: ["Zapalenie ucha zewnętrznego", "Otitis externa", "Otite esterna", "ucho pływaka swimmer’s ear"],
    meningitis: ["Zapalenie opon mózgowo-rdzeniowych", "Meningitis", "Meningite", ""],
    teething: ["Ząbkowanie", "Teething", "Dentizione", "zęby"],
    insipidus: ["Moczówka prosta", "Arginine vasopressin deficiency (diabetes insipidus)", "Diabete insipido", "ADH wazopresyna"],
    t2d: ["Cukrzyca typu 2", "Type 2 diabetes", "Diabete di tipo 2", "T2D"],
    hyperthyroid_adenoma: ["Toksyczny gruczolak tarczycy", "Toxic thyroid adenoma", "Adenoma tossico della tiroide", "guzek"],
    spherocytosis: ["Sferocytoza wrodzona", "Hereditary spherocytosis", "Sferocitosi ereditaria", ""],
    hepatitis: ["Wirusowe zapalenie wątroby", "Viral hepatitis", "Epatite virale", "WZW żółtaczka"],
    aiha: ["Niedokrwistość autoimmunohemolityczna", "Autoimmune haemolytic anaemia", "Anemia emolitica autoimmune", "AIHA hemolytic anemia"],
    sicklecell: ["Niedokrwistość sierpowatokrwinkowa", "Sickle cell disease", "Anemia falciforme", "sierp"],
    septicarthritis: ["Septyczne zapalenie stawu", "Septic arthritis", "Artrite settica", "bakteryjne zapalenie stawu"],
    pseudogout: ["Chondrokalcynoza (dna rzekoma)", "Pseudogout (CPPD)", "Pseudogotta (condrocalcinosi)", "pirofosforan"],
    ra: ["Reumatoidalne zapalenie stawów", "Rheumatoid arthritis", "Artrite reumatoide", "RZS RA"],
    oa: ["Choroba zwyrodnieniowa stawów", "Osteoarthritis", "Artrosi", ""],
    strep: ["Angina paciorkowcowa", "Strep throat", "Faringite streptococcica", "paciorkowiec tonsillitis"],
    flu: ["Grypa", "Influenza (flu)", "Influenza", ""],
    lymphoma: ["Chłoniak Hodgkina", "Hodgkin lymphoma", "Linfoma di Hodgkin", "ziarnica"],
    stroke: ["Udar mózgu", "Stroke", "Ictus", "apopleksja"],
    ramsayhunt: ["Zespół Ramsaya Hunta", "Ramsay Hunt syndrome", "Sindrome di Ramsay Hunt", "półpasiec uszny zoster"],
    trigeminal: ["Neuralgia nerwu trójdzielnego", "Trigeminal neuralgia", "Nevralgia del trigemino", ""],
    migraine: ["Migrena", "Migraine", "Emicrania", "ból głowy headache"],
    foodpoisoning: ["Zatrucie pokarmowe (Salmonella)", "Food poisoning (Salmonella)", "Intossicazione alimentare (Salmonella)", "salmonelloza"],
    ibs: ["Zespół jelita drażliwego", "Irritable bowel syndrome", "Sindrome dell’intestino irritabile", "IBS"],
    lactose: ["Nietolerancja laktozy", "Lactose intolerance", "Intolleranza al lattosio", "mleko milk"],
    hashimoto: ["Choroba Hashimoto", "Hashimoto’s thyroiditis", "Tiroidite di Hashimoto", "tarczyca"],
    hypothyroid: ["Niedoczynność tarczycy", "Hypothyroidism", "Ipotiroidismo", ""],
    panic: ["Zespół lęku napadowego", "Panic disorder", "Disturbo di panico", "atak paniki"],
    pheo: ["Guz chromochłonny (pheochromocytoma)", "Phaeochromocytoma", "Feocromocitoma", "nadnercza pheochromocytoma"],
    itp: ["Małopłytkowość immunologiczna", "Immune thrombocytopenia (ITP)", "Trombocitopenia immune", "ITP"],
    leukemia: ["Ostra białaczka", "Acute leukaemia", "Leucemia acuta", "leukemia"],
    vitk: ["Niedobór witaminy K", "Vitamin K deficiency", "Carenza di vitamina K", ""],
    dengue: ["Denga", "Dengue", "Dengue", ""],
    typhoid: ["Dur brzuszny", "Typhoid fever", "Febbre tifoide", "tyfus"],
    tb: ["Gruźlica", "Tuberculosis", "Tubercolosi", "TB"],
    myasthenia: ["Miastenia", "Myasthenia gravis", "Miastenia gravis", ""],
    gbs: ["Zespół Guillaina-Barrégo", "Guillain-Barré syndrome", "Sindrome di Guillain-Barré", "GBS"],
    ms: ["Stwardnienie rozsiane", "Multiple sclerosis", "Sclerosi multipla", "SM MS"],
    ironanemia: ["Niedokrwistość z niedoboru żelaza", "Iron deficiency anaemia", "Anemia da carenza di ferro", "anemia sideropenica"],
    chronicanemia: ["Niedokrwistość chorób przewlekłych", "Anaemia of chronic disease", "Anemia da malattia cronica", "anemia"],
    sideroblastic: ["Niedokrwistość syderoblastyczna", "Sideroblastic anaemia", "Anemia sideroblastica", "anemia"],
    b12: ["Niedokrwistość z niedoboru witaminy B12", "Vitamin B12 deficiency anaemia", "Anemia da carenza di vitamina B12", "Addisona-Biermera pernicious"],
    sma: ["Rdzeniowy zanik mięśni", "Spinal muscular atrophy", "Atrofia muscolare spinale", "SMA"],
    cp: ["Mózgowe porażenie dziecięce", "Cerebral palsy", "Paralisi cerebrale infantile", "MPD"],
    myositis: ["Zapalenie skórno-mięśniowe", "Dermatomyositis", "Dermatomiosite", "polymyositis"],
    lyme: ["Borelioza", "Lyme disease", "Malattia di Lyme", "kleszcz"],
    endocarditis: ["Infekcyjne zapalenie wsierdzia", "Infective endocarditis", "Endocardite infettiva", "IZW"],
    porphyria: ["Ostra porfiria przerywana", "Acute intermittent porphyria", "Porfiria acuta intermittente", ""],
    arsenic: ["Zatrucie arsenem", "Arsenic poisoning", "Avvelenamento da arsenico", ""],
    cushing: ["Zespół Cushinga", "Cushing’s syndrome", "Sindrome di Cushing", "kortyzol"],
    addison: ["Choroba Addisona", "Addison’s disease", "Morbo di Addison", "nadnercza"],
    pcos: ["Zespół policystycznych jajników", "Polycystic ovary syndrome", "Sindrome dell’ovaio policistico", "PCOS"],
    mi: ["Zawał serca", "Heart attack (myocardial infarction)", "Infarto miocardico", "STEMI"],
    heartfailure: ["Niewydolność serca", "Heart failure", "Scompenso cardiaco", ""],
    pericarditis: ["Zapalenie osierdzia", "Pericarditis", "Pericardite", ""],
    pe: ["Zatorowość płucna", "Pulmonary embolism", "Embolia polmonare", ""],
    pneumonia: ["Zapalenie płuc", "Pneumonia", "Polmonite", ""],
    asthma: ["Astma", "Asthma", "Asma", ""],
    copd: ["Przewlekła obturacyjna choroba płuc", "COPD", "BPCO", "POChP"],
    pancreatitis: ["Ostre zapalenie trzustki", "Acute pancreatitis", "Pancreatite acuta", ""],
    gallstones: ["Kamica żółciowa", "Gallstones", "Calcoli biliari", "woreczek żółciowy"],
    ulcer: ["Choroba wrzodowa", "Peptic ulcer disease", "Ulcera peptica", "wrzody Helicobacter"],
    kidneystone: ["Kamica nerkowa", "Kidney stones", "Calcolosi renale", "kolka nerkowa"],
    uti: ["Zakażenie układu moczowego", "Urinary tract infection", "Infezione delle vie urinarie", "ZUM UTI"],
    nephrotic: ["Zespół nerczycowy", "Nephrotic syndrome", "Sindrome nefrosica", ""],
    epilepsy: ["Padaczka", "Epilepsy", "Epilessia", ""],
    parkinson: ["Choroba Parkinsona", "Parkinson’s disease", "Malattia di Parkinson", ""],
    carpaltunnel: ["Zespół cieśni nadgarstka", "Carpal tunnel syndrome", "Sindrome del tunnel carpale", "nerw pośrodkowy"],
    measles: ["Odra", "Measles", "Morbillo", ""],
    chickenpox: ["Ospa wietrzna", "Chickenpox", "Varicella", ""],
    lupus: ["Toczeń rumieniowaty układowy", "Systemic lupus erythematosus", "Lupus eritematoso sistemico", "SLE"],
    rickets: ["Krzywica", "Rickets", "Rachitismo", "witamina D"],
    cysticfibrosis: ["Mukowiscydoza", "Cystic fibrosis", "Fibrosi cistica", "CF"],
    wilson: ["Choroba Wilsona", "Wilson’s disease", "Malattia di Wilson", "miedź copper"],
    marfan: ["Zespół Marfana", "Marfan syndrome", "Sindrome di Marfan", ""],
    tetanus: ["Tężec", "Tetanus", "Tetano", ""],
    toothabscess: ["Ropień zęba", "Dental abscess", "Ascesso dentale", ""]
  }
};
