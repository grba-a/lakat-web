import { DOCEK_KRAJ, LAKAT_11, nowMs } from "./launch";

// Tura funkcija (Petar g4 „prodaja“, 2026-10-04; skraćeno 15. 10.).
// Svaka ideja samo jednom (isto-dvaput): Igra dana živi u sekciji igre ispod, a Ekipe je zamijenilo
// dnevno zvono „Sad ili nikad“ (c-sad-ili-nikad). Runda je objašnjena kao fotka, bez „tko časti“ (Apple 1.4.3).
// `scr` = snimka ekrana iz aplikacije; bez nje se ekran crta u CSS-u (components/zvono-ekran.jsx).
export const FEATURES = [
  {
    id: "karta",
    name: "Karta",
    title: "Vidiš tko je vani.",
    line: "Ekipa na karti uživo, dok tebe vide samo tvoji pajdaši.",
    krigla: "Ante je vani u Gružu. Ti si još na kauču.",
    alt: "LAKAT, ekran Karta: pajdaši koji su vani",
    scr: true,
  },
  {
    id: "runda",
    name: "Runda",
    title: "Jedan klik i svi znaju.",
    line: "Runda je fotka s mjesta gdje ste. Objaviš je i ekipa zna di si.",
    krigla: "Bepo je objavio rundu. Ideš?",
    alt: "LAKAT, ekran Runda: objava fotke s mjesta gdje se ekipa druži",
    scr: true,
  },
  {
    id: "zvono",
    name: "Sad ili nikad",
    title: "Zvoni jednom dnevno.",
    line: "Između 18 i 23 h svima zazvoni u istoj sekundi. Dvije minute da slikaš gdje si, a ekipu vidiš tek kad objaviš svoje.",
    krigla: "Krigla zvoni. Di si? Dokaži. Imaš 2 minute.",
    alt: "LAKAT, primjer dnevnog zvona Sad ili nikad: dvije minute za fotku",
    scr: false,
  },
  {
    id: "krigla",
    name: "Krigla",
    title: "Upoznaj Kriglu.",
    line: "Tvoj lik koji pamti svaku večer, daje zadatke i ne prašta kad ostaneš doma.",
    krigla: "To sam ja. Tjedan bez ekipe i vidiš kako sam prazan.",
    alt: "LAKAT, ekran Krigla: razgovor s tvojim likom u aplikaciji",
    scr: true,
  },
  {
    id: "film",
    name: "Film večeri",
    title: "Sutra u 12.",
    line: "Ako želiš, ekipa fotku iz večeri vidi tek sutra u podne. Do tada je vidiš samo ti.",
    krigla: "Film je razvijen. Sjećaš li se ovoga?",
    alt: "LAKAT, Šank: fotka iz večeri koju pajdaši vide tek kad se razvije",
    scr: true,
  },
];

// Funkcije koje nisu u turi (ne ponavljamo ih na početnoj), ali idu na /press i /sto-je-lakat.
// Ekipe su maknute (lakat-ios Znacajke.ekipe = false od 9. 11.), pa ih nema ni ovdje (web-1-12).
export const JOS = [
  {
    id: "igra",
    name: "Igre",
    title: "Budi jedan od najboljih.",
    line: "Osam igara: Kula, Pekara, Gajba, Galeb, Šanker, Točionik, Pikado i Konobar. Igra dana je ista za sve, jedan pokušaj.",
    alt: "LAKAT, ekran Igra dana: ista staza za sve",
    scr: true,
  },
];

