/* ============================================================================
   THE GINGERBREAD LAB: ANATOMY, HISTOLOGY AND FIRST-YEAR QUESTIONS
   ----------------------------------------------------------------------------
   Easier questions: "What am I?" Four answers are always on show.
   Edit any text between the quotation marks. If a text itself needs a quote
   mark, use „ ” or ’ rather than ".

   Each question has:
     group     "anatomy", "bones", "circulation", "basics" or "histology"
               (which tray the gingerbread sits on)
     title     shown before the answer is known, so don't give it away
     clues     4 clues, hardest first. type: where | looks | job | clinic | name
     answer    in Polish, English and Italian
     options   3 wrong answers: ids from "terms" below, or ids of other questions
     why, fact, sources   as in cases.js
   \u00AD inside a long word marks where it may be split at the end of a line.
   Keep the ids unchanged: saved progress depends on them.
   ========================================================================== */
(() => {
const OS = "https://openstax.org/books/anatomy-and-physiology-2e/pages/";
const NB = "https://www.ncbi.nlm.nih.gov/books/";
const TR = "https://www.treccani.it/";
const BIO = "_(Dizionario-Biografico)/";

window.DD.lab = [

  /* ============================== ANATOMY ============================== */
  {
    id: "lungs", group: "anatomy",
    title: { pl: "Nierówna para", en: "The Uneven Pair" },
    clues: [
      { type: "looks", pl: "Jesteśmy parą, ale nie bliźniakami: prawe jest krótsze i szersze, a lewe zajmuje mniej miejsca.", en: "We’re a pair, but not twins: the right one is shorter and wider, and the left one takes up less space." },
      { type: "looks", pl: "Prawe ma trzy płaty, lewe tylko dwa.", en: "The right one has three lobes, the left one only two." },
      { type: "where", pl: "Lewe ma wcięcie, w którym mieści się serce. Podstawą opieramy się o przeponę.", en: "The left one has a notch that makes room for the heart. Our bases rest on the diaphragm." },
      { type: "job", pl: "W naszych pęcherzykach tlen przechodzi do krwi, a dwutlenek węgla z niej ucieka.", en: "In our alveoli, oxygen passes into the blood and carbon dioxide leaves it." }
    ],
    answer: { pl: "Płuca", en: "The lungs", it: "Polmoni" },
    options: ["kidney", "thyroid", "liver"],
    why: {
      pl: "Lewe płuco ustępuje miejsca sercu, dlatego ma tylko dwa płaty i wcięcie sercowe. Pęcherzyki mają około 200 μm średnicy. Komórki typu II wydzielają surfaktant, który zmniejsza w nich napięcie powierzchniowe.",
      en: "The left lung makes room for the heart, so it has only two lobes and a cardiac notch. Alveoli are about 200 μm across. Type II cells secrete surfactant, which lowers the surface tension inside them."
    },
    fact: {
      it: "Nel 1661 Marcello Malpighi descrisse gli alveoli circondati da una rete di capillari. Li aveva osservati al microscopio nel polmone di una rana.",
      pl: "W 1661 roku Marcello Malpighi opisał pęcherzyki płucne otoczone siecią naczyń włosowatych. Zobaczył je pod mikroskopem w płucu żaby.",
      en: "In 1661 Marcello Malpighi described alveoli surrounded by a network of capillaries. He had seen them under the microscope in a frog’s lung."
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: The Lungs", url: OS + "22-2-the-lungs" },
      { for: "case", name: "OpenStax: Organs and Structures of the Respiratory System", url: OS + "22-1-organs-and-structures-of-the-respiratory-system" },
      { for: "fact", name: "Treccani: Marcello Malpighi", url: TR + "enciclopedia/marcello-malpighi" + BIO }
    ]
  },
  {
    id: "femur", group: "anatomy",
    title: { pl: "Jedna czwarta Ciebie", en: "A Quarter of You" },
    clues: [
      { type: "looks", pl: "Moja długość to mniej więcej jedna czwarta wzrostu człowieka.", en: "My length is roughly a quarter of a person’s height." },
      { type: "looks", pl: "Mam okrągłą głowę, wąską szyjkę i dwa krętarze: większy i mniejszy.", en: "I have a round head, a narrow neck and two trochanters: a greater and a lesser one." },
      { type: "clinic", pl: "Często łamię się właśnie w szyjce.", en: "My neck is a common place for me to break." },
      { type: "where", pl: "U góry siedzę w panewce miednicy, a na dole spotykam piszczel i rzepkę.", en: "At the top I sit in the socket of the hip bone, and at the bottom I meet the tibia and the kneecap." }
    ],
    answer: { pl: "Kość udowa", en: "Femur (thigh bone)", it: "Femore" },
    options: ["tibia", "humerus", "fibula"],
    why: {
      pl: "To najdłuższa i najmocniejsza kość ciała, a zarazem jedyna kość uda. Krętarze to miejsca przyczepu mięśni.",
      en: "It is the longest and strongest bone in the body, and the only bone of the thigh. The trochanters are where muscles attach."
    },
    fact: {
      it: "Nei «Discorsi» del 1638 Galileo disegnò un osso allungato tre volte: per reggere un animale più grande, doveva diventare sproporzionatamente grosso.",
      pl: "W „Discorsi” z 1638 roku Galileusz narysował kość wydłużoną trzykrotnie: żeby utrzymać większe zwierzę, musiała stać się nieproporcjonalnie gruba.",
      en: "In his “Discorsi” of 1638 Galileo drew a bone made three times longer: to support a larger animal, it had to become disproportionately thick."
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: Bones of the Lower Limb", url: OS + "8-4-bones-of-the-lower-limb" },
      { for: "fact", name: "Wikisource: Galileo, Discorsi, Giornata seconda", url: "https://it.wikisource.org/wiki/Discorsi_e_dimostrazioni_matematiche_intorno_a_due_nuove_scienze/Qual_potesse_esser_la_causa_di_tal_coerenza._Giornata_seconda" }
    ]
  },
  {
    id: "liver", group: "anatomy",
    title: { pl: "Fabryka pod żebrami", en: "The Factory Under the Ribs" },
    clues: [
      { type: "looks", pl: "Krew dostaję z dwóch stron: tętnica przynosi tlen, a żyła wrotna składniki odżywcze z jelit.", en: "My blood comes from two sides: an artery brings oxygen, and the portal vein brings nutrients from the gut." },
      { type: "where", pl: "Leżę tuż pod przeponą, po prawej stronie, pod osłoną żeber.", en: "I lie just under the diaphragm, on the right, sheltered by the ribs." },
      { type: "looks", pl: "Jestem największym gruczołem ciała i ważę około półtora kilograma.", en: "I’m the largest gland in the body and weigh about one and a half kilograms." },
      { type: "job", pl: "Produkuję żółć, mniej więcej litr dziennie.", en: "I make bile, about a litre of it a day." }
    ],
    answer: { pl: "Wątroba", en: "The liver", it: "Fegato" },
    options: ["spleen", "pancreas", "stomach"],
    why: {
      pl: "Cała krew z przewodu pokarmowego przepływa najpierw przez wątrobę. Hepatocyty wydzielają żółć, która rozbija duże krople tłuszczu na mniejsze, czyli go emulguje.",
      en: "All the blood from the digestive tract passes through the liver first. Hepatocytes secrete bile, which breaks large drops of fat into smaller ones: that is emulsification."
    },
    fact: {
      it: "La parola «fegato» nasce in cucina: viene da «iecur ficatum», il fegato degli animali ingrassati con i fichi.",
      pl: "Słowo „fegato” narodziło się w kuchni: pochodzi od „iecur ficatum”, czyli wątroby zwierząt tuczonych figami.",
      en: "The word “fegato” was born in the kitchen: it comes from “iecur ficatum”, the liver of animals fattened on figs."
    },
    sources: [
      { for: "case", name: "OpenStax: The Liver, Pancreas, and Gallbladder", url: OS + "23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder" },
      { for: "both", name: "Treccani, Vocabolario: fegato", url: TR + "vocabolario/fegato/" }
    ]
  },
  {
    id: "diaphragm", group: "anatomy",
    title: { pl: "Podłoga i sufit", en: "A Floor and a Ceiling" },
    clues: [
      { type: "where", pl: "Dla sąsiadów z góry jestem podłogą, a dla sąsiadów z dołu sufitem.", en: "To my upstairs neighbours I’m the floor. To my downstairs neighbours I’m the ceiling." },
      { type: "looks", pl: "W spoczynku mam kształt kopuły.", en: "At rest I’m shaped like a dome." },
      { type: "looks", pl: "Mam trzy otwory. Przechodzą przez nie żyła główna dolna, przełyk i aorta.", en: "I have three openings. The inferior vena cava, the oesophagus and the aorta pass through them." },
      { type: "job", pl: "Gdy się kurczę, obniżam się i robisz wdech.", en: "When I contract, I move down and you breathe in." }
    ],
    answer: { pl: "Przepona", en: "The diaphragm", it: "Diaframma" },
    options: ["intercostals", "peritoneum", "pleura"],
    why: {
      pl: "Przepona oddziela klatkę piersiową od jamy brzusznej. Gdy się kurczy, obniża się, klatka piersiowa się powiększa i płuca się rozprężają.",
      en: "The diaphragm separates the chest from the abdomen. When it contracts it moves down, the chest cavity grows and the lungs expand."
    },
    fact: {
      it: "«Diaframma» viene da un verbo greco che significa «separare»: proprio quello che fa tra torace e addome.",
      pl: "„Diaframma” pochodzi od greckiego czasownika, który znaczy „oddzielać”. Właśnie to robi między klatką piersiową a brzuchem.",
      en: "“Diaframma” comes from a Greek verb meaning “to separate”: exactly what it does between chest and abdomen."
    },
    sources: [
      { for: "case", name: "OpenStax: Muscles of the Abdominal Wall and Thorax", url: OS + "11-4-axial-muscles-of-the-abdominal-wall-and-thorax" },
      { for: "case", name: "OpenStax: The Process of Breathing", url: OS + "22-3-the-process-of-breathing" },
      { for: "fact", name: "Treccani, Vocabolario: diaframma", url: TR + "vocabolario/diaframma/" }
    ]
  },
  {
    id: "kidney", group: "anatomy",
    title: { pl: "Para wielkości pięści", en: "A Fist-Sized Pair" },
    clues: [
      { type: "where", pl: "Leżymy po obu stronach kręgosłupa, za otrzewną.", en: "We lie on either side of the spine, behind the peritoneum." },
      { type: "looks", pl: "Każda z nas jest mniej więcej wielkości Twojej pięści i ma poduszkę z tłuszczu.", en: "Each of us is about the size of your fist and has a cushion of fat." },
      { type: "looks", pl: "W przekroju widać korę, a pod nią rdzeń z piramidami.", en: "Cut us open and you’ll see a cortex, and under it a medulla with pyramids." },
      { type: "job", pl: "W każdej z nas ponad milion nefronów filtruje krew i wytwarza mocz.", en: "In each of us, over a million nephrons filter the blood and make urine." }
    ],
    answer: { pl: "Nerki", en: "The kidneys", it: "Reni" },
    options: ["adrenal", "ovaries", "lungs"],
    why: {
      pl: "Krew wpada tętnicą nerkową i trafia do nefronów, a jest ich około 1,3 miliona w każdej nerce. Mocz spływa przez brodawki do kielichów, a potem do miedniczki nerkowej.",
      en: "Blood arrives through the renal artery and reaches the nephrons, about 1.3 million in each kidney. Urine drains through the papillae into the calyces and then the renal pelvis."
    },
    fact: {
      it: "Il fiorentino Lorenzo Bellini pubblicò la sua scoperta sui canalicoli del rene nel 1662. Aveva solo diciannove anni e non era ancora laureato!",
      pl: "Florentczyk Lorenzo Bellini opublikował swoje odkrycie kanalików nerkowych w 1662 roku. Miał zaledwie dziewiętnaście lat i nie skończył jeszcze studiów!",
      en: "Lorenzo Bellini of Florence published his discovery of the kidney’s tubules in 1662. He was only nineteen and hadn’t graduated yet!"
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: Gross Anatomy of the Kidney", url: OS + "25-3-gross-anatomy-of-the-kidney" },
      { for: "fact", name: "Treccani: Lorenzo Bellini", url: TR + "enciclopedia/lorenzo-bellini" + BIO }
    ]
  },
  {
    id: "stapes", group: "anatomy",
    title: { pl: "Mniejszej nie ma", en: "They Don’t Come Smaller" },
    clues: [
      { type: "where", pl: "Mieszkam z dwiema siostrami w małej jamie wypełnionej powietrzem.", en: "I live with two sisters in a small cavity filled with air." },
      { type: "job", pl: "Podajemy sobie drgania jak w głuchym telefonie. Jestem ostatnia w kolejce.", en: "We pass vibrations along like a game of telephone. I’m last in line." },
      { type: "looks", pl: "Jestem najmniejszą kością w ludzkim ciele.", en: "I’m the smallest bone in the human body." },
      { type: "looks", pl: "Wyglądam jak coś, w co jeździec wkłada stopę. Moja podstawa leży w okienku owalnym.", en: "I look like something a rider puts a foot in. My footplate sits at the oval window." }
    ],
    answer: { pl: "Strzemiączko", en: "Stapes (stirrup)", it: "Staffa" },
    options: ["malleus", "incus", "hyoid"],
    why: {
      pl: "Kolejność jest zawsze ta sama: błona bębenkowa, młoteczek, kowadełko, strzemiączko, okienko owalne. Kosteczki przenoszą i wzmacniają drgania, które potem trafiają do płynu ucha wewnętrznego.",
      en: "The order is always the same: eardrum, malleus, incus, stapes, oval window. The ossicles pass on and amplify the vibrations, which then reach the fluid of the inner ear."
    },
    fact: {
      it: "Tra le scoperte più note del siciliano Giovanni Filippo Ingrassia, nato verso il 1510, c’è proprio la staffa.",
      pl: "Do najbardziej znanych odkryć Sycylijczyka Giovanniego Filippa Ingrassii, urodzonego około 1510 roku, należy właśnie strzemiączko.",
      en: "Among the best-known discoveries of the Sicilian Giovanni Filippo Ingrassia, born around 1510, is this very bone: the stapes."
    },
    sources: [
      { for: "case", name: "StatPearls: Middle Ear Anatomy and Physiology", url: NB + "NBK482338/" },
      { for: "case", name: "OpenStax Anatomy and Physiology: Sensory Perception", url: OS + "14-1-sensory-perception" },
      { for: "fact", name: "Treccani: Giovanni Filippo Ingrassia", url: TR + "enciclopedia/giovanni-filippo-ingrassia" + BIO }
    ]
  },
  {
    id: "sciatic", group: "anatomy",
    title: { pl: "Najgrubszy kabel", en: "The Thickest Cable" },
    clues: [
      { type: "where", pl: "Powstaję z korzeni od L4 do S3.", en: "I form from the roots L4 to S3." },
      { type: "looks", pl: "Jestem największym nerwem w ludzkim ciele.", en: "I’m the largest nerve in the human body." },
      { type: "where", pl: "Biegnę pod mięśniami pośladkowymi i z tyłu uda. Przy kolanie dzielę się na nerw piszczelowy i strzałkowy wspólny.", en: "I run under the gluteal muscles and down the back of the thigh. Near the knee I split into the tibial and common peroneal nerves." },
      { type: "clinic", pl: "Gdy coś mnie uciska, ból może promieniować aż do stopy.", en: "When something presses on me, the pain can shoot all the way to the foot." }
    ],
    answer: { pl: "Nerw kulszowy", en: "Sciatic nerve", it: "Nervo sciatico (ischiatico)" },
    options: ["femoralnerve", "ulnarnerve", "vagus"],
    why: {
      pl: "Nerw kulszowy to tak naprawdę dwa nerwy w jednej osłonce: piszczelowy i strzałkowy wspólny. Ucisk nerwu lub jego korzeni daje rwę kulszową.",
      en: "The sciatic nerve is really two nerves travelling together: the tibial and the common peroneal. Pressure on the nerve or its roots causes sciatica."
    },
    fact: {
      it: "Nel 1764, a Napoli, Domenico Cotugno pubblicò un’opera sulla sciatica. Distinse la forma «artritica» da quella «nervosa», con il dolore che arriva fino al piede.",
      pl: "W 1764 roku w Neapolu Domenico Cotugno wydał dzieło o rwie kulszowej. Odróżnił postać „artretyczną” od „nerwowej”, w której ból sięga aż do stopy.",
      en: "In Naples in 1764, Domenico Cotugno published a work on sciatica. He told the “arthritic” form apart from the “nervous” one, where the pain reaches the foot."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Sciatic Nerve", url: NB + "NBK482431/" },
      { for: "case", name: "StatPearls: Sciatic Nerve Block", url: NB + "NBK470391/" },
      { for: "case", name: "OpenStax: The Peripheral Nervous System", url: OS + "13-4-the-peripheral-nervous-system" },
      { for: "both", name: "Treccani: Domenico Cotugno", url: TR + "enciclopedia/domenico-cotugno" + BIO }
    ]
  },
  {
    id: "uterinetube", group: "anatomy",
    title: { pl: "Spotkanie w połowie drogi", en: "Meet Me Halfway" },
    clues: [
      { type: "where", pl: "Mam sąsiada tuż obok, ale nie jesteśmy ze sobą bezpośrednio połączeni.", en: "I have a neighbour right beside me, but we aren’t directly connected." },
      { type: "looks", pl: "Kończę się strzępkami podobnymi do palców.", en: "I end in a fringe that looks like fingers." },
      { type: "job", pl: "Moje rzęski i mięśnie przesuwają komórkę jajową w stronę macicy.", en: "My cilia and muscles move the egg cell towards the uterus." },
      { type: "job", pl: "W mojej bańce często dochodzi do zapłodnienia.", en: "Fertilisation often happens in my ampulla." }
    ],
    answer: { pl: "Jajowód", en: "Uterine (Fallopian) tube", it: "Tuba uterina (tromba di Falloppio)" },
    options: ["ureter", "cervix", "vasdeferens"],
    why: {
      pl: "Jajnik i jajowód leżą blisko siebie, ale nie są połączone, więc strzępki muszą „złapać” komórkę jajową po owulacji. Zarodek dopiero potem wędruje do macicy.",
      en: "The ovary and the tube sit close together but aren’t joined, so the fimbriae have to “catch” the egg after ovulation. The embryo travels on to the uterus afterwards."
    },
    fact: {
      it: "Gabriele Falloppia le chiamò «tube» perché ognuna gli ricordava una tromba di guerra.",
      pl: "Gabriele Falloppia nazwał je „tubami”, bo każda przypominała mu trąbę wojenną.",
      en: "Gabriele Falloppia called them “tubes” because each one reminded him of a war trumpet."
    },
    sources: [
      { for: "case", name: "OpenStax: Anatomy and Physiology of the Ovarian Reproductive System", url: OS + "27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system" },
      { for: "fact", name: "Treccani: Gabriele Falloppia", url: TR + "enciclopedia/gabriele-falloppia" + BIO }
    ]
  },
  {
    id: "mitral", group: "anatomy",
    title: { pl: "Dwa żagle", en: "Two Sails" },
    clues: [
      { type: "looks", pl: "Mam tylko dwa płatki. Moja koleżanka po prawej ma trzy.", en: "I have only two leaflets. My colleague on the right has three." },
      { type: "looks", pl: "Struny ścięgniste łączą mnie z dwoma mięśniami brodawkowatymi.", en: "Tendinous cords tie me to two papillary muscles." },
      { type: "job", pl: "Zamykam się, gdy kurczy się lewa komora, żeby krew się nie cofnęła.", en: "I close when the left ventricle contracts, so that blood can’t flow back." },
      { type: "where", pl: "Pilnuję przejścia między lewym przedsionkiem a lewą komorą.", en: "I guard the passage between the left atrium and the left ventricle." }
    ],
    answer: { pl: "Zastawka mitralna (dwudzielna)", en: "Mitral (bicuspid) valve", it: "Valvola mitrale" },
    options: ["tricuspid", "aorticvalve", "pulmonaryvalve"],
    why: {
      pl: "W czasie skurczu mięśnie brodawkowate napinają struny ścięgniste, dzięki czemu płatki nie wywijają się do przedsionka. Zastawka pnia płucnego radzi sobie bez strun.",
      en: "During contraction the papillary muscles tighten the tendinous cords, so the leaflets don’t flip into the atrium. The pulmonary valve manages without cords."
    },
    fact: {
      it: "La valvola mitrale si chiama così perché le sue due cuspidi ricordano la mitra, il copricapo dei vescovi.",
      pl: "Zastawka mitralna zawdzięcza nazwę temu, że jej dwa płatki przypominają mitrę, czyli nakrycie głowy biskupa.",
      en: "The mitral valve gets its name because its two cusps look like a mitre, the hat worn by bishops."
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: Heart Anatomy", url: OS + "19-1-heart-anatomy" },
      { for: "fact", name: "Treccani, Vocabolario: mitrale", url: TR + "vocabolario/mitrale/" }
    ]
  },
  {
    id: "cochlea", group: "anatomy",
    title: { pl: "Zwinięta muzyka", en: "Coiled-Up Music" },
    clues: [
      { type: "where", pl: "Ukrywam się w labiryncie w głębi kości skroniowej.", en: "I hide in a labyrinth deep inside the temporal bone." },
      { type: "looks", pl: "Jestem zwinięty w spiralę i wypełniony płynem.", en: "I’m coiled in a spiral and filled with fluid." },
      { type: "job", pl: "Wysokie dźwięki odbieram u podstawy, a niskie na szczycie.", en: "I pick up high notes at my base and low notes at my tip." },
      { type: "job", pl: "Mieszka we mnie narząd Cortiego. Jego komórki rzęsate zamieniają fale w impulsy nerwowe.", en: "The organ of Corti lives inside me. Its hair cells turn waves into nerve impulses." }
    ],
    answer: { pl: "Ślimak (ucho wewnętrzne)", en: "Cochlea", it: "Coclea" },
    options: ["semicircular", "eardrum", "eustachian"],
    why: {
      pl: "Drgania strzemiączka wprawiają w ruch płyn w ślimaku. Błona podstawna wygina się w miejscu zależnym od częstotliwości, a rzęski komórek otwierają kanały jonowe.",
      en: "The stapes sets the fluid in the cochlea moving. The basilar membrane bends at a spot that depends on the frequency, and the hair cells open their ion channels."
    },
    fact: {
      it: "L’«organo del Corti» prende il nome da Alfonso Corti. A proporlo fu Kölliker, nel cui laboratorio di Würzburg Corti aveva lavorato.",
      pl: "„Narząd Cortiego” nosi imię Alfonsa Cortiego. Zaproponował to Kölliker, w którego laboratorium w Würzburgu Corti pracował.",
      en: "The “organ of Corti” is named after Alfonso Corti. The name was proposed by Kölliker, in whose Würzburg laboratory Corti had worked."
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: Sensory Perception", url: OS + "14-1-sensory-perception" },
      { for: "fact", name: "Treccani: Alfonso Corti", url: TR + "enciclopedia/alfonso-corti" + BIO }
    ]
  },
  {
    id: "adrenal", group: "anatomy",
    title: { pl: "Czapeczka", en: "The Little Hat" },
    clues: [
      { type: "looks", pl: "Mam korę i rdzeń, a każde z nich wydziela inne hormony.", en: "I have a cortex and a medulla, and each makes different hormones." },
      { type: "job", pl: "Mój rdzeń wydziela hormony walki i ucieczki.", en: "My medulla releases the hormones of fight or flight." },
      { type: "job", pl: "Moja kora produkuje kortyzol i aldosteron.", en: "My cortex makes cortisol and aldosterone." },
      { type: "where", pl: "Siedzę na szczycie nerki jak czapka.", en: "I sit on top of the kidney like a hat." }
    ],
    answer: { pl: "Nadnercze", en: "Adrenal gland", it: "Ghiandola surrenale" },
    options: ["thyroid", "pituitary", "pancreas"],
    why: {
      pl: "Kora ma trzy warstwy: kłębkowatą, pasmowatą i siatkowatą. Rdzeń to właściwie przedłużenie układu współczulnego, dlatego reaguje tak szybko.",
      en: "The cortex has three zones: glomerulosa, fasciculata and reticularis. The medulla is really an extension of the sympathetic nervous system, which is why it reacts so fast."
    },
    fact: {
      it: "Bartolomeo Eustachi descrisse per primo le ghiandole surrenali nel 1563. Il successivo studio importante arrivò solo nel 1849!",
      pl: "Bartolomeo Eustachi jako pierwszy opisał nadnercza w 1563 roku. Kolejne ważne badanie pojawiło się dopiero w 1849 roku!",
      en: "Bartolomeo Eustachi was the first to describe the adrenal glands, in 1563. The next important study didn’t come until 1849!"
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: The Adrenal Glands", url: OS + "17-6-the-adrenal-glands" },
      { for: "fact", name: "Treccani: Corteccia surrenale", url: TR + "enciclopedia/corteccia-surrenale_(Enciclopedia-del-Novecento)/" }
    ]
  },
  {
    id: "centralsulcus", group: "anatomy",
    title: { pl: "Granica dwóch światów", en: "The Border" },
    clues: [
      { type: "looks", pl: "Nie jestem narządem, tylko rowkiem.", en: "I’m not an organ, just a groove." },
      { type: "where", pl: "Znajdziesz mnie na powierzchni mózgu.", en: "You’ll find me on the surface of the brain." },
      { type: "job", pl: "Tuż przede mną leży kora ruchowa, a tuż za mną czuciowa.", en: "Just in front of me lies the motor cortex, and just behind me the sensory cortex." },
      { type: "where", pl: "Oddzielam płat czołowy od ciemieniowego.", en: "I separate the frontal lobe from the parietal lobe." }
    ],
    answer: { pl: "Bruzda środkowa (Rolanda)", en: "Central sulcus", it: "Solco centrale (scissura di Rolando)" },
    options: ["lateralsulcus", "parietooccipital", "longfissure"],
    why: {
      pl: "Zakręt przedśrodkowy wysyła polecenia do mięśni, a zakręt zaśrodkowy odbiera dotyk, ból i wibracje. Bruzda środkowa biegnie dokładnie między nimi.",
      en: "The precentral gyrus sends commands to the muscles, and the postcentral gyrus receives touch, pain and vibration. The central sulcus runs exactly between them."
    },
    fact: {
      it: "Fu il francese François Leuret a chiamarla «scissura di Rolando», in onore del torinese Luigi Rolando.",
      pl: "To Francuz François Leuret nazwał ją „szczeliną Rolanda” na cześć Luigiego Rolanda z Turynu.",
      en: "It was a Frenchman, François Leuret, who named it the “fissure of Rolando” after Luigi Rolando of Turin."
    },
    sources: [
      { for: "case", name: "OpenStax: The Central Nervous System", url: OS + "13-2-the-central-nervous-system" },
      { for: "fact", name: "Treccani: Luigi Rolando", url: TR + "enciclopedia/luigi-rolando" + BIO }
    ]
  },

  /* ========================== SKULL AND MUSCLES ========================= */
  {
    id: "mandible", group: "bones",
    title: { pl: "Gaduła", en: "The Chatterbox" },
    clues: [
      { type: "looks", pl: "Zaczynam jako dwie połówki, które zrastają się dopiero po urodzeniu.", en: "I start out as two halves, which fuse only after birth." },
      { type: "looks", pl: "Jestem największą kością czaszki.", en: "I’m the largest bone of the skull." },
      { type: "where", pl: "Z kością skroniową łączą mnie dwa stawy, po jednym z każdej strony.", en: "Two joints connect me to the temporal bones, one on each side." },
      { type: "job", pl: "To we mnie tkwią dolne zęby.", en: "I hold the lower teeth." }
    ],
    answer: { pl: "Żuchwa", en: "Mandible (lower jaw)", it: "Mandibola" },
    options: ["maxilla", "zygomatic", "frontalbone"],
    why: {
      pl: "W stawie skroniowo-żuchwowym między kośćmi leży krążek z chrząstki włóknistej. Nerw zębodołowy dolny biegnie w kanale żuchwy i unerwia dolne zęby.",
      en: "In the temporomandibular joint, a disc of fibrocartilage lies between the bones. The inferior alveolar nerve runs in the mandibular canal and supplies the lower teeth."
    },
    fact: {
      it: "«Mandibola» viene dal latino «mandere», cioè «masticare». Buon appetito!",
      pl: "„Mandibola” (żuchwa) pochodzi od łacińskiego „mandere”, czyli „żuć”. Smacznego!",
      en: "“Mandibola” (mandible) comes from the Latin “mandere”, “to chew”. Enjoy your meal!"
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Mandible", url: NB + "NBK532292/" },
      { for: "fact", name: "Treccani: mandibola", url: TR + "vocabolario/mandibola/" }
    ]
  },
  {
    id: "occipital", group: "bones",
    title: { pl: "Tylne wyjście", en: "The Back Door" },
    clues: [
      { type: "where", pl: "Z kośćmi ciemieniowymi łączy mnie szew węgłowy.", en: "The lambdoid suture joins me to the parietal bones." },
      { type: "where", pl: "Moje dwa kłykcie opierają się na pierwszym kręgu, czyli atlasie.", en: "My two condyles rest on the first vertebra, the atlas." },
      { type: "looks", pl: "Mam otwór wielki, przez który przechodzi rdzeń przedłużony.", en: "I have a very large opening, and the medulla oblongata passes through it." },
      { type: "where", pl: "Jestem najbardziej z tyłu ze wszystkich kości czaszki.", en: "I’m further back than any other bone of the skull." }
    ],
    answer: { pl: "Kość potyliczna", en: "Occipital bone", it: "Osso occipitale" },
    options: ["parietal", "temporalbone", "frontalbone"],
    why: {
      pl: "Przez otwór wielki przechodzą też tętnice kręgowe. Obok, w kanale nerwu podjęzykowego, biegnie dwunasty nerw czaszkowy.",
      en: "The vertebral arteries also pass through the foramen magnum. Close by, the twelfth cranial nerve runs through the hypoglossal canal."
    },
    fact: {
      it: "«Nuca» viene dall’arabo «nukhā’», «midollo spinale». Anche Dante la usava ancora con questo significato.",
      pl: "„Nuca” (kark) pochodzi od arabskiego „nukhā’”, czyli „rdzeń kręgowy”. Jeszcze Dante używał tego słowa w takim znaczeniu.",
      en: "“Nuca” (nape) comes from the Arabic “nukhā’”, “spinal cord”. Dante still used the word with that meaning."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Occipital Bone", url: NB + "NBK541093/" },
      { for: "fact", name: "Treccani: nuca", url: TR + "vocabolario/nuca/" }
    ]
  },
  {
    id: "sphenoid", group: "bones",
    title: { pl: "Skrzydlata kość", en: "The Winged Bone" },
    clues: [
      { type: "looks", pl: "Mam dwie pary skrzydeł: większe i mniejsze.", en: "I have two pairs of wings: greater and lesser ones." },
      { type: "where", pl: "Leżę w podstawie czaszki, pośrodku, pod skrzyżowaniem nerwów wzrokowych.", en: "I lie in the middle of the skull base, under the crossing of the optic nerves." },
      { type: "looks", pl: "Noszę siodło tureckie, a w nim siedzi przysadka.", en: "I carry the sella turcica, a little saddle, and the pituitary gland sits in it." },
      { type: "name", pl: "Moja nazwa pochodzi od klina.", en: "My name means “wedge-shaped”." }
    ],
    answer: { pl: "Kość klinowa", en: "Sphenoid bone", it: "Sfenoide" },
    options: ["ethmoid", "temporalbone", "occipital"],
    why: {
      pl: "Kość klinowa współtworzy przedni i środkowy dół czaszki. Trzon kryje w środku zatokę klinową, wypełnioną powietrzem.",
      en: "The sphenoid helps form the anterior and middle cranial fossae. Its body has an air-filled space inside, the sphenoid sinus."
    },
    fact: {
      it: "«Sfenoide» viene dal greco e vuol dire «simile a un cuneo»: proprio come «kość klinowa» in polacco.",
      pl: "„Sfenoide” pochodzi z greki i znaczy „podobna do klina”: zupełnie jak polska „kość klinowa”.",
      en: "“Sfenoide” comes from Greek and means “like a wedge”: just like “kość klinowa” in Polish."
    },
    sources: [
      { for: "case", name: "Treccani: sfenoide", url: TR + "vocabolario/sfenoide/" },
      { for: "case", name: "StatPearls: Anatomy, Skull", url: NB + "NBK499834/" },
      { for: "case", name: "StatPearls: Anatomy, Pituitary Gland", url: NB + "NBK551529/" },
      { for: "fact", name: "Treccani: sfenoide", url: TR + "vocabolario/sfenoide/" }
    ]
  },
  {
    id: "biceps", group: "bones",
    title: { pl: "Pokaż mięśnie!", en: "Show Me Your Muscles!" },
    clues: [
      { type: "where", pl: "Zaczynam się na łopatce, a kończę na kości promieniowej.", en: "I start on the shoulder blade and end on the radius." },
      { type: "clinic", pl: "Unerwia mnie nerw mięśniowo-skórny.", en: "The musculocutaneous nerve supplies me." },
      { type: "job", pl: "Odwracam przedramię, tak żeby dłoń patrzyła w górę.", en: "I turn the forearm so that the palm faces up." },
      { type: "job", pl: "Zginam łokieć i mam dwie głowy.", en: "I bend the elbow, and I have two heads." }
    ],
    answer: { pl: "Dwugłowy ramienia (biceps)", en: "Biceps brachii", it: "Bicipite brachiale" },
    options: ["triceps", "brachialis", "deltoid"],
    why: {
      pl: "Głowa krótka zaczyna się na wyrostku kruczym, a długa na guzku nadpanewkowym łopatki. Ruch dłonią do góry to supinacja, czyli odwracanie.",
      en: "The short head starts on the coracoid process, and the long head on the supraglenoid tubercle of the shoulder blade. Turning the palm up is called supination."
    },
    fact: {
      it: "«Bicipite» vuol dire «con due teste». Anche l’aquila a due teste degli stemmi si chiama «aquila bicipite».",
      pl: "„Bicipite” znaczy „dwugłowy”. Dwugłowy orzeł z herbów to po włosku także „aquila bicipite”.",
      en: "“Bicipite” means “two-headed”. The two-headed eagle on coats of arms is also called an “aquila bicipite”."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Upper Limb Muscles", url: NB + "NBK482410/" },
      { for: "fact", name: "Treccani: bicipite", url: TR + "vocabolario/bicipite/" }
    ]
  },
  {
    id: "triceps", group: "bones",
    title: { pl: "Ten z drugiej strony", en: "The One Round the Back" },
    clues: [
      { type: "clinic", pl: "Unerwia mnie nerw promieniowy.", en: "The radial nerve supplies me." },
      { type: "where", pl: "Kończę się na wyrostku łokciowym kości łokciowej.", en: "I end on the olecranon, the tip of the ulna." },
      { type: "job", pl: "Prostuję łokieć.", en: "I straighten the elbow." },
      { type: "looks", pl: "Leżę z tyłu ramienia i mam trzy głowy.", en: "I’m at the back of the upper arm, and I have three heads." }
    ],
    answer: { pl: "Trójgłowy ramienia (triceps)", en: "Triceps brachii", it: "Tricipite brachiale" },
    options: ["biceps", "brachialis", "deltoid"],
    why: {
      pl: "Głowa długa zaczyna się na łopatce, a boczna i przyśrodkowa na kości ramiennej: jedna nad bruzdą nerwu promieniowego, druga pod nią.",
      en: "The long head starts on the shoulder blade. The lateral and medial heads start on the humerus: one above the radial groove, the other below it."
    },
    fact: {
      it: "«Tricipite» vuol dire «con tre teste»: si dice anche di Cerbero, il cane mostruoso della mitologia.",
      pl: "„Tricipite” znaczy „trójgłowy”: mówi się tak też o Cerberze, potwornym psie z mitologii.",
      en: "“Tricipite” means “three-headed”: the word is also used for Cerberus, the monstrous dog of mythology."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Upper Limb Muscles", url: NB + "NBK482410/" },
      { for: "fact", name: "Treccani: tricipite", url: TR + "vocabolario/tricipite/" }
    ]
  },
  {
    id: "deltoid", group: "bones",
    title: { pl: "Grecka litera", en: "A Greek Letter" },
    clues: [
      { type: "looks", pl: "Mam trzy części: przednią, boczną i tylną.", en: "I have three parts: front, side and back." },
      { type: "clinic", pl: "Unerwia mnie nerw pachowy.", en: "The axillary nerve supplies me." },
      { type: "job", pl: "Unoszę ramię w bok, ale pierwszych 15 stopni nie umiem zacząć.", en: "I raise the arm sideways, but I can’t start the first 15 degrees." },
      { type: "clinic", pl: "Nadaję barkowi okrągły kształt. Często to we mnie trafia szczepionka.", en: "I give the shoulder its round shape. Vaccines are often given into me." }
    ],
    answer: { pl: "Mięsień naramienny", en: "Deltoid", it: "Deltoide" },
    options: ["biceps", "trapezius", "pectoralis"],
    why: {
      pl: "Mięsień naramienny zaczyna się na obojczyku i łopatce. Po uszkodzeniu nerwu pachowego słabnie odwodzenie i czucie na barku.",
      en: "The deltoid starts on the collarbone and the shoulder blade. Damage to the axillary nerve weakens abduction and dulls sensation over the shoulder."
    },
    fact: {
      it: "«Deltoide» vuol dire «a forma di delta», la lettera greca Δ. In geometria è anche il nome di un quadrilatero.",
      pl: "„Deltoide” znaczy „w kształcie delty”, greckiej litery Δ. W geometrii tak samo nazywa się pewien czworokąt.",
      en: "“Deltoide” means “shaped like a delta”, the Greek letter Δ. In geometry it’s also the name of a four-sided shape."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Deltoid Muscle", url: NB + "NBK537056/" },
      { for: "fact", name: "Treccani: deltoide", url: TR + "vocabolario/deltoide/" }
    ]
  },
  {
    id: "quadriceps", group: "bones",
    title: { pl: "Mistrz kopniaka", en: "The Kicker" },
    clues: [
      { type: "clinic", pl: "Unerwia mnie nerw udowy.", en: "The femoral nerve supplies me." },
      { type: "looks", pl: "Składam się z czterech mięśni o wspólnym ścięgnie.", en: "I’m made of four muscles that share one tendon." },
      { type: "where", pl: "Moje ścięgno dochodzi do rzepki.", en: "My tendon attaches to the kneecap." },
      { type: "job", pl: "Leżę z przodu uda i prostuję kolano.", en: "I’m at the front of the thigh, and I straighten the knee." }
    ],
    answer: { pl: "Czworogłowy uda", en: "Quadriceps femoris", it: "Quadricipite femorale" },
    options: ["hamstrings", "sartorius", "gastrocnemius"],
    why: {
      pl: "Te cztery mięśnie to prosty uda oraz obszerne: boczny, przyśrodkowy i pośredni. Od rzepki do piszczeli siłę przenosi więzadło rzepki.",
      en: "The four muscles are rectus femoris and the three vasti: lateralis, medialis and intermedius. From the kneecap to the tibia, the patellar ligament passes on the pull."
    },
    fact: {
      it: "«Rotula» viene dal latino e vuol dire «piccola ruota», per la sua forma.",
      pl: "„Rotula” (rzepka) pochodzi z łaciny i znaczy „kółeczko”, od jej kształtu.",
      en: "“Rotula” (kneecap) comes from Latin and means “little wheel”, because of its shape."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Femoral Muscles", url: NB + "NBK500008/" },
      { for: "fact", name: "Treccani: rotula", url: TR + "vocabolario/rotula/" }
    ]
  },
  {
    id: "gastrocnemius", group: "bones",
    title: { pl: "Na palcach", en: "On Tiptoe" },
    clues: [
      { type: "looks", pl: "Mam dwie głowy. Obie zaczynają się na kości udowej, tuż nad kolanem.", en: "I have two heads. Both start on the femur, just above the knee." },
      { type: "job", pl: "Najmocniej pracuję przy gwałtownych ruchach, na przykład przy skoku.", en: "I work hardest in explosive movements, such as a jump." },
      { type: "where", pl: "Wspólnie z mięśniem płaszczkowatym kończę się ścięgnem Achillesa.", en: "Together with the soleus, I end in the Achilles tendon." },
      { type: "where", pl: "To mnie widać najlepiej, gdy napniesz łydkę.", en: "I’m the one you see best when you tense your calf." }
    ],
    answer: { pl: "Brzuchaty łydki", en: "Gastrocnemius", it: "Gastrocnemio" },
    options: ["quadriceps", "hamstrings", "tibialisanterior"],
    why: {
      pl: "Razem z płaszczkowatym tworzy mięsień trójgłowy łydki, który zgina stopę podeszwowo. Płaszczkowaty pracuje dłużej i spokojniej, na przykład przy staniu.",
      en: "Together with the soleus it forms the triceps surae, which points the foot down (plantarflexion). The soleus does the longer, steadier work, such as standing."
    },
    fact: {
      it: "«Gastrocnemio» unisce due parole greche: «ventre» e «gamba». È la «pancia» della gamba!",
      pl: "„Gastrocnemio” łączy dwa greckie słowa: „brzuch” i „noga”. To „brzuszek” nogi!",
      en: "“Gastrocnemio” joins two Greek words: “belly” and “leg”. It’s the “tummy” of the leg!"
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Calf", url: NB + "NBK459362/" },
      { for: "case", name: "StatPearls: Anatomy, Achilles Tendon", url: NB + "NBK499917/" },
      { for: "fact", name: "Treccani: gastrocnemio", url: TR + "vocabolario/gastrocnemio/" }
    ]
  },
  {
    id: "sartorius", group: "bones",
    title: { pl: "Rekordzista", en: "The Record Holder" },
    clues: [
      { type: "where", pl: "Zaczynam się na kolcu biodrowym przednim górnym, a kończę na piszczeli.", en: "I start on the anterior superior iliac spine and end on the tibia." },
      { type: "job", pl: "Zginam i biodro, i kolano.", en: "I bend both the hip and the knee." },
      { type: "looks", pl: "Biegnę na skos przez przód uda, jak wstążka.", en: "I run diagonally across the front of the thigh, like a ribbon." },
      { type: "looks", pl: "Jestem najdłuższym mięśniem ciała.", en: "I’m the longest muscle in the body." }
    ],
    answer: { pl: "Mięsień krawiecki", en: "Sartorius", it: "Sartorio" },
    options: ["quadriceps", "hamstrings", "gluteus"],
    why: {
      pl: "Mięsień krawiecki zgina, odwodzi i obraca udo na zewnątrz, a do tego zgina kolano. Wszystko naraz daje siad po turecku. Unerwia go nerw udowy.",
      en: "Sartorius flexes, abducts and turns the thigh outwards, and it also bends the knee. Put together, that’s sitting cross-legged. The femoral nerve supplies it."
    },
    fact: {
      it: "Il «sartorio» prende il nome dal sarto: permette la posizione tipica di chi cuce con la stoffa sulle gambe.",
      pl: "„Sartorio” wziął nazwę od krawca („sarto”): pozwala usiąść tak, jak siada się do szycia, z materiałem na nogach.",
      en: "The “sartorio” is named after the tailor (“sarto”): it allows the typical position for sewing with the cloth on your legs."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Femoral Muscles", url: NB + "NBK500008/" },
      { for: "fact", name: "Treccani: sartorio", url: TR + "vocabolario/sartorio/" }
    ]
  },

  /* ================ HEART, CIRCULATION, LIVER AND KIDNEYS =============== */
  {
    id: "aorta", group: "circulation",
    title: { pl: "Autostrada", en: "The Motorway" },
    clues: [
      { type: "where", pl: "Na wysokości czwartego kręgu lędźwiowego dzielę się na dwoje.", en: "At the level of the fourth lumbar vertebra I split in two." },
      { type: "job", pl: "Moje pierwsze gałęzie karmią samo serce.", en: "My first branches feed the heart itself." },
      { type: "where", pl: "Wychodzę z lewej komory i zakręcam łukiem.", en: "I leave the left ventricle and curve round in an arch." },
      { type: "looks", pl: "Jestem największym naczyniem krwionośnym w ciele.", en: "I’m the largest blood vessel in the body." }
    ],
    answer: { pl: "Aorta", en: "Aorta", it: "Aorta" },
    options: ["pulmonaryartery", "venacava", "carotid"],
    why: {
      pl: "Od łuku aorty odchodzą kolejno: pień ramienno-głowowy, tętnica szyjna wspólna lewa i podobojczykowa lewa. Na dole aorta dzieli się na tętnice biodrowe wspólne.",
      en: "Three vessels leave the arch in order: the brachiocephalic artery, the left common carotid and the left subclavian. At the bottom, the aorta divides into the common iliac arteries."
    },
    fact: {
      it: "La parola «aorta» viene dal greco: deriva da un verbo che significa «sollevare».",
      pl: "Słowo „aorta” pochodzi z greki: wywodzi się od czasownika „podnosić”.",
      en: "The word “aorta” comes from Greek: it derives from a verb meaning “to lift”."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Heart Aorta", url: NB + "NBK538140/" },
      { for: "fact", name: "Treccani: aorta", url: TR + "vocabolario/aorta/" }
    ]
  },
  {
    id: "pulmonaryartery", group: "circulation",
    title: { pl: "Wyjątek od reguły", en: "The Exception to the Rule" },
    clues: [
      { type: "looks", pl: "Mój początek jest krótki i szeroki, a ciśnienie mam niskie.", en: "My first part is short and wide, and my pressure is low." },
      { type: "where", pl: "Wychodzę z prawej komory.", en: "I leave the right ventricle." },
      { type: "job", pl: "Niosę krew ubogą w tlen, choć nazwa każe myśleć inaczej.", en: "I carry blood that is low in oxygen, although my name suggests otherwise." },
      { type: "job", pl: "Prowadzę krew z serca do płuc.", en: "I take blood from the heart to the lungs." }
    ],
    answer: { pl: "Tętnica płucna", en: "Pulmonary artery", it: "Arteria polmonare" },
    options: ["aorta", "pulmonaryveins", "coronaries"],
    why: {
      pl: "Tętnica to naczynie, które prowadzi krew od serca, niezależnie od ilości tlenu. Gdy zatka ją skrzeplina, mówimy o zatorowości płucnej.",
      en: "An artery is a vessel that carries blood away from the heart, however much oxygen it holds. When a clot blocks this one, it’s called a pulmonary embolism."
    },
    fact: {
      it: "Realdo Colombo, chiamato a Roma nel 1548, insegnò alla Sapienza. Nel suo «De re anatomica» descrisse chiaramente la circolazione polmonare.",
      pl: "Realdo Colombo, wezwany do Rzymu w 1548 roku, uczył na Sapienzy. W dziele „De re anatomica” jasno opisał krążenie płucne.",
      en: "Realdo Colombo, called to Rome in 1548, taught at the Sapienza. In his “De re anatomica” he clearly described the pulmonary circulation."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Pulmonary Arteries", url: NB + "NBK534812/" },
      { for: "fact", name: "Treccani: Realdo Colombo", url: TR + "enciclopedia/realdo-colombo" + BIO }
    ]
  },
  {
    id: "leftventricle", group: "circulation",
    title: { pl: "Główna pompa", en: "The Main Pump" },
    clues: [
      { type: "looks", pl: "Nawet w spoczynku mój mięsień zabiera z krwi 70–80% tlenu.", en: "Even at rest, my muscle takes 70–80% of the oxygen from its blood." },
      { type: "where", pl: "Wejścia pilnuje u mnie zastawka mitralna, a wyjścia aortalna.", en: "The mitral valve guards my entrance, and the aortic valve my exit." },
      { type: "where", pl: "Krew dostaję z lewego przedsionka.", en: "I get my blood from the left atrium." },
      { type: "job", pl: "Pompuję krew do całego ciała.", en: "I pump blood to the whole body." }
    ],
    answer: { pl: "Lewa komora serca", en: "Left ventricle", it: "Ventricolo sinistro" },
    options: ["rightventricle", "leftatrium", "rightatrium"],
    why: {
      pl: "Droga krwi: żyły płucne, lewy przedsionek, zastawka mitralna, lewa komora, zastawka aortalna, aorta. Prawa komora pompuje krew tylko do płuc.",
      en: "The path of the blood: pulmonary veins, left atrium, mitral valve, left ventricle, aortic valve, aorta. The right ventricle pumps blood only to the lungs."
    },
    fact: {
      it: "Andrea Cesalpino sostenne, contro Galeno, che a spingere il sangue è il cuore, non il fegato.",
      pl: "Andrea Cesalpino twierdził, wbrew Galenowi, że krew napędza serce, a nie wątroba.",
      en: "Andrea Cesalpino argued, against Galen, that the heart drives the blood, not the liver."
    },
    sources: [
      { for: "case", name: "Medical Terminology: Cardiovascular System (NCBI Bookshelf)", url: NB + "NBK607442/" },
      { for: "case", name: "StatPearls: Cardiac Surgery (Anatomy)", url: NB + "NBK532935/" },
      { for: "case", name: "StatPearls: Coronary Circulation", url: NB + "NBK482413/" },
      { for: "fact", name: "Treccani: Andrea Cesalpino", url: TR + "enciclopedia/andrea-cesalpino" + BIO }
    ]
  },
  {
    id: "sanode", group: "circulation",
    title: { pl: "Dyrygent", en: "The Conductor" },
    clues: [
      { type: "looks", pl: "Jestem małym półksiężycem o powierzchni kilku milimetrów kwadratowych.", en: "I’m a little crescent covering just a few square millimetres." },
      { type: "job", pl: "W spoczynku wysyłam 60–100 sygnałów na minutę.", en: "At rest I send out 60 to 100 signals a minute." },
      { type: "where", pl: "Siedzę w prawym przedsionku, przy ujściu żyły głównej górnej.", en: "I sit in the right atrium, where the superior vena cava opens." },
      { type: "job", pl: "Jestem naturalnym rozrusznikiem serca.", en: "I’m the heart’s natural pacemaker." }
    ],
    answer: { pl: "Węzeł zatokowy", en: "Sinoatrial (SA) node", it: "Nodo senoatriale" },
    options: ["avnode", "hisbundle", "purkinje"],
    why: {
      pl: "Jego komórki depolaryzują się same, bez rozkazu z mózgu. Układ przywspółczulny zwalnia ten rytm, a współczulny go przyspiesza.",
      en: "Its cells depolarise on their own, without orders from the brain. Parasympathetic input slows the rhythm, and sympathetic input speeds it up."
    },
    fact: {
      it: "In italiano il pacemaker si può chiamare anche «segnapassi»: quello che «segna il passo».",
      pl: "Rozrusznik serca można po włosku nazwać także „segnapassi”: to ten, kto „wyznacza krok”.",
      en: "In Italian, a pacemaker can also be called a “segnapassi”: the one who “sets the pace”."
    },
    sources: [
      { for: "case", name: "StatPearls: Physiology, Sinoatrial Node", url: NB + "NBK459238/" },
      { for: "fact", name: "Treccani: segnapassi", url: TR + "vocabolario/segnapassi/" }
    ]
  },
  {
    id: "coronaries", group: "circulation",
    title: { pl: "Śniadanie dla szefa", en: "Breakfast for the Boss" },
    clues: [
      { type: "where", pl: "Odchodzimy od aorty tuż nad jej zastawką.", en: "We branch off the aorta just above its valve." },
      { type: "job", pl: "Do lewej komory krew płynie nami głównie w rozkurczu.", en: "We fill the left ventricle’s own muscle with blood mostly during diastole." },
      { type: "where", pl: "Biegniemy po powierzchni serca, a nasze gałązki wchodzą w głąb.", en: "We run over the surface of the heart, and our branches dive inside." },
      { type: "job", pl: "Karmimy mięsień sercowy.", en: "We feed the heart muscle." }
    ],
    answer: { pl: "Tętnice wieńcowe", en: "Coronary arteries", it: "Arterie coronarie" },
    options: ["carotid", "pulmonaryartery", "venacava"],
    why: {
      pl: "Podczas skurczu napięty mięsień lewej komory uciska swoje naczynia. Dlatego około 80% krwi dostaje w rozkurczu, gdy odpoczywa.",
      en: "During systole, the tight muscle of the left ventricle squeezes its own vessels. That’s why it gets about 80% of its blood in diastole, while it rests."
    },
    fact: {
      it: "Si chiamano «coronarie» perché circondano il cuore come una corona.",
      pl: "Nazywają się „coronarie”, bo otaczają serce jak korona. Po polsku mamy podobnie: wieniec.",
      en: "They’re called “coronarie” because they circle the heart like a crown."
    },
    sources: [
      { for: "case", name: "StatPearls: Coronary Circulation", url: NB + "NBK482413/" },
      { for: "case", name: "StatPearls: Anatomy, Heart Aorta", url: NB + "NBK538140/" },
      { for: "fact", name: "Treccani: coronario", url: TR + "vocabolario/coronario/" }
    ]
  },
  {
    id: "portalvein", group: "circulation",
    title: { pl: "Dostawa do fabryki", en: "Delivery to the Factory" },
    clues: [
      { type: "where", pl: "Tworzą mnie głównie żyła krezkowa górna i żyła śledzionowa.", en: "I’m formed mainly by the superior mesenteric vein and the splenic vein." },
      { type: "job", pl: "Nie płynę prosto do serca: najpierw znów rozgałęziam się na drobne naczynia.", en: "I don’t go straight to the heart: first I branch into tiny vessels again." },
      { type: "job", pl: "Niosę krew pełną składników odżywczych z jelit.", en: "I carry blood full of nutrients from the gut." },
      { type: "job", pl: "Wątroba dostaje ode mnie około trzech czwartych swojej krwi.", en: "The liver gets about three quarters of its blood from me." }
    ],
    answer: { pl: "Żyła wrotna", en: "Portal vein", it: "Vena porta" },
    options: ["venacava", "hepaticveins", "renalvein"],
    why: {
      pl: "Resztę krwi wątroba dostaje z tętnicy wątrobowej, bogatej w tlen. Oba strumienie łączą się w zatokach wątrobowych.",
      en: "The rest of the liver’s blood comes from the hepatic artery, which is rich in oxygen. The two streams meet in the liver sinusoids."
    },
    fact: {
      it: "La vena «porta» si chiama come la porta di casa. E «porta» vuol dire anche «trasporta»: infatti porta il sangue al fegato!",
      pl: "Żyła „porta” nazywa się po włosku tak samo jak drzwi. A „porta” znaczy też „niesie”: i rzeczywiście niesie krew do wątroby!",
      en: "The “porta” vein has the same name as a door in Italian. “Porta” also means “carries”: and it does carry blood to the liver!"
    },
    sources: [
      { for: "case", name: "StatPearls: Portal Venous System", url: NB + "NBK554589/" },
      { for: "case", name: "StatPearls: Anatomy, Liver", url: NB + "NBK500014/" },
      { for: "case", name: "StatPearls: Superior Mesenteric Vein", url: NB + "NBK545162/" },
      { for: "fact", name: "Treccani: porta", url: TR + "vocabolario/porta1/" }
    ]
  },
  {
    id: "gallbladder", group: "circulation",
    title: { pl: "Mały magazyn", en: "The Little Storeroom" },
    clues: [
      { type: "looks", pl: "Mam kształt gruszki i 7–10 cm długości.", en: "I’m shaped like a pear and 7 to 10 cm long." },
      { type: "job", pl: "Kurczę się na rozkaz cholecystokininy, gdy zjesz coś tłustego.", en: "I contract on the orders of cholecystokinin, when you eat something fatty." },
      { type: "clinic", pl: "Czasem robią się we mnie kamienie.", en: "Sometimes stones form inside me." },
      { type: "job", pl: "Przechowuję i zagęszczam żółć.", en: "I store bile and make it more concentrated." }
    ],
    answer: { pl: "Pęcherzyk żółciowy", en: "Gallbladder", it: "Cistifellea (colecisti)" },
    options: ["pancreas", "duodenum", "appendix"],
    why: {
      pl: "Żółć powstaje w wątrobie, a pęcherzyk tylko ją przechowuje: mieści 30–50 ml. Cholecystokinina kurczy go i jednocześnie rozluźnia zwieracz Oddiego.",
      en: "Bile is made in the liver, and the gallbladder only stores it: it holds 30–50 ml. Cholecystokinin makes it contract and relaxes the sphincter of Oddi at the same time."
    },
    fact: {
      it: "«Cistifellea» contiene la parola «fiele», cioè bile. Un proverbio dice: «Poco fiele fa amaro molto miele».",
      pl: "W słowie „cistifellea” kryje się „fiele”, czyli żółć. Przysłowie mówi: „Odrobina żółci psuje mnóstwo miodu”.",
      en: "“Cistifellea” contains the word “fiele”, bile. A proverb says: “A little bile makes a lot of honey bitter”."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Gallbladder", url: NB + "NBK459288/" },
      { for: "fact", name: "Treccani: cistifellea", url: TR + "vocabolario/cistifellea/" },
      { for: "fact", name: "Treccani: fiele", url: TR + "vocabolario/fiele/" }
    ]
  },
  {
    id: "nephron", group: "circulation",
    title: { pl: "Najmniejszy pracownik", en: "The Smallest Worker" },
    clues: [
      { type: "where", pl: "Zaczynam się w korze, zanurzam się w rdzeniu i wracam do kory.", en: "I start in the cortex, dip into the medulla and come back to the cortex." },
      { type: "looks", pl: "Jedna moja część wygląda jak spinka do włosów.", en: "One part of me looks like a hairpin." },
      { type: "job", pl: "Najpierw filtruję krew, a potem odzyskuję to, co się jeszcze przyda.", en: "First I filter the blood, then I take back whatever is still useful." },
      { type: "job", pl: "Jestem podstawową jednostką nerki.", en: "I’m the basic working unit of the kidney." }
    ],
    answer: { pl: "Nefron", en: "Nephron", it: "Nefrone" },
    options: ["osteon", "alveolus", "liverlobule"],
    why: {
      pl: "Kolejne odcinki: kłębuszek, kanalik kręty bliższy, pętla Henlego, kanalik kręty dalszy. Dalej mocz spływa do cewki zbiorczej.",
      en: "The parts in order: glomerulus, proximal convoluted tubule, loop of Henle, distal convoluted tubule. From there, urine drains into the collecting duct."
    },
    fact: {
      it: "Nel 1666 Marcello Malpighi pubblicò a Bologna il «De viscerum structura»: uno dei trattati è dedicato ai reni.",
      pl: "W 1666 roku Marcello Malpighi wydał w Bolonii „De viscerum structura”: jeden z traktatów poświęcił nerkom.",
      en: "In 1666 Marcello Malpighi published “De viscerum structura” in Bologna: one of its treatises is about the kidneys."
    },
    sources: [
      { for: "case", name: "StatPearls: Histology, Nephron", url: NB + "NBK554411/" },
      { for: "fact", name: "Treccani: Marcello Malpighi", url: TR + "enciclopedia/marcello-malpighi" + BIO }
    ]
  },
  {
    id: "ureter", group: "circulation",
    title: { pl: "Zjeżdżalnia", en: "The Slide" },
    clues: [
      { type: "looks", pl: "Jestem cienką rurką: mam tylko 3–4 mm średnicy.", en: "I’m a thin tube, only 3–4 mm across." },
      { type: "where", pl: "Schodzę przed mięśniem lędźwiowym i krzyżuję naczynia biodrowe.", en: "I run down in front of the psoas muscle and cross the iliac vessels." },
      { type: "clinic", pl: "Mam wąskie miejsca, w których lubią utknąć kamienie.", en: "I have narrow spots where stones like to get stuck." },
      { type: "job", pl: "Prowadzę mocz z nerki do pęcherza.", en: "I carry urine from the kidney to the bladder." }
    ],
    answer: { pl: "Moczowód", en: "Ureter", it: "Uretere" },
    options: ["urethra", "vasdeferens", "renalartery"],
    why: {
      pl: "Mocz nie tylko spływa: popycha go perystaltyka, czyli fale skurczów ściany. Nie myl moczowodu z cewką moczową, która wyprowadza mocz z pęcherza.",
      en: "Urine doesn’t just run down: peristalsis, waves of contraction in the wall, pushes it along. Don’t confuse the ureter with the urethra, which carries urine out of the bladder."
    },
    fact: {
      it: "In italiano «calcolo» è sia quello di matematica sia quello renale: entrambi vengono dal latino «calculus», «pietruzza».",
      pl: "Po włosku „calcolo” to i rachunek w matematyce, i kamień nerkowy: oba słowa pochodzą od łacińskiego „calculus”, czyli „kamyczek”.",
      en: "In Italian, “calcolo” is both a sum in maths and a kidney stone: both come from the Latin “calculus”, “little stone”."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Ureter", url: NB + "NBK532980/" },
      { for: "fact", name: "Treccani: calcolo (matematica)", url: TR + "vocabolario/calcolo1/" },
      { for: "fact", name: "Treccani: calcolo (medicina)", url: TR + "vocabolario/calcolo2/" }
    ]
  },

  /* ==================== CELLS, TISSUES, MOLECULES ==================== */
  {
    id: "haemoglobin", group: "basics",
    title: { pl: "Czerwona taksówka", en: "The Red Taxi" },
    clues: [
      { type: "looks", pl: "Jestem białkiem złożonym z czterech łańcuchów.", en: "I’m a protein made of four chains." },
      { type: "looks", pl: "Każdy łańcuch trzyma cząsteczkę hemu z jonem żelaza.", en: "Each chain holds a haem molecule with an iron ion." },
      { type: "job", pl: "Zabieram naraz czterech pasażerów: cztery cząsteczki tlenu.", en: "I carry four passengers at a time: four molecules of oxygen." },
      { type: "where", pl: "W jednej czerwonej krwince jest mnie około 300 milionów cząsteczek.", en: "There are about 300 million of me in a single red blood cell." }
    ],
    answer: { pl: "Hemoglobina", en: "Haemoglobin", it: "Emoglobina" },
    options: ["myoglobin", "albumin", "collagen"],
    why: {
      pl: "W płucach tlen wiąże się z żelazem i powstaje jasnoczerwona oksyhemoglobina. W tkankach hemoglobina oddaje część tlenu i ciemnieje.",
      en: "In the lungs oxygen binds to the iron, forming bright red oxyhaemoglobin. In the tissues haemoglobin gives up some of its oxygen and turns darker."
    },
    fact: {
      it: "L’AVIS, l’associazione italiana dei donatori di sangue, nacque nel 1927: all’appello di Vittorio Formentano a Milano risposero 17 persone.",
      pl: "AVIS, włoskie stowarzyszenie dawców krwi, powstało w 1927 roku: na apel Vittoria Formentana w Mediolanie odpowiedziało 17 osób.",
      en: "AVIS, Italy’s association of blood donors, was born in 1927: 17 people answered Vittorio Formentano’s appeal in Milan."
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: Erythrocytes", url: OS + "18-3-erythrocytes" },
      { for: "fact", name: "AVIS: La storia", url: "https://www.avis.it/chi-siamo/la-storia/" }
    ]
  },
  {
    id: "mitochondrion", group: "basics",
    title: { pl: "Fasolka z energią", en: "The Energetic Bean" },
    clues: [
      { type: "looks", pl: "Mam dwie błony, a wewnętrzna jest mocno pofałdowana.", en: "I have two membranes, and the inner one is heavily folded." },
      { type: "looks", pl: "Z kształtu przypominam fasolkę, a moje fałdy to grzebienie.", en: "I’m shaped like a bean, and my folds are called cristae." },
      { type: "where", pl: "W neuronie jest mnie ponad tysiąc, a w komórce kostnej tylko paręset.", en: "A neuron has over a thousand of me, a bone cell only a couple of hundred." },
      { type: "job", pl: "Zamieniam energię z glukozy w ATP.", en: "I turn the energy in glucose into ATP." }
    ],
    answer: { pl: "Mitochon\u00ADdrium", en: "Mitochon\u00ADdrion", it: "Mitocondrio" },
    options: ["nucleus", "lysosome", "peroxisome"],
    why: {
      pl: "Na pofałdowanej błonie wewnętrznej zachodzą reakcje oddychania komórkowego. Im więcej fałd, tym większa powierzchnia. Im więcej energii potrzebuje komórka, tym więcej ma mitochondriów.",
      en: "Reactions of cellular respiration take place along the folded inner membrane. More folds mean more surface. The more energy a cell needs, the more mitochondria it has."
    },
    fact: {
      it: "«Mitocondrio» unisce due parole greche: «filo» e «granello».",
      pl: "„Mitocondrio” łączy dwa greckie słowa: „nić” i „ziarenko”.",
      en: "“Mitocondrio” joins two Greek words: “thread” and “grain”."
    },
    sources: [
      { for: "case", name: "OpenStax: The Cytoplasm and Cellular Organelles", url: OS + "3-2-the-cytoplasm-and-cellular-organelles" },
      { for: "fact", name: "Treccani, Vocabolario: mitocondrio", url: TR + "vocabolario/mitocondrio/" }
    ]
  },
  {
    id: "golgi", group: "basics",
    title: { pl: "Naleśniki na poczcie", en: "Pancakes at the Post Office" },
    clues: [
      { type: "looks", pl: "Wyglądam jak stos spłaszczonych naleśników.", en: "I look like a stack of flattened pancakes." },
      { type: "looks", pl: "Mam dwie strony: jedna przyjmuje przesyłki, a druga je wysyła.", en: "I have two sides: one receives parcels, the other sends them out." },
      { type: "job", pl: "Sortuję, przerabiam i pakuję białka z siateczki szorstkiej.", en: "I sort, modify and pack proteins from the rough ER." },
      { type: "name", pl: "Noszę nazwisko włoskiego noblisty, który pracował w Pawii.", en: "I carry the name of an Italian Nobel laureate who worked in Pavia." }
    ],
    answer: { pl: "Aparat Golgiego", en: "Golgi apparatus", it: "Apparato di Golgi" },
    options: ["roughER", "lysosome", "ribosome"],
    why: {
      pl: "Białka przypływają w pęcherzykach z siateczki szorstkiej, a wychodzą zapakowane w nowe pęcherzyki. Część trafia na eksport, a z części powstają lizosomy.",
      en: "Proteins arrive in vesicles from the rough ER and leave packed in new ones. Some are exported, and some become lysosomes."
    },
    fact: {
      it: "Camillo Golgi annunciò la scoperta a Pavia nell’aprile del 1898: «un fino ed elegante reticolo» nascosto nella cellula. Nel 1906 vinse il Nobel insieme a Cajal.",
      pl: "Camillo Golgi ogłosił odkrycie w Pawii w kwietniu 1898 roku: „delikatną i elegancką siateczkę” ukrytą w komórce. W 1906 roku dostał Nobla razem z Cajalem.",
      en: "Camillo Golgi announced the discovery in Pavia in April 1898: “a fine and elegant network” hidden in the cell. In 1906 he won the Nobel Prize together with Cajal."
    },
    sources: [
      { for: "case", name: "OpenStax: The Cytoplasm and Cellular Organelles", url: OS + "3-2-the-cytoplasm-and-cellular-organelles" },
      { for: "both", name: "Treccani: Camillo Golgi", url: TR + "enciclopedia/camillo-golgi" + BIO }
    ]
  },
  {
    id: "insulin", group: "basics",
    title: { pl: "Klucz z wyspy", en: "The Key from the Island" },
    clues: [
      { type: "where", pl: "Rodzę się na małych wyspach.", en: "I’m born on small islands." },
      { type: "job", pl: "Wyruszam w drogę, gdy we krwi rośnie poziom glukozy.", en: "I set off when the glucose level in the blood rises." },
      { type: "job", pl: "Pomagam mięśniom i tkance tłuszczowej wpuścić glukozę do środka.", en: "I help muscle and fat cells let glucose in." },
      { type: "where", pl: "Produkują mnie komórki beta trzustki.", en: "The beta cells of the pancreas make me." }
    ],
    answer: { pl: "Insulina", en: "Insulin", it: "Insulina" },
    options: ["glucagon", "cortisol", "thyroxine"],
    why: {
      pl: "Pod wpływem insuliny pęcherzyki z transporterami glukozy łączą się z błoną komórki i glukoza może wejść. Glukagon działa odwrotnie: podnosi stężenie glukozy we krwi.",
      en: "Insulin makes vesicles carrying glucose transporters fuse with the cell membrane, so glucose can enter. Glucagon does the opposite: it raises blood glucose."
    },
    fact: {
      it: "«Insulina» viene dal latino «insula», isola: è prodotta nelle isole di Langerhans.",
      pl: "„Insulina” pochodzi od łacińskiego „insula”, czyli wyspa: powstaje w wyspach Langerhansa.",
      en: "“Insulina” comes from the Latin “insula”, island: it is made in the islets of Langerhans."
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: The Endocrine Pancreas", url: OS + "17-9-the-endocrine-pancreas" },
      { for: "fact", name: "Treccani, Vocabolario: insulina", url: TR + "vocabolario/insulina/" }
    ]
  },
  {
    id: "venousvalves", group: "basics",
    title: { pl: "Drzwi w jedną stronę", en: "One-Way Doors" },
    clues: [
      { type: "where", pl: "Najłatwiej znaleźć nas w kończynach, zwłaszcza w nogach.", en: "You’ll find us most easily in the limbs, especially the legs." },
      { type: "looks", pl: "Jesteśmy fałdami wewnętrznej warstwy naczynia.", en: "We are folds of a vessel’s inner layer." },
      { type: "where", pl: "Nasze naczynia mają cienkie ściany i niskie ciśnienie.", en: "Our vessels have thin walls and low pressure." },
      { type: "job", pl: "Pilnujemy, żeby krew płynęła do serca i nie cofała się w dół.", en: "We make sure blood flows towards the heart and doesn’t slip back down." }
    ],
    answer: { pl: "Zastawki żylne", en: "Venous valves", it: "Valvole venose" },
    options: ["mitral", "precapillary", "lymphnodes"],
    why: {
      pl: "W żyłach nóg ciśnienie jest niskie, a grawitacja ciągnie krew w dół. Zastawki działają jak drzwi, które otwierają się tylko w stronę serca.",
      en: "Pressure in the leg veins is low and gravity pulls the blood down. The valves work like doors that open only towards the heart."
    },
    fact: {
      it: "Girolamo Fabrici d’Acquapendente descrisse con precisione le valvole delle vene nel 1603, ma non ne capì bene la funzione. A Padova fece costruire il teatro anatomico, ancora oggi conservato.",
      pl: "Girolamo Fabrici d’Acquapendente dokładnie opisał zastawki żylne w 1603 roku, ale źle zrozumiał ich funkcję. W Padwie zbudował teatr anatomiczny, który zachował się do dziś.",
      en: "Girolamo Fabrici d’Acquapendente described the valves of the veins precisely in 1603, but misread what they do. In Padua he built the anatomical theatre, which still survives today."
    },
    sources: [
      { for: "case", name: "OpenStax: Structure and Function of Blood Vessels", url: OS + "20-1-structure-and-function-of-blood-vessels" },
      { for: "fact", name: "Treccani: Girolamo Fabrici d’Acquapendente", url: TR + "enciclopedia/girolamo-fabrici-d-acquapendente/" }
    ]
  },
  {
    id: "actionpotential", group: "basics",
    title: { pl: "Iskra", en: "The Spark" },
    clues: [
      { type: "job", pl: "Jestem sygnałem, którym neurony przekazują sobie wiadomości.", en: "I’m the signal that neurons use to send messages." },
      { type: "looks", pl: "Zaczynam od −70 mV i na chwilę wyskakuję do +30 mV.", en: "I start at −70 mV and leap to +30 mV for a moment." },
      { type: "job", pl: "Najpierw do komórki wpada sód, a potem wypływa z niej potas.", en: "First sodium rushes into the cell, then potassium flows out." },
      { type: "where", pl: "Biegnę wzdłuż aksonu aż do jego zakończeń.", en: "I race along the axon all the way to its endings." }
    ],
    answer: { pl: "Potencjał czynno\u00ADściowy", en: "Action potential", it: "Potenziale d’azione" },
    options: ["restingpotential", "neurotransmitter", "myelin"],
    why: {
      pl: "Napływ sodu to depolaryzacja, a wypływ potasu to repolaryzacja. Potas zamyka drzwi trochę za późno, więc przez chwilę trwa hiperpolaryzacja.",
      en: "Sodium flowing in is depolarisation, and potassium flowing out is repolarisation. The potassium channels close a little late, so there is a brief hyperpolarisation."
    },
    fact: {
      it: "Nel 1791 Luigi Galvani, a Bologna, raccontò come una scintilla elettrica facesse contrarre le zampe di una rana.",
      pl: "W 1791 roku Luigi Galvani z Bolonii opisał, jak iskra elektryczna wywołuje skurcz żabich udek.",
      en: "In 1791 Luigi Galvani of Bologna described how an electric spark made a frog’s legs twitch."
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: The Action Potential", url: OS + "12-4-the-action-potential" },
      { for: "fact", name: "Treccani: Luigi Galvani", url: TR + "enciclopedia/luigi-galvani" + BIO }
    ]
  },
  {
    id: "pacinian", group: "basics",
    title: { pl: "Cebulka w skórze", en: "An Onion in the Skin" },
    clues: [
      { type: "looks", pl: "Pod mikroskopem wyglądam jak przekrojona cebula.", en: "Under the microscope I look like a sliced onion." },
      { type: "where", pl: "Siedzę głęboko w skórze właściwej i w tkance podskórnej.", en: "I sit deep in the dermis and in the tissue under the skin." },
      { type: "looks", pl: "Moje blaszki otaczają jedno zakończenie nerwowe.", en: "My layers wrap around a nerve ending." },
      { type: "job", pl: "Wyczuwam głęboki ucisk i szybkie wibracje, na przykład telefonu w kieszeni.", en: "I sense deep pressure and fast vibration, like a phone buzzing in a pocket." }
    ],
    answer: { pl: "Ciałko Paciniego (blaszkowate)", en: "Pacinian (lamellated) corpuscle", it: "Corpuscolo di Pacini" },
    options: ["meissner", "merkel", "hairfollicle"],
    why: {
      pl: "Ciałka Paciniego najlepiej reagują na drgania około 250 Hz. Lekki dotyk to zadanie ciałek Meissnera, które leżą płycej, na przykład w opuszkach palców.",
      en: "Pacinian corpuscles respond best to vibration of around 250 Hz. Light touch is the job of Meissner corpuscles, which lie nearer the surface, for example in the fingertips."
    },
    fact: {
      it: "Filippo Pacini cominciò a studiarli nel 1831, appena iscritto al secondo anno di medicina, con un piccolo microscopio di legno comprato al mercato di Pistoia.",
      pl: "Filippo Pacini zaczął je badać w 1831 roku, tuż po zapisaniu się na drugi rok medycyny, małym drewnianym mikroskopem kupionym na targu w Pistoi.",
      en: "Filippo Pacini began studying them in 1831, just after enrolling in his second year of medicine, with a little wooden microscope bought at the market in Pistoia."
    },
    sources: [
      { for: "case", name: "OpenStax Anatomy and Physiology: Sensory Perception", url: OS + "14-1-sensory-perception" },
      { for: "case", name: "StatPearls: Neuroanatomy, Touch Receptor", url: NB + "NBK547731/" },
      { for: "fact", name: "Treccani: Filippo Pacini", url: TR + "enciclopedia/filippo-pacini" + BIO }
    ]
  },
  {
    id: "sertoli", group: "basics",
    title: { pl: "Niania", en: "The Nanny" },
    clues: [
      { type: "looks", pl: "Jestem wydłużoną, rozgałęzioną komórką podporową.", en: "I’m a long, branching supporting cell." },
      { type: "job", pl: "Hormon FSH każe mi pracować, a ja odpowiadam inhibiną.", en: "The hormone FSH puts me to work, and I answer with inhibin." },
      { type: "where", pl: "Mieszkam w ścianie kanalików nasiennych.", en: "I live in the wall of the seminiferous tubules." },
      { type: "job", pl: "Otulam dojrzewające plemniki i się nimi opiekuję.", en: "I wrap around the maturing sperm cells and look after them." }
    ],
    answer: { pl: "Komórka Sertolego", en: "Sertoli cell", it: "Cellula del Sertoli" },
    options: ["leydig", "spermatogonium", "smoothmuscle"],
    why: {
      pl: "Łatwo to zapamiętać parami: FSH działa na komórki Sertolego, a LH na komórki Leydiga, które produkują testosteron.",
      en: "It’s easy to remember in pairs: FSH acts on Sertoli cells, and LH acts on Leydig cells, which make testosterone."
    },
    fact: {
      it: "Enrico Sertoli le descrisse nel 1865, l’anno della laurea, e le chiamò «cellule ramificate».",
      pl: "Enrico Sertoli opisał je w 1865 roku, w którym skończył studia, i nazwał „komórkami rozgałęzionymi”.",
      en: "Enrico Sertoli described them in 1865, the year he graduated, and called them “branched cells”."
    },
    sources: [
      { for: "case", name: "OpenStax: Anatomy and Physiology of the Testicular Reproductive System", url: OS + "27-1-anatomy-and-physiology-of-the-testicular-reproductive-system" },
      { for: "fact", name: "Treccani: Enrico Sertoli", url: TR + "enciclopedia/enrico-sertoli" + BIO }
    ]
  },

  /* ============================== HISTOLOGY ============================= */
  {
    id: "platelets", group: "histology",
    title: { pl: "Najmniejsi ratownicy", en: "The Smallest Rescuers" },
    clues: [
      { type: "looks", pl: "Powstajemy, gdy olbrzym ze szpiku kostnego rozpada się na kawałki.", en: "We form when a giant in the bone marrow breaks into pieces." },
      { type: "looks", pl: "Nie mamy jądra i żyjemy zaledwie 7–10 dni.", en: "We have no nucleus and live for only 7 to 10 days." },
      { type: "looks", pl: "Jesteśmy najmniejsze we krwi: mamy około 2 μm średnicy.", en: "We’re the smallest cells in the blood: about 2 μm across." },
      { type: "job", pl: "Gdy się skaleczysz, sklejamy się i zatykamy dziurę w naczyniu.", en: "When you cut yourself, we stick together and plug the hole in the vessel." }
    ],
    answer: { pl: "Płytki krwi", en: "Platelets", it: "Piastrine" },
    options: ["erythrocyte", "lymphocyte", "neutrophil"],
    why: {
      pl: "Olbrzym to megakariocyt: powiela swój materiał, ale się nie dzieli. Płytki nie mają jądra, mają za to ziarnistości, między innymi z ADP, serotoniną i wapniem.",
      en: "The giant is the megakaryocyte: it duplicates its contents but doesn’t divide. Platelets have no nucleus, but they do have granules, some of them holding ADP, serotonin and calcium."
    },
    fact: {
      it: "Nel 1883-84 Giulio Bizzozero pubblicò i suoi studi sulle piastrine: per lui erano il «terzo elemento morfologico» del sangue, dopo i globuli rossi e i bianchi.",
      pl: "W latach 1883–84 Giulio Bizzozero opublikował prace o płytkach: były dla niego „trzecim elementem morfologicznym” krwi, po krwinkach czerwonych i białych.",
      en: "In 1883–84 Giulio Bizzozero published his studies of platelets: to him they were the “third morphological element” of blood, after red and white cells."
    },
    sources: [
      { for: "case", name: "StatPearls: Histology, Platelets", url: NB + "NBK557800/" },
      { for: "fact", name: "Treccani: Giulio Bizzozero", url: TR + "enciclopedia/giulio-bizzozero" + BIO }
    ]
  },
  {
    id: "osteon", group: "histology",
    title: { pl: "Jak słoje drzewa", en: "Like Tree Rings" },
    clues: [
      { type: "looks", pl: "Buduję się z cienkich blaszek ułożonych jedna w drugiej, jak słoje drzewa.", en: "I’m built of thin layers, one inside another, like the rings of a tree." },
      { type: "looks", pl: "Środkiem biegnie kanał z naczyniami i nerwami.", en: "A canal with vessels and nerves runs through my middle." },
      { type: "looks", pl: "W moich jamkach siedzą osteocyty, a łączą je cieniutkie kanaliki.", en: "Osteocytes sit in my little spaces, linked by very fine channels." },
      { type: "name", pl: "Mój środkowy kanał nosi nazwisko Haversa.", en: "My central canal is named after Havers." }
    ],
    answer: { pl: "Osteon", en: "Osteon", it: "Osteone" },
    options: ["trabecula", "hyaline", "tendon"],
    why: {
      pl: "Osteon to podstawowa jednostka budowy kości zbitej. Kanały Haversa biegną zwykle wzdłuż kości, a sąsiednie osteony łączą kanały Volkmanna.",
      en: "The osteon is the basic building unit of compact bone. Haversian canals mostly run along the bone, and Volkmann canals connect neighbouring osteons."
    },
    fact: {
      it: "In italiano «osso» ha due plurali: «gli ossi» e «le ossa». Quando si parla dello scheletro si dice «le ossa».",
      pl: "Po włosku „osso” (kość) ma dwie liczby mnogie: „gli ossi” i „le ossa”. Gdy mowa o szkielecie, mówi się „le ossa”.",
      en: "In Italian, “osso” (bone) has two plurals: “gli ossi” and “le ossa”. When you’re talking about the skeleton, it’s “le ossa”."
    },
    sources: [
      { for: "case", name: "StatPearls: Histology, Bone", url: NB + "NBK541132/" },
      { for: "case", name: "StatPearls: Anatomy, Bones", url: NB + "NBK537199/" },
      { for: "case", name: "Treccani: osteone", url: TR + "vocabolario/osteone/" },
      { for: "fact", name: "Treccani: osso", url: TR + "vocabolario/osso/" }
    ]
  },
  {
    id: "skeletalmuscle", group: "histology",
    title: { pl: "Olbrzym w paski", en: "The Stripy Giant" },
    clues: [
      { type: "looks", pl: "Jestem jedną komórką, ale jąder mam wiele, wszystkie tuż przy błonie.", en: "I’m a single cell, but I have many nuclei, all of them close to the membrane." },
      { type: "looks", pl: "Mam najwyżej 100 μm grubości, a długość liczę w centymetrach.", en: "I’m at most 100 μm thick, but my length is measured in centimetres." },
      { type: "looks", pl: "Pod mikroskopem widać u mnie prążki: to równo ułożone sarkomery.", en: "Under the microscope I have stripes: neatly lined-up sarcomeres." },
      { type: "job", pl: "Kurczę się, kiedy Ty tego chcesz, i poruszam Twoimi kośćmi.", en: "I contract when you want me to, and I move your bones." }
    ],
    answer: { pl: "Włókno mięśnia szkieletowego", en: "Skeletal muscle fibre", it: "Fibra muscolare scheletrica" },
    options: ["cardiacmuscle", "smoothmuscle", "fibroblast"],
    why: {
      pl: "Skąd tyle jąder? Takie włókno powstaje z wielu zlanych ze sobą mioblastów. Mięśnie szkieletowe to około 40% masy ciała.",
      en: "Why so many nuclei? Each fibre forms from many myoblasts fused together. Skeletal muscle makes up about 40% of body weight."
    },
    fact: {
      it: "«Muscolo» viene dal latino «musculus», cioè «topolino»: certi movimenti dei muscoli ricordano un topo che guizza via.",
      pl: "„Muscolo” (mięsień) pochodzi od łacińskiego „musculus”, czyli „myszka”: niektóre ruchy mięśni przypominają zmykającą mysz.",
      en: "“Muscolo” (muscle) comes from the Latin “musculus”, “little mouse”: some muscle movements look like a mouse darting away."
    },
    sources: [
      { for: "case", name: "StatPearls: Physiology, Skeletal Muscle", url: NB + "NBK537139/" },
      { for: "case", name: "StatPearls: Histology, Muscle", url: NB + "NBK537195/" },
      { for: "fact", name: "Treccani: muscolo", url: TR + "vocabolario/muscolo/" }
    ]
  },
  {
    id: "cardiacmuscle", group: "histology",
    title: { pl: "Praca bez urlopu", en: "No Days Off" },
    clues: [
      { type: "looks", pl: "Rozgałęziam się i mam mnóstwo mitochondriów.", en: "I branch, and I’m packed with mitochondria." },
      { type: "looks", pl: "Mam prążki, ale tylko jedno jądro, w samym środku.", en: "I have stripes, but only one nucleus, right in the centre." },
      { type: "looks", pl: "Z sąsiadkami łączą mnie wstawki, widoczne jako poprzeczne linie.", en: "Intercalated discs join me to my neighbours. You see them as lines across me." },
      { type: "job", pl: "Kurczę się bez Twojej woli, przy każdym uderzeniu serca.", en: "I contract without being told to, with every beat of your heart." }
    ],
    answer: { pl: "Komórka mięśnia sercowego", en: "Cardiac muscle cell", it: "Cardiomiocita" },
    options: ["skeletalmuscle", "smoothmuscle", "neuron"],
    why: {
      pl: "We wstawkach są połączenia szczelinowe. Przez nie impuls przechodzi z komórki na komórkę, dlatego kurczą się razem. Desmosomy trzymają je mocno przy sobie.",
      en: "Intercalated discs contain gap junctions. The impulse passes through them from cell to cell, so the cells contract together. Desmosomes hold them firmly to each other."
    },
    fact: {
      it: "Il «De motu animalium» di Giovanni Alfonso Borelli uscì a Roma nel 1680-81: il cuore vi è descritto come una pompa muscolare.",
      pl: "„De motu animalium” Giovanniego Alfonsa Borellego ukazało się w Rzymie w latach 1680–81: serce jest tam opisane jako pompa mięśniowa.",
      en: "Giovanni Alfonso Borelli’s “De motu animalium” came out in Rome in 1680–81: it describes the heart as a muscular pump."
    },
    sources: [
      { for: "case", name: "StatPearls: Physiology, Cardiac Muscle", url: NB + "NBK572070/" },
      { for: "case", name: "StatPearls: Histology, Muscle", url: NB + "NBK537195/" },
      { for: "fact", name: "Treccani: Giovanni Alfonso Borelli", url: TR + "enciclopedia/giovanni-alfonso-borelli" + BIO }
    ]
  },
  {
    id: "goblet", group: "histology",
    title: { pl: "Mała, ale hojna", en: "Small but Generous" },
    clues: [
      { type: "where", pl: "Siedzę w nabłonku jelita, rozsiana między enterocytami.", en: "I sit in the lining of the gut, scattered among the enterocytes." },
      { type: "where", pl: "Spotkasz mnie też w dużych drogach oddechowych.", en: "You’ll also find me in the large airways." },
      { type: "job", pl: "Wydzielam śluz, który chroni sąsiednie komórki.", en: "I secrete mucus, which protects the cells around me." },
      { type: "name", pl: "Nazwę zawdzięczam kształtowi: przypominam naczynie do picia.", en: "I’m named after my shape: I look like something you’d drink from." }
    ],
    answer: { pl: "Komórka kubkowa", en: "Goblet cell", it: "Cellula caliciforme" },
    options: ["paneth", "parietalcell", "ciliatedcell"],
    why: {
      pl: "Kształt nadają jej ziarnistości wypełnione mucyną. We wrzodziejącym zapaleniu jelita grubego komórek kubkowych wyraźnie ubywa.",
      en: "Its shape comes from granules filled with mucin. In ulcerative colitis, the number of goblet cells drops sharply."
    },
    fact: {
      it: "«Caliciforme» vuol dire «a forma di calice». Pensaci al prossimo brindisi!",
      pl: "„Caliciforme” znaczy „w kształcie kielicha”. Pomyśl o tym przy następnym toaście!",
      en: "“Caliciforme” means “shaped like a goblet”. Think of it at your next toast!"
    },
    sources: [
      { for: "case", name: "StatPearls: Histology, Goblet Cells", url: NB + "NBK553208/" },
      { for: "case", name: "StatPearls: Anatomy, Small Intestine", url: NB + "NBK459366/" },
      { for: "fact", name: "Treccani: caliciforme", url: TR + "vocabolario/caliciforme/" }
    ]
  },
  {
    id: "hyaline", group: "histology",
    title: { pl: "Gładka sztuka", en: "Smooth Operator" },
    clues: [
      { type: "looks", pl: "Nie mam naczyń krwionośnych ani nerwów. Składniki odżywcze docierają do mnie przez dyfuzję.", en: "I have no blood vessels and no nerves. My nutrients arrive by diffusion." },
      { type: "looks", pl: "Moje komórki mieszkają w jamkach, a otacza je kolagen typu II.", en: "My cells live in little spaces, surrounded by type II collagen." },
      { type: "looks", pl: "Jestem niebieskobiała i gładka w dotyku.", en: "I’m bluish white and smooth to the touch." },
      { type: "where", pl: "Znajdziesz mnie w tchawicy, w nosie i w płytkach wzrostu kości.", en: "You’ll find me in the trachea, the nose and the growth plates of bones." }
    ],
    answer: { pl: "Chrząstka szklista", en: "Hyaline cartilage", it: "Cartilagine ialina" },
    options: ["elasticcartilage", "fibrocartilage", "compactbone"],
    why: {
      pl: "To najczęstszy rodzaj chrząstki. Chrząstkę sprężystą znajdziesz w uchu i nagłośni, a włóknistą w krążkach międzykręgowych i łąkotkach.",
      en: "It’s the most common kind of cartilage. Elastic cartilage is found in the ear and epiglottis, and fibrocartilage in the intervertebral discs and menisci."
    },
    fact: {
      it: "«Ialino» viene dal greco «hýalos», «vetro»: questa cartilagine ha proprio un aspetto vitreo.",
      pl: "„Ialino” (szklisty) pochodzi od greckiego „hýalos”, czyli „szkło”: ta chrząstka naprawdę wygląda jak szkło.",
      en: "“Ialino” (hyaline) comes from the Greek “hýalos”, “glass”: this cartilage really does look glassy."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Cartilage", url: NB + "NBK532964/" },
      { for: "fact", name: "Treccani: ialino", url: TR + "vocabolario/ialino/" }
    ]
  },
  {
    id: "neuron", group: "histology",
    title: { pl: "Rozmowna komórka", en: "The Chatty Cell" },
    clues: [
      { type: "looks", pl: "Zwykle mam kilka krótkich wypustek i jedną długą.", en: "I usually have several short branches and one long one." },
      { type: "looks", pl: "Ta długa bywa rekordowa: może mieć ponad metr.", en: "The long one can break records: it may be over a metre long." },
      { type: "job", pl: "Krótkimi odbieram wiadomości, a długą wysyłam je dalej.", en: "I receive messages through the short ones and send them on through the long one." },
      { type: "name", pl: "Moje wypustki to dendryty i akson.", en: "My branches are called dendrites and an axon." }
    ],
    answer: { pl: "Neuron", en: "Neuron", it: "Neurone" },
    options: ["astrocyte", "oligodendrocyte", "schwann"],
    why: {
      pl: "Najdłuższe aksony biegną w nerwie kulszowym. Na końcu aksonu sygnał elektryczny zmienia się w chemiczny: uwalniają się neuroprzekaźniki.",
      en: "The longest axons run in the sciatic nerve. At the end of the axon the electrical signal turns into a chemical one: neurotransmitters are released."
    },
    fact: {
      it: "Nel 1873 Camillo Golgi mise a punto la «reazione nera», che colora le cellule nervose, in un piccolo laboratorio dentro un ospizio di Abbiategrasso.",
      pl: "W 1873 roku Camillo Golgi opracował „czarną reakcję”, która barwi komórki nerwowe, w małym laboratorium w przytułku w Abbiategrasso.",
      en: "In 1873 Camillo Golgi developed the “black reaction”, which stains nerve cells, in a small laboratory inside a hospice in Abbiategrasso."
    },
    sources: [
      { for: "case", name: "StatPearls: Neuroanatomy, Neurons", url: NB + "NBK441977/" },
      { for: "case", name: "StatPearls: Histology, Axon", url: NB + "NBK554388/" },
      { for: "fact", name: "Treccani: Camillo Golgi", url: TR + "enciclopedia/camillo-golgi" + BIO }
    ]
  },
  {
    id: "epidermis", group: "histology",
    title: { pl: "Na pierwszej linii", en: "On the Front Line" },
    clues: [
      { type: "looks", pl: "Nowe komórki powstają u mnie na samym dole i wędrują ku górze.", en: "My new cells are born at the very bottom and travel upwards." },
      { type: "looks", pl: "Po drodze tracą jądra, a na wierzchu są już martwe i pełne keratyny.", en: "On the way they lose their nuclei, and at the top they are dead and full of keratin." },
      { type: "looks", pl: "Jestem nabłonkiem wielowarstwowym płaskim. Na dłoniach i stopach mam o jedną warstwę więcej.", en: "I’m a stratified squamous epithelium. On the palms and soles I have one extra layer." },
      { type: "where", pl: "Jestem najbardziej zewnętrzną częścią skóry.", en: "I’m the outermost part of the skin." }
    ],
    answer: { pl: "Naskórek", en: "Epidermis", it: "Epidermide" },
    options: ["dermis", "hypodermis", "urothelium"],
    why: {
      pl: "Warstwy od dołu: podstawna, kolczysta, ziarnista, jasna (tylko na dłoniach i stopach) i rogowa. W podstawnej siedzą melanocyty, które przekazują melaninę keratynocytom.",
      en: "The layers from the bottom up: basale, spinosum, granulosum, lucidum (only on palms and soles) and corneum. The basal layer holds the melanocytes, which pass melanin on to keratinocytes."
    },
    fact: {
      it: "Lo strato spinoso dell’epidermide è detto anche «strato malpighiano», dal nome di Marcello Malpighi.",
      pl: "Warstwę kolczystą naskórka nazywa się po włosku także „strato malpighiano”, od nazwiska Marcella Malpighiego.",
      en: "In Italian, the spinous layer of the epidermis is also called “strato malpighiano”, after Marcello Malpighi."
    },
    sources: [
      { for: "case", name: "StatPearls: Histology, Skin", url: NB + "NBK537325/" },
      { for: "case", name: "StatPearls: Anatomy, Skin, Epidermis", url: NB + "NBK470464/" },
      { for: "fact", name: "Treccani: malpighiano", url: TR + "vocabolario/malpighiano/" }
    ]
  },
  {
    id: "glomerulus", group: "histology",
    title: { pl: "Wybredne sitko", en: "The Picky Sieve" },
    clues: [
      { type: "where", pl: "W każdym z dwóch bliźniaczych narządów jest nas około miliona, i to tylko w korze.", en: "There are about a million of us in each of a pair of organs, and only in the cortex." },
      { type: "looks", pl: "Otulają mnie podocyty, komórki z wypustkami jak stopki.", en: "I’m wrapped in podocytes, cells with little foot-like processes." },
      { type: "job", pl: "Przepuszczam wodę, jony i glukozę, ale zatrzymuję albuminę.", en: "I let water, ions and glucose through, but I hold back albumin." },
      { type: "looks", pl: "Jestem motkiem naczyń włosowatych w torebce Bowmana.", en: "I’m a tuft of capillaries inside Bowman’s capsule." }
    ],
    answer: { pl: "Kłębuszek nerkowy", en: "Glomerulus (kidney)", it: "Glomerulo renale" },
    options: ["henle", "collectingduct", "proximaltubule"],
    why: {
      pl: "Sitko ma trzy warstwy: śródbłonek naczyń, błonę podstawną i podocyty. Gdy podocyty zawodzą, białko ucieka do moczu.",
      en: "The sieve has three layers: the capillary endothelium, the basement membrane and the podocytes. When the podocytes fail, protein escapes into the urine."
    },
    fact: {
      it: "«Glomerulo» viene dal latino «glomus», «gomitolo»: è un piccolo gomitolo di capillari.",
      pl: "„Glomerulo” pochodzi od łacińskiego „glomus”, czyli „kłębek”: to mały kłębek naczyń włosowatych.",
      en: "“Glomerulo” comes from the Latin “glomus”, “ball of yarn”: it’s a little ball of capillaries."
    },
    sources: [
      { for: "case", name: "StatPearls: Histology, Kidney and Glomerulus", url: NB + "NBK554544/" },
      { for: "fact", name: "Treccani: glomerulo", url: TR + "vocabolario/glomerulo/" }
    ]
  },
  {
    id: "villi", group: "histology",
    title: { pl: "Aksamitny dywan", en: "The Velvet Carpet" },
    clues: [
      { type: "looks", pl: "W każdym z nas biegną naczynia krwionośne i chłonne.", en: "Blood vessels and lymphatic vessels run inside each of us." },
      { type: "looks", pl: "Okrywające nas komórki powstają w pobliskich kryptach i żyją tylko 3–5 dni.", en: "The cells that cover us are born in the crypts nearby and last only 3 to 5 days." },
      { type: "job", pl: "Powiększamy powierzchnię, żeby wchłonęło się jak najwięcej.", en: "We enlarge the surface so that as much as possible is absorbed." },
      { type: "where", pl: "Jesteśmy drobnymi wypustkami błony śluzowej jelita cienkiego.", en: "We’re tiny projections of the lining of the small intestine." }
    ],
    answer: { pl: "Kosmki jelitowe", en: "Intestinal villi", it: "Villi intestinali" },
    options: ["microvilli", "crypts", "cilia"],
    why: {
      pl: "Aminokwasy trafiają do krwi, a tłuszcze do naczyń chłonnych. Nie myl kosmków z mikrokosmkami: te drugie są na powierzchni pojedynczych enterocytów.",
      en: "Amino acids go into the blood, and fats into the lymphatic vessels. Don’t confuse villi with microvilli: those sit on the surface of single enterocytes."
    },
    fact: {
      it: "Il 23 luglio 1622 Gaspare Aselli cercava dei nervi in un cane che aveva appena mangiato. Trovò invece i vasi chiliferi, pieni di un liquido «simile al latte».",
      pl: "23 lipca 1622 roku Gaspare Aselli szukał nerwów u psa, który dopiero co zjadł. Znalazł za to naczynia mleczowe, pełne płynu „podobnego do mleka”.",
      en: "On 23 July 1622 Gaspare Aselli was looking for nerves in a dog that had just eaten. Instead he found the lacteal vessels, full of a “milk-like” fluid."
    },
    sources: [
      { for: "case", name: "StatPearls: Anatomy, Small Intestine", url: NB + "NBK459366/" },
      { for: "case", name: "StatPearls: Physiology, Nutrient Absorption", url: NB + "NBK597379/" },
      { for: "fact", name: "Treccani: Gaspare Aselli", url: TR + "enciclopedia/gaspare-aselli" + BIO }
    ]
  }
];

/* Wrong answers: id: [Polish, English] */
window.DD.terms = {
  thyroid: ["Tarczyca", "Thyroid gland"],
  tibia: ["Kość piszczelowa", "Tibia"],
  humerus: ["Kość ramienna", "Humerus"],
  fibula: ["Kość strzałkowa", "Fibula"],
  spleen: ["Śledziona", "The spleen"],
  pancreas: ["Trzustka", "The pancreas"],
  stomach: ["Żołądek", "The stomach"],
  intercostals: ["Mięśnie międzyżebrowe", "Intercostal muscles"],
  peritoneum: ["Otrzewna", "Peritoneum"],
  pleura: ["Opłucna", "Pleura"],
  ovaries: ["Jajniki", "The ovaries"],
  malleus: ["Młoteczek", "Malleus (hammer)"],
  incus: ["Kowadełko", "Incus (anvil)"],
  hyoid: ["Kość gnykowa", "Hyoid bone"],
  femoralnerve: ["Nerw udowy", "Femoral nerve"],
  ulnarnerve: ["Nerw łokciowy", "Ulnar nerve"],
  vagus: ["Nerw błędny", "Vagus nerve"],
  cervix: ["Szyjka macicy", "Cervix"],
  vasdeferens: ["Nasieniowód", "Vas deferens"],
  tricuspid: ["Zastawka trójdzielna", "Tricuspid valve"],
  aorticvalve: ["Zastawka aortalna", "Aortic valve"],
  pulmonaryvalve: ["Zastawka pnia płucnego", "Pulmonary valve"],
  semicircular: ["Kanały półkoliste", "Semicircular canals"],
  eardrum: ["Błona bębenkowa", "Eardrum"],
  eustachian: ["Trąbka słuchowa", "Eustachian tube"],
  pituitary: ["Przysadka", "Pituitary gland"],
  lateralsulcus: ["Bruzda boczna", "Lateral sulcus"],
  parietooccipital: ["Bruzda ciemieniowo-potyliczna", "Parieto-occipital sulcus"],
  longfissure: ["Szczelina podłużna mózgu", "Longitudinal fissure"],
  myoglobin: ["Mioglobina", "Myoglobin"],
  albumin: ["Albumina", "Albumin"],
  collagen: ["Kolagen", "Collagen"],
  nucleus: ["Jądro komórkowe", "Cell nucleus"],
  lysosome: ["Lizosom", "Lysosome"],
  peroxisome: ["Peroksysom", "Peroxisome"],
  roughER: ["Siateczka śródplazma\u00ADtyczna szorstka", "Rough endoplasmic reticulum"],
  ribosome: ["Rybosom", "Ribosome"],
  glucagon: ["Glukagon", "Glucagon"],
  cortisol: ["Kortyzol", "Cortisol"],
  thyroxine: ["Tyroksyna", "Thyroxine"],
  precapillary: ["Zwieracze przed\u00ADwłośniczkowe", "Precapillary sphincters"],
  lymphnodes: ["Węzły chłonne", "Lymph nodes"],
  restingpotential: ["Potencjał spoczynkowy", "Resting potential"],
  neurotransmitter: ["Neuroprzekaźnik", "Neurotransmitter"],
  myelin: ["Osłonka mielinowa", "Myelin sheath"],
  meissner: ["Ciałko Meissnera", "Meissner corpuscle"],
  merkel: ["Komórka Merkla", "Merkel cell"],
  hairfollicle: ["Splot mieszka włosowego", "Hair follicle plexus"],
  leydig: ["Komórka Leydiga", "Leydig cell"],
  spermatogonium: ["Spermatogonium", "Spermatogonium"],
  smoothmuscle: ["Komórka mięśni gładkich", "Smooth muscle cell"],
  maxilla: ["Szczęka", "Maxilla (upper jaw)"],
  zygomatic: ["Kość jarzmowa", "Zygomatic bone"],
  frontalbone: ["Kość czołowa", "Frontal bone"],
  parietal: ["Kość ciemieniowa", "Parietal bone"],
  temporalbone: ["Kość skroniowa", "Temporal bone"],
  ethmoid: ["Kość sitowa", "Ethmoid bone"],
  brachialis: ["Mięsień ramienny", "Brachialis"],
  trapezius: ["Mięsień czworoboczny", "Trapezius"],
  pectoralis: ["Mięsień piersiowy większy", "Pectoralis major"],
  hamstrings: ["Mięśnie kulszowo-goleniowe", "Hamstrings"],
  tibialisanterior: ["Piszczelowy przedni", "Tibialis anterior"],
  gluteus: ["Pośladkowy wielki", "Gluteus maximus"],
  venacava: ["Żyła główna dolna", "Inferior vena cava"],
  carotid: ["Tętnica szyjna wspólna", "Common carotid artery"],
  pulmonaryveins: ["Żyły płucne", "Pulmonary veins"],
  hepaticveins: ["Żyły wątrobowe", "Hepatic veins"],
  renalvein: ["Żyła nerkowa", "Renal vein"],
  renalartery: ["Tętnica nerkowa", "Renal artery"],
  rightventricle: ["Prawa komora serca", "Right ventricle"],
  leftatrium: ["Lewy przedsionek", "Left atrium"],
  rightatrium: ["Prawy przedsionek", "Right atrium"],
  avnode: ["Węzeł przedsionkowo-komorowy", "Atrioventricular (AV) node"],
  hisbundle: ["Pęczek Hisa", "Bundle of His"],
  purkinje: ["Włókna Purkiniego", "Purkinje fibres"],
  duodenum: ["Dwunastnica", "Duodenum"],
  appendix: ["Wyrostek robaczkowy", "Appendix"],
  alveolus: ["Pęcherzyk płucny", "Alveolus"],
  liverlobule: ["Zrazik wątroby", "Liver lobule"],
  urethra: ["Cewka moczowa", "Urethra"],
  erythrocyte: ["Krwinki czerwone", "Red blood cells"],
  lymphocyte: ["Limfocyty", "Lymphocytes"],
  neutrophil: ["Neutrofile", "Neutrophils"],
  trabecula: ["Beleczka kostna", "Bone trabecula"],
  tendon: ["Ścięgno", "Tendon"],
  fibroblast: ["Fibroblast", "Fibroblast"],
  paneth: ["Komórka Panetha", "Paneth cell"],
  parietalcell: ["Komórka okładzinowa żołądka", "Parietal cell of the stomach"],
  ciliatedcell: ["Komórka urzęsiona", "Ciliated cell"],
  elasticcartilage: ["Chrząstka sprężysta", "Elastic cartilage"],
  fibrocartilage: ["Chrząstka włóknista", "Fibrocartilage"],
  compactbone: ["Kość zbita", "Compact bone"],
  astrocyte: ["Astrocyt", "Astrocyte"],
  oligodendrocyte: ["Oligo\u00ADdendrocyt", "Oligo\u00ADdendrocyte"],
  schwann: ["Komórka Schwanna", "Schwann cell"],
  dermis: ["Skóra właściwa", "Dermis"],
  hypodermis: ["Tkanka podskórna", "Subcutaneous tissue"],
  urothelium: ["Nabłonek przejściowy", "Transitional epithelium"],
  henle: ["Pętla Henlego", "Loop of Henle"],
  collectingduct: ["Cewka zbiorcza", "Collecting duct"],
  proximaltubule: ["Kanalik kręty bliższy", "Proximal convoluted tubule"],
  microvilli: ["Mikrokosmki", "Microvilli"],
  crypts: ["Krypty jelitowe", "Intestinal crypts"],
  cilia: ["Rzęski", "Cilia"]
};
})();
