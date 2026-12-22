/* Diagnosis Detective: the game engine. The cases and texts to edit are in cases.js */
(() => {
"use strict";
const D = window.DD;
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ texts */
const voc = D.gift.nameVocativePl || D.gift.name;
const T = {
  pl: {
    tree: "Choinka spraw", back: "← Choinka", quit: "← Wyjdź", sound: "Dźwięk", settings: "Ustawienia",
    giftFor: `Prezent dla ${D.gift.name === "Zosia" ? "Zosi" : D.gift.name}`, giftTap: "Stuknij, żeby rozpakować",
    hello: [
      `Cześć, ${voc}! Jestem Dottor Panettone. Rozgrzej się przy piernikach, a potem rozwiąż 12 spraw i ubierz choinkę!`,
      "Pięknie idzie! Wybierz kolejną bombkę.",
      "Choinka już się błyszczy. Mój lukier też!",
      "Jeszcze tylko trochę i zapali się gwiazda…",
      "Cała choinka ubrana! Stuknij gwiazdę na czubku."
    ],
    ranks: ["Świeżynka w kitlu", "Tropicielka objawów", "Inspektorka Stetoskop", "Komisarz Diagnoza", "Legenda diagnostyki"],
    toNext: n => `Jeszcze ${n} pkt do kolejnej rangi`, topRank: "Najwyższa ranga. Czapki z głów!",
    pts: "pkt", streak: n => `Seria: ${n}`, best: n => `Najlepsza seria: ${n}`,
    lab: "Piernikowe laboratorium", labSub: "Anatomia, histologia i pierwszy rok. Zawsze 4 odpowiedzi do wyboru.", labBack: "← Pierniki", labQ: "Czym jestem?",
    labHello: ["Zgadnij, kto ukrywa się w pierniku! Im mniej wskazówek, tym więcej punktów.", "Pachnie świetnie! Bierz następny.", "Taca prawie pełna. Uczelnia może się schować!", "Wszystkie pierniki polukrowane! Anatomia zjedzona na śniadanie."],
    trays: { anatomy: "Anatomia", bones: "Czaszka i mięśnie", circulation: "Serce, krążenie, wątroba, nerki", basics: "Komórki i fizjologia", histology: "Histologia" }, labNo: n => `Piernik ${n}`, labRight: "Zgadza się!", labNext: "Następny piernik", labAll: "Wróć do pierników",
    labWrong: ["Nie tym razem! Masz za to nową wskazówkę.", "Blisko, ale to nie to. Czytaj dalej.", "Pudło! Skreślamy i szukamy dalej."], labLast: "Nie to! Została już krótsza lista.",
    labPraise: ["Od pierwszej wskazówki! Profesorka anatomii!", "Pięknie, dwie wskazówki wystarczyły.", "Brawo, elegancko wydedukowane!", "Jest! Teraz już na pewno zapamiętasz."], labQuestion: "pytanie",
    duel: "Pojedynek rodzinny", duelSub: "Jeden telefon, 6 osobnych spraw. Czy lekarze mają szansę?", duelGo: "Wróć do pojedynku",
    disclaimer: "To zabawa, nie porada medyczna. Pacjenci są zmyśleni.",
    starLocked: n => `Gwiazda zapali się, gdy zawiśnie wszystkich 12 bombek. Brakuje: ${n}.`,
    caseNo: n => `Sprawa ${n}`, worth: "punktów", clue: n => `Wskazówka ${n}`, openClue: n => `Otwórz wskazówkę ${n}`,
    types: { symptoms: "Objawy", history: "Wywiad", exam: "Badanie", tests: "Wyniki", twist: "Zwrot akcji", where: "Gdzie?", looks: "Jak wyglądam?", job: "Co robię?", clinic: "Z kliniki", name: "Nazwa" },
    guess: "Wiem, co to jest!", hint: "Pomóż mi, Dottore: 4 opcje (−100)", hintAgain: "Pokaż 4 opcje",
    think: ["Hmm, ciekawe. Co ci to przypomina?", "Notuję, notuję… Masz już podejrzanego?", "Teraz robi się gorąco. Jak świeża pizza.", "Oj, trop jest wyraźny!", "Mam wrażenie, że już wiesz…", "Ostatnia wskazówka! Teraz albo nigdy."],
    wrong: ["Mamma mia, to nie to! Masz za to nową wskazówkę.", "Dobry trop, zła choroba. Patrz dalej.", "Pudło! Nawet Sherlock się mylił.", "Nie tym razem. Rodzynki do góry!"],
    ruled: "Wykluczone:", search: "Wpisz nazwę: PL, EN lub IT", confirm: "Tak, stawiam na to!", none: "Nic takiego nie mam w kartotece. Spróbuj innej nazwy.",
    pick: "Kto jest winny?", solved: "Rozwiązane!", missed: "Sprawa wyjaśniona", close: "Zamknij",
    praise: ["Jedna wskazówka?! Geniusz!", "Dwie wskazówki! Dottore jest pod wrażeniem.", "Świetna robota, detektywko!", "Brawo! Logika na szóstkę.", "Jest! Cierpliwość popłaca.", "W ostatniej chwili, ale jest!"],
    missSay: "Tę zapamiętasz na zawsze. Bombka i tak ląduje na choince!",
    why: "Dlaczego?", fact: "Ciekawostka po włosku", translate: "Stuknij, żeby przetłumaczyć", hideTr: "Ukryj tłumaczenie",
    sources: "Źródła", src: { case: "przypadek", fact: "ciekawostka", both: "przypadek i ciekawostka" },
    next: "Następna sprawa", toTree: "Powieś bombkę na choince", toTreeOld: "Wróć na choinkę", share: "Pochwal się",
    shareTxt: (t, s, c) => `🔎 Diagnosis Detective: „${t}”\n${c}\n${s} pkt`, copied: "Skopiowane!",
    msgTitle: `Wesołych Świąt, ${voc}!`, msgDefault: "Cała choinka świeci dzięki Tobie. Niech nowy rok przyniesie Ci same dobre diagnozy, wyspane poranki i mnóstwo panettone!",
    msgBack: "Popatrz na choinkę",
    famIntro: "Jeden telefon na środku stołu. Wskazówki odkrywacie razem, a kto pierwszy wie, stuka w swoje imię.",
    famRules: ["Im mniej wskazówek, tym więcej punktów: od 600 do 100.", "Student wybiera z 4 odpowiedzi. Lekarz musi przeszukać całą listę.", "Błąd kosztuje 50 punktów i pauzę do następnej wskazówki."],
    student: "Student", doctor: "Lekarz", addP: "Dodaj gracza", start: "Zaczynamy!", remove: "Usuń gracza", nameP: "Imię gracza", players: "Kto gra?",
    defaults: [D.gift.name, "Mama", "Tata"], newPlayer: "Gracz",
    who: "Kto wie?", nextClue: n => `Odkryj wskazówkę ${n}`, reveal: "Poddajemy się, pokaż odpowiedź", famTurn: n => `Diagnozuje: ${n}`,
    famRight: n => `${n} ma rację!`, famNobody: "Tym razem wygrała choroba", famWrong: n => `${n}: pudło! −50`, famNext: "Kolejna sprawa", famEnd: "Zobacz podium",
    podium: n => `Wygrywa ${n}!`, tie: "Remis!", again: "Zagraj jeszcze raz", famSay: "Dla zwycięzcy największy kawałek panettone.",
    quitQ: "Zakończyć ten pojedynek? Wynik przepadnie.", quitYes: "Zakończ pojedynek", quitNo: "Gramy dalej",
    reset: "Zacznij grę od nowa", resetQ: "To usunie wszystkie bombki, pierniki i punkty z tego urządzenia. Nie da się tego cofnąć.", resetYes: "Usuń postępy", cancel: "Anuluj",
    soundOn: "Dźwięk: włączony", soundOff: "Dźwięk: wyłączony", saveTip: "Postępy zapisują się tylko na tym urządzeniu."
  },
  en: {
    tree: "The Case Tree", back: "← Tree", quit: "← Leave", sound: "Sound", settings: "Settings",
    giftFor: `A gift for ${D.gift.name}`, giftTap: "Tap to unwrap",
    hello: [
      `Hi, ${D.gift.name}! I’m Dottor Panettone. Warm up with the gingerbread, then solve 12 cases and decorate my tree!`,
      "Going beautifully! Pick your next ornament.",
      "The tree is starting to shine. So is my icing!",
      "Just a little more and the star will light up…",
      "The whole tree is decorated! Tap the star on top."
    ],
    ranks: ["Rookie in a White Coat", "Symptom Sleuth", "Inspector Stethoscope", "Chief Diagnosis Detective", "Diagnosis Legend"],
    toNext: n => `${n} pts to the next rank`, topRank: "Top rank. Hats off!",
    pts: "pts", streak: n => `Streak: ${n}`, best: n => `Best streak: ${n}`,
    lab: "The Gingerbread Lab", labSub: "Anatomy, histology and first year. Always 4 answers to choose from.", labBack: "← Gingerbread", labQ: "What am I?",
    labHello: ["Guess who’s hiding in the gingerbread! Fewer clues means more points.", "Smells wonderful! Take the next one.", "The tray is almost full. Lectures can’t compete!", "Every gingerbread is iced! You had anatomy for breakfast."],
    trays: { anatomy: "Anatomy", bones: "Skull and muscles", circulation: "Heart, circulation, liver, kidneys", basics: "Cells and physiology", histology: "Histology" }, labNo: n => `Gingerbread ${n}`, labRight: "That’s it!", labNext: "Next gingerbread", labAll: "Back to the gingerbread",
    labWrong: ["Not this time! But you get a new clue.", "Close, but no. Read on.", "Missed! Cross it out and keep looking."], labLast: "Not that one! The list just got shorter.",
    labPraise: ["From the very first clue! Professor of anatomy!", "Lovely, two clues were enough.", "Bravo, elegantly deduced!", "Got it! Now you’ll remember it for good."], labQuestion: "the question",
    duel: "Family duel", duelSub: "One phone, 6 separate cases. Do the doctors stand a chance?", duelGo: "Back to the duel",
    disclaimer: "This is a game, not medical advice. The patients are invented.",
    starLocked: n => `The star lights up when all 12 ornaments are hanging. Still missing: ${n}.`,
    caseNo: n => `Case ${n}`, worth: "points", clue: n => `Clue ${n}`, openClue: n => `Open clue ${n}`,
    types: { symptoms: "Symptoms", history: "History", exam: "Examination", tests: "Test results", twist: "The twist", where: "Where?", looks: "How do I look?", job: "What do I do?", clinic: "In the clinic", name: "My name" },
    guess: "I know what it is!", hint: "Help me, Dottore: 4 options (−100)", hintAgain: "Show the 4 options",
    think: ["Hmm, interesting. What does it remind you of?", "Taking notes… Do you have a suspect yet?", "It’s heating up. Like a fresh pizza.", "Ooh, the trail is getting clear!", "I have a feeling you already know…", "Last clue! It’s now or never."],
    wrong: ["Mamma mia, not that one! But you get a new clue.", "Good trail, wrong disease. Keep looking.", "Missed! Even Sherlock got it wrong sometimes.", "Not this time. Raisins up!"],
    ruled: "Ruled out:", search: "Type a name: PL, EN or IT", confirm: "Yes, that’s my diagnosis!", none: "Nothing like that in my files. Try another name.",
    pick: "Who’s the culprit?", solved: "Solved!", missed: "Case explained", close: "Close",
    praise: ["One clue?! Genius!", "Two clues! Dottore is impressed.", "Great work, detective!", "Bravo! Top marks for logic.", "Got it! Patience pays off.", "At the last moment, but you got it!"],
    missSay: "You’ll remember this one forever. The ornament still goes on the tree!",
    why: "Why?", fact: "An Italian fact", translate: "Tap to translate", hideTr: "Hide translation",
    sources: "Sources", src: { case: "the case", fact: "the fact", both: "the case and the fact" },
    next: "Next case", toTree: "Hang the ornament on the tree", toTreeOld: "Back to the tree", share: "Show off",
    shareTxt: (t, s, c) => `🔎 Diagnosis Detective: “${t}”\n${c}\n${s} pts`, copied: "Copied!",
    msgTitle: `Merry Christmas, ${D.gift.name}!`, msgDefault: "The whole tree is glowing because of you. May the new year bring you good diagnoses, well-slept mornings and plenty of panettone!",
    msgBack: "Admire the tree",
    famIntro: "Put one phone in the middle of the table. Uncover the clues together, and whoever knows first taps their name.",
    famRules: ["Fewer clues means more points: from 600 down to 100.", "A student picks from 4 answers. A doctor has to search the full list.", "A wrong answer costs 50 points and a pause until the next clue."],
    student: "Student", doctor: "Doctor", addP: "Add a player", start: "Let’s play!", remove: "Remove player", nameP: "Player’s name", players: "Who’s playing?",
    defaults: [D.gift.name, "Mum", "Dad"], newPlayer: "Player",
    who: "Who knows it?", nextClue: n => `Uncover clue ${n}`, reveal: "We give up, show the answer", famTurn: n => `Diagnosing: ${n}`,
    famRight: n => `${n} is right!`, famNobody: "The disease won this round", famWrong: n => `${n}: missed! −50`, famNext: "Next case", famEnd: "See the podium",
    podium: n => `${n} wins!`, tie: "It’s a tie!", again: "Play again", famSay: "The winner gets the biggest slice of panettone.",
    quitQ: "End this duel? The score will be lost.", quitYes: "End the duel", quitNo: "Keep playing",
    reset: "Start the game over", resetQ: "This deletes every ornament, all the gingerbread and all points from this device. It can’t be undone.", resetYes: "Delete progress", cancel: "Cancel",
    soundOn: "Sound: on", soundOff: "Sound: off", saveTip: "Progress is saved on this device only."
  }
};
const ICON = { symptoms: "🤒", history: "💬", exam: "🩺", tests: "🧪", twist: "🕵️", where: "📍", looks: "👀", job: "⚙️", clinic: "🩺", name: "🏷️" };
const RANKS = [0, 1200, 2800, 4400, 5800];

/* ------------------------------------------------------------------ saved progress */
const KEY = "diagnosis-detective-v1";
const fresh = () => ({ lang: "pl", sound: true, unwrapped: false, cases: {}, play: {}, lab: {}, labPlay: {}, streak: 0, best: 0, family: null });
let S = fresh();
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* unreadable save: start fresh */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* private mode: play without saving */ } };
const t = () => T[S.lang];