// 1.1 (Petar 5. 11., kartica „tura“, „sve novo da“): u turi Karta i Runda ustupaju mjesto „Vani sam“ uživo i
// „Stižem za“; Sad ili nikad, Krigla i Film ostaju. Tekst je usklađen s appom (Core/Vani.swift, SankSaziv.swift).
// Ekrani (23. 11., w-slike): čiste 1.1 snimke iz lakat-appstore-video/slike/scr-1911 (isti set kao App Store slike 22. 11.):
// vani = 1-karta, stizem = 6-stizem, krigla = 7-krigla, film = 5-nazdravi. Izvoz 640×1317 webp, gornjih 141 px odrezano.
export const TURA_11 = [
  {
    id: "vani",
    name: "Vani sam",
    title: "Vani sam uživo.",
    line: "Upališ „Vani sam“ i pajdaši te vide na karti uživo, dok ne kažeš „Doma sam“.",
    krigla: "Iva je vani na Banjama. Ti si još na kauču.",
    alt: "LAKAT 1.1, karta s upaljenim „Vani sam“: pajdaši vide tvoj pin dok si vani",
    scr: true,
  },
  {
    id: "stizem",
    name: "Stižem za",
    title: "Stižem za 20.",
    line: "Netko zove van? Jedan dodir, „Stižem za 10, 20 ili 30“, i ekipa zna kad dolaziš.",
    krigla: "Mate stiže za 20. A ti?",
    alt: "LAKAT 1.1, Šank s pozivom van i gumbom „Stižem“",
    scr: true,
  },
];

// „Novo u 1.2“: Petrov odobreni tekst za App Store (tekstovi-odobreni.json, „novo“), jedna stavka po retku.
export const JOS_12 = [
  { id: "ducan", name: "Dućan", line: "Kostimi za Kriglu, prstenovi, titule, efekti runde i ponešto ispod pulta, sve za auru. Pravi novac ovdje ne prolazi." },
  { id: "bozic", name: "Božić na šanku", line: "Božićna polica do 6. 1., a od 20. 12. snijeg na karti i božićna ikona. Vrati se sama." },
  { id: "docek", name: "Doček", line: "U ponoć 1. 1. Sad ili nikad zvoni svima odjednom." },
  { id: "traka", name: "Nova donja traka", line: "Sve na dohvat palca." },
  { id: "live", name: "Live runde", line: "Otvoriš rundu i ona na trenutak oživi." },
  { id: "slike", name: "Brže slike", line: "Slike se učitavaju brže." },
  { id: "rekorderi", name: "Rekorderi", line: "Top 5 u svakoj igri." },
  { id: "zvono-aura", name: "Zvono na vrijeme", line: "Stigneš na zvono na vrijeme? Krigla ti javi +2 aure." },
  { id: "prijava", name: "Jedna prijava je dosta", line: "Jedna prijava golišave ili tuđe slike skida je dok je ne pregledamo." },
];

// „Novo u 1.3“: Petrov odobreni „Što je novo“ za 1.3 (tekstovi-odobreni-1-3.json, „novo“), jedna stavka po retku.
// Jedini dodatak je „(od 30. 12.)“ uz starije slike, kako piše u pravilima privatnosti v11 (Petar 15. 12.).
export const JOS_13 = [
  { id: "traka", name: "Nova traka dolje", line: "Šank, Pajdaši, Igre, Dućan, Profil. Sve na jedan tap." },
  { id: "sank", name: "Šank ima dvije strane", line: "Runde i karta." },
  { id: "pikado", name: "Pikado", line: "Baci strelice protiv pajdaša." },
  { id: "izazovi", name: "Izazovi", line: "Odigraj, pa izazovi pajdaša da obori tvoj rezultat iz prvog pokušaja." },
  { id: "imenik", name: "Imenik", line: "Nađi pajdaše iz kontakata. Brojeve ne spremamo." },
  { id: "blizu", name: "Pajdaš je blizu", line: "Uz „Točno“ ti javimo kad je pajdaš do 200 m od tebe. Gasi se u Postavkama." },
  { id: "slike", name: "Slike 72 sata", line: "Slike iz rundi brišu se nakon 72 sata, a najbolju večer spremiš u kalendar. S ovom verzijom brišemo i sve starije slike (od 30. 12.)." },
  { id: "snijeg", name: "Snijeg na šanku", line: "Od 20. 12. do 6. 1. na šanku pada snijeg. Gasi se u Postavkama." },
  { id: "profilna", name: "Profilna iz kamere", line: "Profilnu sad možeš i uslikati." },
];

