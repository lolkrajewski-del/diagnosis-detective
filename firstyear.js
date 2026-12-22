/* ============================================================================
   THE GINGERBREAD LAB: ANATOMY AND FIRST-YEAR QUESTIONS
   ----------------------------------------------------------------------------
   Easier questions: "What am I?" Four answers are always on show.
   Edit any text between the quotation marks. If a text itself needs a quote
   mark, use „ ” or ’ rather than ".

   Each question has:
     group     "anatomy" or "basics" (which tray the gingerbread sits on)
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
  ureter: ["Moczowód", "Ureter"],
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
  smoothmuscle: ["Komórka mięśni gładkich", "Smooth muscle cell"]
};
})();