/* ------------------------------------------------------------------ diagnoses list */
const norm = s => s.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’'`]/g, "").replace(/[-–/]/g, " ");
const DX = {};
for (const [id, [pl, en, it, extra]] of Object.entries(D.decoys)) DX[id] = { id, pl, en, it, find: norm([pl, en, it, extra].join(" ")) };
for (const c of [...D.solo, ...D.family]) DX[c.id] = { id: c.id, ...c.answer, find: norm([c.answer.pl, c.answer.en, c.answer.it, ...c.aliases].join(" ")) };
const name = id => DX[id][S.lang];
function find(q) {
  const words = norm(q).split(/\s+/).filter(Boolean);
  const first = d => words.length && norm(d[S.lang]).startsWith(words[0]) ? 0 : 1;
  return Object.values(DX).filter(d => words.every(w => d.find.includes(w)))
    .sort((a, b) => first(a) - first(b) || a[S.lang].localeCompare(b[S.lang], S.lang));
}
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const any = a => a[Math.floor(Math.random() * a.length)];

/* ------------------------------------------------------------------ sound */
let AC;
function play(notes, type = "triangle", vol = .12) {
  if (!S.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
    let at = AC.currentTime + .02;
    for (const [f, len] of notes) {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .015); g.gain.exponentialRampToValueAtTime(.001, at + len * 1.5);
      o.connect(g).connect(AC.destination); o.start(at); o.stop(at + len * 1.6); at += len;
    }
  } catch (e) { /* no audio available */ }
}
const E5 = 659, G5 = 784, C5 = 523, D5 = 587;
const sfx = {
  clue: () => play([[523, .07], [784, .09]]),
  wrong: () => play([[220, .13], [165, .2]], "sawtooth", .05),
  right: () => play([[523, .1], [659, .1], [784, .1], [1047, .25]]),
  jingle: () => play([[E5, .2], [E5, .2], [E5, .4], [E5, .2], [E5, .2], [E5, .4], [E5, .2], [G5, .2], [C5, .3], [D5, .1], [E5, .6]])
};