// Stavke s rokom (pregled sadržaja 7. 12.): Doček nestaje s krajem eventa (1. 1. u 3:00), Božićna polica 7. 1. u 0:00 (Zagreb).
const BOZIC_KRAJ = Date.UTC(2027, 0, 6, 23, 0, 0);
export function jos13Sad(now = nowMs()) {
  return JOS_13.filter((f) => !(f.id === "snijeg" && now >= BOZIC_KRAJ));
}
export function jos12Sad(now = nowMs()) {
  return JOS_12.filter((f) => !(f.id === "docek" && now >= DOCEK_KRAJ) && !(f.id === "bozic" && now >= BOZIC_KRAJ));
}

// Što tura prikazuje: s 1.1 prva dva ekrana su nova.
export const TURA = LAKAT_11 ? [...TURA_11, ...FEATURES.slice(2)] : FEATURES;

// „Još u 1.1“ (kartica jos11): ostale novosti, svaka u jednom retku. Provjereno uz BUMP-PLAN i kod appa
// (KriglaNaKarti, Gledali, LakatSignal + LakatUzivo, Pokazi, SinocPrica, SankDemo).
export const JOS_11 = [
  { id: "globus", name: "Krigla na globusu", line: "Odzumiraš i negdje u svijetu stoji. Svaki dan drugdje, tap otvara igre." },
  { id: "gledali", name: "Tko te gledao", line: "Koliko ti je pajdaša danas otvorilo pin. Imena nikad." },
  { id: "lakat", name: "Daj lakat", line: "Tap je mali lakat, držiš za veliki. Uživo kad ste oboje vani, na 100 m." },
  { id: "pokazi", name: "Pokaži se", line: "Tražiš pajdaša da se pokaže. Ima 2 sata da objavi rundu." },
  { id: "sinoc", name: "Sinoć ukratko", line: "Ujutro kratka priča od sinoćnjih rundi ekipe." },
  { id: "demo", name: "Probaj prije prijave", line: "Šank koji diraš prije nego se upišeš." },
  // Dodano 22. 11. (web-1-12), provjereno uz lakat-ios docs/APP-REVIEW-1.1-DRAFT.md (17–22. 11.) i kod.
  { id: "zvono-la", name: "Zvono na zaključanom", line: "„Sad ili nikad“ odbrojava na zaključanom ekranu i u Dynamic Islandu, s gumbom Slikaj." },
  { id: "osobna", name: "Osobna s QR-om", line: "Pajdaš skenira QR s tvoje osobne i jednim dodirom ste pajdaši. Ili mu pošalješ link." },
  { id: "prica", name: "Priča za Instagram", line: "Svoju rundu složiš za story: naljepnice pomičeš, okrećeš ili makneš." },
  { id: "kafici", name: "Kafići na karti", line: "Kafići s Apple karte. Oni gdje si već bio svijetle zeleno." },
  { id: "google", name: "Prijava s Googleom", line: "Uz Apple i lozinku, sad i preko Googlea." },
  // 1.1.1 (live 1. 12.): tekst iz „Što je novo“ na App Storeu (iTunes lookup 1. 12.).
  { id: "ormar", name: "Ormar", line: "Sve što je tvoje na jednom mjestu. Od 1.3 je u Dućanu." },
  { id: "widgeti", name: "Novi widgeti", line: "Krigla s rečenicom dana, Vani sam i widget za zaključani zaslon." },
  { id: "kalendar", name: "Kalendar rundi", line: "Kalendar u profilu pamti tvoje večeri. Od 1.3 slike iz rundi nestaju nakon 72 sata, a najbolju večer spremiš u kalendar." },
];