/* ------------------------------------------------------------------ drawings */
function mascot(mood = "") {
  const mouth = { happy: '<path d="M46 73q10 13 20 0z" fill="#3a0a1c"/>', oops: '<path d="M50 78q6-7 12 0" fill="none" stroke="#3a0a1c" stroke-width="3" stroke-linecap="round"/>' }[mood]
    || '<path d="M49 74q7 6 14 0" fill="none" stroke="#3a0a1c" stroke-width="3" stroke-linecap="round"/>';
  const eyes = mood === "happy"
    ? '<path d="M36 63q5-7 10 0M66 63q5-7 10 0" fill="none" stroke="#3a0a1c" stroke-width="3.4" stroke-linecap="round"/>'
    : '<circle cx="41" cy="62" r="4" fill="#3a0a1c"/><circle cx="71" cy="62" r="4" fill="#3a0a1c"/>';
  return `<svg class="mascot ${mood}" viewBox="0 0 112 130" aria-hidden="true"><g class="bob">
    <path d="M24 82h64l-7 40q-1 5-6 5H37q-5 0-6-5z" fill="#c98a3b"/><path d="M38 84l3 42M50 84l2 43M62 84l-2 43M74 84l-3 42" stroke="#a86d28" stroke-width="2.4"/>
    <path d="M17 84C11 52 31 33 56 33s45 19 39 51q-39 9-78 0z" fill="#f2b45a"/><circle cx="29" cy="74" r="3" fill="#7a2e1d"/><circle cx="85" cy="75" r="3" fill="#2b9470"/>
    <circle cx="33" cy="71" r="5" fill="#ff95a3" opacity=".7"/><circle cx="79" cy="71" r="5" fill="#ff95a3" opacity=".7"/>
    <path d="M26 45C28 23 42 14 56 14s28 9 30 31q-30-10-60 0z" fill="#d6334c"/><path d="M20 48q36-14 72 0 3 6-3 6-33-11-66 0-6 0-3-6z" fill="#fff9f1"/><circle cx="56" cy="12" r="8" fill="#fff9f1"/>
    ${eyes}${mouth}<circle cx="71" cy="62" r="12" fill="#ffffff40" stroke="#3a0a1c" stroke-width="3.4"/><path d="M80 71l12 13" stroke="#3a0a1c" stroke-width="5" stroke-linecap="round"/></g></svg>`;
}
const say = (text, mood, small) => `<div class="say ${small ? "small" : ""}">${mascot(mood)}<p class="bubble">${esc(text)}</p></div>`;
const starSvg = lit => `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 5l8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 24l19-2z" fill="${lit ? "#ffc94a" : "#862043"}" stroke="${lit ? "#fff9f1" : "#ffb9c3"}" stroke-width="3" stroke-linejoin="round" ${lit ? "" : 'stroke-dasharray="5 4"'}/></svg>`;
const treeSvg = `<svg viewBox="0 0 340 430" aria-hidden="true"><rect x="148" y="385" width="44" height="42" rx="7" fill="#8a5a33"/>
  <g fill="#1d6f54" stroke="#175c45" stroke-width="4" stroke-linejoin="round"><path d="M170 210Q230 330 334 384q-164 32-328 0Q110 330 170 210z"/></g>
  <path d="M170 128Q222 240 306 296q-136 28-272 0Q118 240 170 128z" fill="#23815f"/><path d="M170 34Q208 142 270 200q-100 24-200 0Q132 142 170 34z" fill="#2b9470"/>
  <g fill="none" stroke="#ffc94a" stroke-width="3" stroke-linecap="round" opacity=".85"><path d="M92 176q70 34 150-14"/><path d="M58 272q110 42 214-14"/><path d="M34 366q140 34 262-12" /></g></svg>`;
const SPOTS = [[58, 340], [133, 354], [207, 354], [282, 338], [85, 258], [170, 272], [255, 256], [100, 176], [170, 190], [240, 174], [143, 106], [198, 112]];
const giftSvg = `<svg viewBox="0 0 240 230" aria-hidden="true"><g class="box"><rect x="28" y="92" width="184" height="130" rx="12" fill="#2b9470"/><rect x="104" y="92" width="32" height="130" fill="#ffc94a"/>
  <g fill="#fff9f1" opacity=".55"><circle cx="58" cy="124" r="5"/><circle cx="82" cy="160" r="5"/><circle cx="55" cy="194" r="5"/><circle cx="160" cy="126" r="5"/><circle cx="186" cy="162" r="5"/><circle cx="160" cy="196" r="5"/></g>
  <g class="lid"><rect x="16" y="66" width="208" height="38" rx="11" fill="#1d6f54"/><rect x="102" y="66" width="36" height="38" fill="#ffc94a"/><path d="M120 66C80 66 56 20 86 14c22-4 34 26 34 52 0-26 12-56 34-52 30 6 6 52-34 52z" fill="#ffc94a" stroke="#e0a01c" stroke-width="4" stroke-linejoin="round"/></g></g></svg>`;
const manSvg = iced => `<svg viewBox="0 0 80 84" aria-hidden="true"><path d="M40 4a17 17 0 0113 28q2 3 6 3h10a8 8 0 010 16H58q-1 7 3 12l5 8a7.500 7.500 0 01-13 8L40 63 27 79a7.500 7.500 0 01-13-8l5-8q4-5 3-12H11a8 8 0 010-16h10q4 0 6-3A17 17 0 0140 4z" fill="${iced ? "#d99a55" : "#b9763a"}" stroke="${iced ? "#fff9f1" : "#e2ad74"}" stroke-width="3" stroke-linejoin="round" ${iced ? "" : 'stroke-dasharray="5 4"'}/>
  <circle cx="34" cy="19" r="2.600" fill="#3a0a1c"/><circle cx="46" cy="19" r="2.600" fill="#3a0a1c"/><path d="${iced ? "M33 25q7 7 14 0" : "M35 27h10"}" fill="none" stroke="#3a0a1c" stroke-width="2.600" stroke-linecap="round"/>${iced ? '<circle cx="40" cy="41" r="3.400" fill="#d6334c"/><circle cx="40" cy="52" r="3.400" fill="#1d6f54"/><path d="M8 39v8M72 39v8M18 68l8 5M62 68l-8 5" stroke="#fff9f1" stroke-width="3" stroke-linecap="round"/>' : ""}</svg>`;
const duelSvg = `<svg viewBox="0 0 80 62" aria-hidden="true"><path d="M6 6h32a5 5 0 015 5v18a5 5 0 01-5 5H22L11 43v-9H6a5 5 0 01-5-5V11a5 5 0 015-5z" fill="#ffc94a"/><path d="M42 20h32a5 5 0 015 5v18a5 5 0 01-5 5h-4v10L59 48H42a5 5 0 01-5-5V25a5 5 0 015-5z" fill="#ff95a3" stroke="#1d6f54" stroke-width="3"/><path d="M22 12v11M22 28v.5" stroke="#3a0a1c" stroke-width="4.5" stroke-linecap="round"/><path d="M53 30q0-5 5-5t5 4.5q0 3-5 5M58 41v.5" fill="none" stroke="#3a0a1c" stroke-width="4" stroke-linecap="round"/></svg>`;

/* ------------------------------------------------------------------ screens */
let view = { at: S.unwrapped ? "home" : "gift" };
let quip = null;            // what the mascot says next: { text, mood }
let newest = 0;             // number of the clue that should animate in
const LAB = D.lab || [];     // the first-year questions (firstyear.js)
const total = () => [...Object.values(S.cases), ...Object.values(S.lab)].reduce((a, c) => a + c.score, 0);
const doneCount = () => D.solo.filter(c => S.cases[c.id]).length;
const nextIndex = () => D.solo.findIndex(c => !S.cases[c.id]);
const labDone = () => LAB.filter(c => S.lab[c.id]).length;
const labItem = () => LAB.find(c => c.id === view.id);
const labNext = () => {     // stay on the tray you are playing, then move to the next one
  const left = LAB.filter(c => !S.lab[c.id]), here = labItem();
  return left.find(c => here && c.group === here.group) || left[0];
};
const labName = id => { const c = LAB.find(x => x.id === id); return c ? c.answer[S.lang] : D.terms[id][S.lang === "pl" ? 0 : 1]; };
const labWorth = p => 500 - p.open * 100 - (p.late ? 50 : 0);
const soloCase = () => D.solo.find(c => c.id === view.id);
const go = (v) => { $("#toast").classList.remove("on"); view = v; quip = null; newest = 0; render(); scrollTo(0, 0); };

function render() {
  document.documentElement.lang = S.lang;
  const L = t(), inGame = !["home", "gift"].includes(view.at);
  $("#bar").innerHTML = `${inGame ? `<button class="round" data-act="back">${view.at === "duel" ? L.quit : view.at === "labq" ? L.labBack : L.back}</button>` : ""}<div class="grow"></div>
    <div class="lang" role="group" aria-label="Język / Language"><button data-act="lang" data-v="pl" lang="pl" aria-label="Polski" aria-pressed="${S.lang === "pl"}">PL</button><button data-act="lang" data-v="en" lang="en" aria-label="English" aria-pressed="${S.lang === "en"}">EN</button></div>
    <button class="round" data-act="settings" aria-label="${L.settings}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true" style="display:block"><path d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="3"/><circle cx="9" cy="17" r="3"/></svg></button>`;
  $("#app").innerHTML = SCREENS[view.at]();
  save();
}

const SCREENS = {
  gift: () => `<div class="gift-screen"><h1>${esc(t().giftFor)}</h1><button class="gift" data-act="unwrap" aria-label="${esc(t().giftTap)}">${giftSvg}</button><p>${t().giftTap}</p></div>`,

  home() {
    const L = t(), n = doneCount(), pts = total(), nx = nextIndex();
    const r = RANKS.filter(x => pts >= x).length - 1, top = r === RANKS.length - 1;
    const hello = L.hello[n === 0 ? 0 : n < 5 ? 1 : n < 9 ? 2 : n < 12 ? 3 : 4];
    const balls = D.solo.map((c, i) => {
      const d = S.cases[c.id], [x, y] = SPOTS[i];
      const cls = d ? "done " + (d.score >= 500 ? "gold" : d.score >= 300 ? "pink" : d.score > 0 ? "mint" : "wood") : i === nx ? "next" : "";
      return `<button class="ball ${cls}" style="left:${x / 3.4}%;top:${y / 4.3}%" data-act="open" data-id="${c.id}" aria-label="${esc(L.caseNo(i + 1) + ": " + c.title[S.lang] + (d ? `, ${d.score} ${L.pts}` : ""))}">${i + 1}</button>`;
    }).join("");
    return `<h1 class="home-title">${L.tree}</h1>${say(hello, n === 12 ? "happy" : "")}
      ${LAB.length ? `<button class="duel labcard" data-act="lab">${manSvg(true)}<span><h2>${L.lab}</h2>${L.labSub}<b class="count">${labDone()} / ${LAB.length}</b></span></button>` : ""}
      <div class="tree">${treeSvg}${balls}<button class="star ${n === 12 ? "lit" : ""}" data-act="star" aria-label="★">${starSvg(n === 12)}</button></div>
      <section class="rank"><div class="row"><h2>${L.ranks[r]}</h2><span class="pts">${pts} ${L.pts}</span></div>
        <div class="meter"><i style="width:${top ? 100 : Math.max(4, (pts - RANKS[r]) / (RANKS[r + 1] - RANKS[r]) * 100)}%"></i></div>
        <div class="row"><small>${top ? L.topRank : L.toNext(RANKS[r + 1] - pts)}</small>${S.best > 1 ? `<small>${S.streak > 1 ? L.streak(S.streak) : L.best(S.best)}</small>` : ""}</div></section>
      <button class="duel" data-act="duel">${duelSvg}<span><h2>${S.family && S.family.on ? L.duelGo : L.duel}</h2>${L.duelSub}</span></button>
      <p class="foot">${L.disclaimer}</p>`;
  },

  lab() {
    const L = t(), n = labDone(), nx = labNext();
    const tray = g => `<h2 class="tray-title">${L.trays[g]}</h2><div class="tray">${LAB.map((c, i) => c.group !== g ? "" : `<button class="man ${S.lab[c.id] ? "done" : nx === c ? "next" : ""}" data-act="labOpen" data-id="${c.id}" aria-label="${esc(`${L.labNo(i + 1)}: ${S.lab[c.id] ? `${c.answer[S.lang]}, ${S.lab[c.id].score} ${L.pts}` : c.title[S.lang]}`)}">${manSvg(!!S.lab[c.id])}<span>${esc(S.lab[c.id] ? c.answer[S.lang].replace(/ \(.*/, "") : c.title[S.lang])}</span></button>`).join("")}</div>`;
    return `<h1 class="home-title">${L.lab}</h1>${say(L.labHello[n === 0 ? 0 : n < LAB.length * .7 ? 1 : n < LAB.length ? 2 : 3], n === LAB.length ? "happy" : "")}
      <p class="lab-count">${n} / ${LAB.length}</p>${Object.keys(L.trays).map(tray).join("")}`;
  },

  labq() {
    const L = t(), c = labItem(), d = S.lab[c.id];
    if (d) return `<div class="verdict"><div class="stamp">${L.labRight}</div><h1>${esc(c.answer[S.lang])}</h1><p class="it" lang="it">${esc(c.answer.it)}</p><p class="score">${d.score} ${L.pts}</p></div>
      ${say(L.labPraise[d.clues - 1], "happy", true)}${explain(c)}
      <div class="stack">${labNext() ? `<button class="btn wide" data-act="labNext">${L.labNext}</button>` : ""}<button class="btn wide plain" data-act="back">${L.labAll}</button></div>`;
    const p = S.labPlay[c.id];
    return `${caseHead(L.labQ, c, labWorth(p))}${clueList(c, p.open)}
      ${p.open < c.clues.length ? `<div style="margin-top:10px"><button class="sealed" data-act="labClue">${L.openClue(p.open + 1)}<span>−100 ${L.pts}</span></button></div>` : ""}
      ${dots(p.open, c.clues.length)}${quip ? `<div class="case-say">${say(quip.text, quip.mood, true)}</div>` : ""}
      <div class="answers">${p.opts.map(o => `<button class="btn plain" data-act="labGuess" data-id="${o}" ${p.wrong.includes(o) ? "disabled" : ""}>${esc(labName(o))}</button>`).join("")}</div>`;
  },

  play() {
    const L = t(), c = soloCase(), p = S.play[c.id], i = D.solo.indexOf(c);
    const q = quip || { text: L.think[p.open - 1], mood: "" };
    return `${caseHead(L.caseNo(i + 1), c, worthNow(p))}${clueList(c, p.open)}
      ${p.open < 6 ? `<div style="margin-top:10px"><button class="sealed" data-act="clue">${L.openClue(p.open + 1)}<span>−100 ${L.pts}</span></button></div>` : ""}
      ${dots(p.open)}${p.wrong.length ? `<p class="misses">${L.ruled} ${p.wrong.map(w => `<s>${esc(name(w))}</s>`).join(", ")}</p>` : ""}
      <div class="case-say">${say(q.text, q.mood, true)}</div>
      <div class="dock"><button class="btn wide" data-act="guess">${L.guess}</button><button class="link" data-act="hint">${p.opts ? L.hintAgain : L.hint}</button></div>`;
  },

  result() {
    const L = t(), c = soloCase(), d = S.cases[c.id], more = nextIndex() >= 0;
    return `<div class="verdict"><div class="stamp ${d.won ? "" : "miss"}">${d.won ? L.solved : L.missed}</div><h1>${esc(c.answer[S.lang])}</h1><p class="it" lang="it">${esc(c.answer.it)}</p><p class="score">${d.score} ${L.pts}</p></div>
      ${say(d.won ? L.praise[d.clues - 1] : L.missSay, d.won ? "happy" : "", true)}${explain(c)}
      <div class="stack"><button class="btn wide" data-act="back">${view.fresh ? L.toTree : L.toTreeOld}</button>
      ${more ? `<button class="btn wide plain" data-act="next">${L.next}</button>` : ""}
      <button class="link" data-act="share">${L.share}</button></div>`;
  },

  message() {
    const L = t(), m = (D.gift.message[S.lang] || D.gift.message.pl || D.gift.message.en || "").trim();
    return `<div class="gift-screen"><button class="star lit" style="position:static;margin:0;width:110px;height:110px" data-act="party" aria-label="★">${starSvg(true)}</button>
      <h1>${esc(L.msgTitle)}</h1><div class="card" style="text-align:left"><p style="white-space:pre-line;font-size:19px">${esc(m || L.msgDefault)}</p>${D.gift.signature ? `<p class="display" style="margin-top:14px;font-size:22px">${esc(D.gift.signature)}</p>` : ""}</div>
      <button class="btn" data-act="back">${L.msgBack}</button></div>`;
  },

  setup() {
    const L = t(), ps = S.family.players;
    return `<h1 class="home-title">${L.duel}</h1>${say(L.famIntro)}
      <h2>${L.players}</h2><div class="players" style="margin-top:10px">${ps.map((p, i) => `<div class="player"><input data-player="${i}" maxlength="14" value="${esc(p.name)}" aria-label="${L.nameP}" autocomplete="off">
        <button class="x" data-act="rmP" data-i="${i}" aria-label="${L.remove}: ${esc(p.name)}" ${ps.length < 3 ? "disabled style='opacity:.35'" : ""}>✕</button>
        <div class="role" role="group"><button data-act="role" data-i="${i}" data-v="student" aria-pressed="${p.role === "student"}">🎓 ${L.student}</button><button data-act="role" data-i="${i}" data-v="doctor" aria-pressed="${p.role === "doctor"}">🩺 ${L.doctor}</button></div></div>`).join("")}</div>
      ${ps.length < 5 ? `<button class="link" data-act="addP">+ ${L.addP}</button>` : ""}
      <div class="card" style="margin-top:8px"><ul class="rules">${L.famRules.map(r => `<li>${r}</li>`).join("")}</ul></div>
      <button class="btn wide" data-act="startDuel">${L.start}</button>`;
  },

  duel() {
    const L = t(), F = S.family, c = D.family.find(x => x.id === F.order[F.idx]);
    if (F.over) return `${scores(F)}<div class="verdict"><div class="stamp ${F.winner === null ? "miss" : ""}">${esc(F.winner === null ? L.famNobody : L.famRight(F.players[F.winner].name))}</div><h1>${esc(c.answer[S.lang])}</h1><p class="it" lang="it">${esc(c.answer.it)}</p>${F.winner === null ? "" : `<p class="score">+${700 - F.open * 100} ${L.pts}</p>`}</div>
      ${explain(c)}<button class="btn wide" data-act="famNext">${F.idx + 1 < F.order.length ? L.famNext : L.famEnd}</button>`;
    return `${scores(F)}${caseHead(`${L.caseNo(F.idx + 1)} / ${F.order.length}`, c, 700 - F.open * 100)}${clueList(c, F.open)}${dots(F.open)}
      ${quip ? `<div class="case-say">${say(quip.text, quip.mood, true)}</div>` : ""}
      <div class="dock" style="padding-top:24px"><div class="buzz"><h2>${L.who}</h2>${F.players.map((p, i) => `<button class="btn" data-act="buzz" data-i="${i}" ${F.locked.includes(i) ? "disabled" : ""}>${esc(p.name)}</button>`).join("")}</div>
      <button class="link" data-act="${F.open < 6 ? "famClue" : "famReveal"}">${F.open < 6 ? L.nextClue(F.open + 1) : L.reveal}</button></div>`;
  },

  podium() {
    const L = t(), ps = [...S.family.players].sort((a, b) => b.score - a.score), tie = ps[0].score === ps[1].score;
    return `<div class="verdict" style="padding-top:20px"><h1>${esc(tie ? L.tie : L.podium(ps[0].name))}</h1></div>
      <ol class="podium">${ps.map((p, i) => { const place = ps.findIndex(x => x.score === p.score); return `<li>${["🥇", "🥈", "🥉"][place] || place + 1 + "."}<span>${esc(p.name)}</span>${p.score}</li>`; }).join("")}</ol>
      ${say(L.famSay, "happy")}<div class="stack"><button class="btn wide" data-act="again">${L.again}</button><button class="btn wide plain" data-act="back">${L.toTreeOld}</button></div>`;
  }
};
const worthNow = p => Math.max(50, 700 - p.open * 100 - (p.opts ? 100 : 0));
const caseHead = (eyebrow, c, worth) => `<div class="case-head"><div><p class="eyebrow">${eyebrow}</p><h1>${esc(c.title[S.lang])}</h1></div><div class="worth"><b>${worth}</b><span>${t().worth}</span></div></div>`;
const clueList = (c, open) => `<ol class="clues">${c.clues.slice(0, open).map((q, i) => `<li class="clue ${newest === i + 1 ? "new" : ""}" id="clue${i + 1}"><div class="ico ${q.type}" aria-hidden="true">${ICON[q.type]}</div><div><h3>${t().types[q.type]}</h3><p>${esc(q[S.lang])}</p></div></li>`).join("")}</ol>`;
const dots = (open, max = 6) => `<div class="dots" role="img" aria-label="${open}/${max}">${Array.from({ length: max }, (_, i) => i + 1).map(i => `<i class="${i <= open ? "on" : ""}"></i>`).join("")}</div>`;
const scores = F => { const max = Math.max(...F.players.map(p => p.score)); return `<div class="scores">${F.players.map(p => `<div class="chip ${max > 0 && p.score === max ? "lead" : ""}">${esc(p.name)}<b>${p.score}</b></div>`).join("")}</div>`; };
const explain = c => {
  const L = t();
  return `<section class="card"><h2>${L.why}</h2><p>${esc(c.why[S.lang])}</p></section>
    <section class="card fact"><h2>${L.fact}</h2><blockquote lang="it">${esc(c.fact.it)}</blockquote>${view.tr ? `<p class="tr">${esc(c.fact[S.lang])}</p>` : ""}<button class="link" data-act="tr" aria-expanded="${!!view.tr}">${view.tr ? L.hideTr : L.translate}</button></section>
    <details class="card src"><summary>${L.sources}</summary><ul>${c.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a><span>${c.group ? (s.for === "fact" ? L.src.fact : s.for === "case" ? L.labQuestion : `${L.labQuestion} + ${L.src.fact}`) : L.src[s.for]}</span></li>`).join("")}</ul></details>`;
};

/* ------------------------------------------------------------------ dialogs */
const sheet = $("#sheet");
let onPick = null, picked = null;
const head = title => `<div class="sheet-head"><h2>${esc(title)}</h2><button class="x" data-act="close" aria-label="${t().close}">✕</button></div>`;
function openSheet(html, short) { sheet.className = short ? "short" : ""; sheet.innerHTML = html; if (!sheet.open) sheet.showModal(); }
function openSearch(title, wrong, cb) {
  onPick = cb; picked = null;
  openSheet(`${head(title)}<input class="search" type="search" placeholder="${t().search}" aria-label="${t().search}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search"><ul class="list"></ul>`);
  const input = sheet.querySelector(".search"), list = sheet.querySelector(".list");
  const draw = () => {
    const r = find(input.value);
    list.innerHTML = r.length ? r.map(d => `<li class="${picked === d.id ? "sel" : ""}"><button class="pick" data-pick="${d.id}" aria-pressed="${picked === d.id}" ${wrong.includes(d.id) ? "disabled" : ""}>${esc(d[S.lang])}<small lang="it">${esc(d.it)}</small></button>${picked === d.id ? `<button class="btn green" data-act="confirm">${t().confirm}</button>` : ""}</li>`).join("") : `<li class="none">${t().none}</li>`;
  };
  input.addEventListener("input", () => { picked = null; draw(); list.scrollTop = 0; });
  list.addEventListener("click", e => {
    const b = e.target.closest("[data-pick]"); if (!b) return;
    picked = b.dataset.pick; input.blur(); draw();
    const ok = list.querySelector("[data-act=confirm]"); ok.focus({ preventScroll: true }); ok.scrollIntoView({ block: "nearest" });
  });
  draw();
  if (matchMedia("(pointer: fine)").matches) input.focus(); else list.scrollTop = 0;
}
function openFour(title, opts, wrong, cb) {
  onPick = cb; picked = null;
  openSheet(`${head(title)}<div class="four">${opts.map(o => `<button class="btn plain" data-four="${o}" ${wrong.includes(o) ? "disabled" : ""}>${esc(name(o))}</button>`).join("")}</div>`, true);
}
function ask(text, yes, no, cb) {
  onPick = cb;
  openSheet(`<div class="pad" style="padding-top:calc(24px + env(safe-area-inset-top))"><p style="font-size:19px;font-weight:600">${text}</p><button class="btn wide" data-act="confirm">${yes}</button><button class="link" data-act="close">${no}</button></div>`, true);
}
let toastT;
function toast(msg) { const e = $("#toast"); e.textContent = msg; e.classList.add("on"); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove("on"), 3200); }

/* ------------------------------------------------------------------ solo rules */
function showClue(n) { newest = n; render(); const el = $("#clue" + n); if (el) el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" }); newest = 0; }
function guessSolo(id) {
  const c = soloCase(), p = S.play[c.id];
  if (id === c.id) return finish(c, true);
  p.wrong.push(id); sfx.wrong();
  if (navigator.vibrate) navigator.vibrate(80);
  if (p.open === 6) return finish(c, false);
  p.open++; quip = { text: any(t().wrong), mood: "oops" }; showClue(p.open);
}
function finish(c, won) {
  const p = S.play[c.id];
  S.cases[c.id] = { won, clues: p.open, score: won ? worthNow(p) : 0, miss: p.wrong.length };
  S.streak = won ? S.streak + 1 : 0; S.best = Math.max(S.best, S.streak);
  delete S.play[c.id];
  go({ at: "result", id: c.id, fresh: true });
  if (won) { sfx.right(); confetti(); }
}
function openCase(id) {
  if (S.cases[id]) return go({ at: "result", id });
  S.play[id] = S.play[id] || { open: 1, wrong: [], opts: null };
  go({ at: "play", id }); sfx.clue();
}

/* ------------------------------------------------------------------ gingerbread lab rules */
function openLab(id) {
  const c = LAB.find(x => x.id === id);
  if (!S.lab[id]) { S.labPlay[id] = S.labPlay[id] || { open: 1, wrong: [], opts: shuffle([id, ...c.options]) }; sfx.clue(); }
  go({ at: "labq", id });
}
function guessLab(id) {
  const c = labItem(), p = S.labPlay[c.id];
  if (id === c.id) {
    S.lab[c.id] = { clues: p.open, score: labWorth(p) }; delete S.labPlay[c.id];
    go({ at: "labq", id: c.id, fresh: true }); sfx.right(); return confetti(labNext() ? 90 : 200);
  }
  p.wrong.push(id); sfx.wrong();
  if (navigator.vibrate) navigator.vibrate(80);
  if (p.open === c.clues.length) { p.late = true; quip = { text: t().labLast, mood: "oops" }; return render(); }
  p.open++; quip = { text: any(t().labWrong), mood: "oops" }; showClue(p.open);
}

/* ------------------------------------------------------------------ duel rules */
function famNew() {
  const F = S.family;
  Object.assign(F, { on: true, order: shuffle(D.family.map(c => c.id)), idx: 0, stage: "duel" });
  F.players.forEach((p, i) => { p.name = p.name.trim() || `${t().newPlayer} ${i + 1}`; p.score = 0; });
  famRound(); go({ at: "duel" }); sfx.clue();
}
function famRound() { Object.assign(S.family, { open: 1, locked: [], wrong: {}, over: false, winner: null }); S.family.opts = shuffle([famCase().id, ...famCase().options]); }
const famCase = () => D.family.find(c => c.id === S.family.order[S.family.idx]);
function famClue() { const F = S.family; F.open++; F.locked = []; sfx.clue(); showClue(F.open); }
function famOver(w) {
  const F = S.family; F.over = true; F.winner = w;
  if (w !== null) F.players[w].score += 700 - F.open * 100;
  go({ at: "duel" });
  if (w !== null) { sfx.right(); confetti(); }
}
function guessFam(i, id) {
  const F = S.family, p = F.players[i];
  if (id === famCase().id) return famOver(i);
  p.score -= 50; F.locked.push(i); (F.wrong[i] = F.wrong[i] || []).push(id); sfx.wrong();
  quip = { text: t().famWrong(p.name), mood: "oops" };
  if (F.locked.length === F.players.length) { if (F.open === 6) return famOver(null); return famClue(); }
  render();
}

/* ------------------------------------------------------------------ actions */
const ACT = {
  lang(b) { S.lang = b.dataset.v; quip = null; render(); },
  back() {
    if (view.at === "duel") return ask(t().quitQ, t().quitYes, t().quitNo, () => { S.family.on = false; go({ at: "home" }); });
    const was = view; if (was.at === "labq") return go({ at: "lab" });
    go({ at: "home" });
    if (was.fresh) {
      const b = document.querySelector(`.ball[data-id="${was.id}"]`);
      if (b && !calm) b.animate([{ transform: "translateY(-90px) rotate(-30deg) scale(1.7)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 700, easing: "cubic-bezier(.3,1.5,.5,1)" });
      if (doneCount() === 12) setTimeout(() => { sfx.jingle(); confetti(200); }, 500);
    }
  },
  unwrap(b) {
    if (b.classList.contains("open")) return;
    b.classList.add("open"); S.unwrapped = true; sfx.jingle(); confetti(160);
    setTimeout(() => go({ at: "home" }), calm ? 100 : 1500);
  },
  open: b => openCase(b.dataset.id),
  lab: () => go({ at: "lab" }), labOpen: b => openLab(b.dataset.id), labNext: () => openLab(labNext().id), labGuess: b => guessLab(b.dataset.id),
  labClue() { const p = S.labPlay[view.id]; p.open++; quip = null; sfx.clue(); showClue(p.open); },
  next: () => openCase(D.solo[nextIndex()].id),
  star() { const n = 12 - doneCount(); if (n) return toast(t().starLocked(n)); go({ at: "message" }); sfx.jingle(); confetti(200); },
  party() { sfx.jingle(); confetti(200); },
  clue() { const p = S.play[view.id]; p.open++; quip = null; sfx.clue(); showClue(p.open); },
  guess() { openSearch(t().pick, S.play[view.id].wrong, guessSolo); },
  hint() {
    const c = soloCase(), p = S.play[c.id];
    if (!p.opts) { p.opts = shuffle([c.id, ...c.options]); render(); }
    openFour(t().pick, p.opts, p.wrong, guessSolo);
  },
  tr() { const y = scrollY; view.tr = !view.tr; render(); scrollTo(0, y); },
  async share() {
    const c = soloCase(), d = S.cases[c.id], bar = "🟥".repeat(d.won ? d.clues - 1 : 6) + (d.won ? "🟩" : "") + "⬜".repeat(d.won ? 6 - d.clues : 0);
    const text = t().shareTxt(c.title[S.lang], d.score, bar) + (location.protocol === "https:" ? "\n" + location.href.split(/[?#]/)[0] : "");
    try { if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast(t().copied); } } catch (e) { /* cancelled */ }
  },
  duel() {
    if (S.family && S.family.on) return go({ at: S.family.stage });
    S.family = S.family || { players: t().defaults.map((name, i) => ({ name, role: i ? "doctor" : "student", score: 0 })) };
    go({ at: "setup" });
  },
  role(b) { S.family.players[b.dataset.i].role = b.dataset.v; render(); },
  addP() { const ps = S.family.players; ps.push({ name: `${t().newPlayer} ${ps.length + 1}`, role: "doctor", score: 0 }); render(); },
  rmP(b) { S.family.players.splice(+b.dataset.i, 1); render(); },
  startDuel: famNew, again: () => go({ at: "setup" }),
  famClue() { quip = null; famClue(); },
  famReveal: () => famOver(null),
  famNext() {
    const F = S.family;
    if (F.idx + 1 < F.order.length) { F.idx++; famRound(); go({ at: "duel" }); return sfx.clue(); }
    F.on = false; go({ at: "podium" }); sfx.jingle(); confetti(200);
  },
  buzz(b) {
    const i = +b.dataset.i, F = S.family, p = F.players[i], wrong = F.wrong[i] || [], cb = id => guessFam(i, id);
    if (p.role === "student") openFour(t().famTurn(p.name), F.opts, wrong, cb); else openSearch(t().famTurn(p.name), wrong, cb);
  },
  settings() {
    openSheet(`${head(t().settings)}<div class="pad"><button class="btn wide plain" data-act="mute">${S.sound ? t().soundOn : t().soundOff}</button><p>${t().saveTip}</p><button class="link" data-act="reset">${t().reset}</button></div>`, true);
  },
  mute() { S.sound = !S.sound; save(); ACT.settings(); sfx.clue(); },
  reset() { ask(t().resetQ, t().resetYes, t().cancel, () => { S = Object.assign(fresh(), { lang: S.lang, sound: S.sound }); go({ at: "gift" }); }); },
  close: () => sheet.close(),
  confirm() { const cb = onPick, id = picked; sheet.close(); cb(id); }
};
document.addEventListener("click", e => {
  const four = e.target.closest("[data-four]");
  if (four) { const cb = onPick; sheet.close(); return cb(four.dataset.four); }
  if (e.target === sheet) return sheet.close();
  const b = e.target.closest("[data-act]");
  if (b && !b.disabled) ACT[b.dataset.act](b);
});
document.addEventListener("input", e => { const i = e.target.dataset.player; if (i !== undefined) { S.family.players[i].name = e.target.value; save(); } });

/* ------------------------------------------------------------------ snow and confetti */
function fit(cv) { const r = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * r; cv.height = innerHeight * r; const g = cv.getContext("2d"); g.setTransform(r, 0, 0, r, 0, 0); return g; }
(function snow() {
  if (calm) return;
  const cv = $("#snow"); let g = fit(cv);
  const fl = Array.from({ length: 38 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.6, v: .25 + Math.random() * .6, p: Math.random() * 7 }));
  addEventListener("resize", () => { g = fit(cv); });
  (function tick(now = 0) {
    if (!document.hidden) {
      g.clearRect(0, 0, innerWidth, innerHeight); g.fillStyle = "#ffffff8c";
      for (const f of fl) {
        f.y += f.v / innerHeight; if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); }
        g.beginPath(); g.arc(f.x * innerWidth + Math.sin(now / 1400 + f.p) * 12, f.y * innerHeight, f.r, 0, 7); g.fill();
      }
    }
    requestAnimationFrame(tick);
  })();
})();
function confetti(n = 90) {
  if (calm) return;
  const cv = $("#confetti"), g = fit(cv), col = ["#ffc94a", "#ff95a3", "#a9e2c8", "#fff9f1", "#d6334c"];
  const ps = Array.from({ length: n }, () => ({ x: innerWidth / 2, y: innerHeight * .42, a: Math.random() * 6.3, s: 3 + Math.random() * 11, r: Math.random() * 6, c: any(col), w: 5 + Math.random() * 6 }));
  ps.forEach(p => { p.vx = Math.cos(p.a) * p.s; p.vy = Math.sin(p.a) * p.s - 6; });
  const end = performance.now() + 2600, run = confetti.run = {};
  (function tick(now) {
    if (confetti.run !== run) return;
    g.clearRect(0, 0, innerWidth, innerHeight);
    if (now > end) return;
    g.globalAlpha = Math.min(1, (end - now) / 700);
    for (const p of ps) {
      p.vx *= .985; p.vy += .28; p.x += p.vx; p.y += p.vy; p.r += .14;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.w / 4, p.w, p.w / 2); g.restore();
    }
    requestAnimationFrame(tick);
  })(performance.now());
}

render();
})();
