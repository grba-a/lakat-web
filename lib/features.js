import { DOCEK_KRAJ, nowMs } from "./launch";

// „Novo u 1.2“: Petrov odobreni tekst za App Store (tekstovi-odobreni.json, „novo“), jedna stavka po retku.
export const JOS_12 = [
  { id: "ducan", name: "Dućan", line: "Kostimi za Kriglu, prstenovi, titule, efekti runde i ponešto ispod pulta, sve za auru. Pravi novac ovdje ne prolazi." },
  { id: "bozic", name: "Božić na šanku", line: "Božićna polica do 6. 1., a od 20. 12. snijeg na karti i božićna ikona. Vrati se sama." },
  { id: "docek", name: "Doček", line: "31. 12. u ponoć Sad ili nikad zvoni svima odjednom." },
  { id: "traka", name: "Nova donja traka", line: "Sve na dohvat palca." },
  { id: "live", name: "Live runde", line: "Otvoriš rundu i ona na trenutak oživi." },
  { id: "slike", name: "Brže slike", line: "Slike se učitavaju brže." },
  { id: "rekorderi", name: "Rekorderi", line: "Top 5 u svakoj igri." },
  { id: "zvono-aura", name: "Zvono na vrijeme", line: "Stigneš na zvono na vrijeme? Krigla ti javi +2 aure." },
  { id: "prijava", name: "Jedna prijava je dosta", line: "Jedna prijava golišave ili tuđe slike skida je dok je ne pregledamo." },
];

// „Što radi“ na /sto-je-lakat (Petar 17. 12., ploča brenda: „Novo u 1.1/1.2“ van): jedan popis iz odobrenog opisa
// na App Storeu 1.3 (iTunes lookup 17. 12.), skraćeno, bez novih tvrdnji. Redoslijed kao u trgovini.
export const STO_RADI = [
  { id: "runda", name: "Runda", line: "Slikaš uživo, gdje god sjeo: kava, sok, pivo, svejedno. Pajdaši odmah vide da si vani i gdje. Galerija je zaključana." },
  { id: "zvono", name: "Sad ili nikad", line: "Jednom na dan, navečer, u vrijeme koje nitko ne zna, zazvoni svima kojima su bar dva pajdaša vani. Dvije minute, obje kamere, a tuđe slike vidiš tek kad objaviš svoju." },
  { id: "nazdravi", name: "Nazdravi", line: "Na rundu reagiraš Kriglom. Dvaput tapni fotku i nazdravio si, a odgovoriš i Facom koju vide samo pajdaši i nestaje sutradan ujutro." },
  { id: "karta", name: "Karta i Vani sam", line: "Tko je od pajdaša vani i gdje je zadnja runda. „Vani sam“ te pokaže uživo dok ne kažeš „Doma sam“, a sam se gasi u 4 ujutro." },
  { id: "blizu", name: "Pajdaš je blizu", line: "Uz „Točno“ ti javimo kad je pajdaš do 200 m od tebe. Gasi se u Postavkama." },
  { id: "zovi", name: "Zovi narod", line: "Mjesto i vrijeme, a pajdaši odgovore „Stižem za 10, 20 ili 30“ ili „Ne mogu“. Može i link za one bez aplikacije." },
  { id: "igre", name: "Igre i izazovi", line: "Osam igara: Kula, Pekara, Gajba, Galeb, Šanker, Točionik, Pikado i Konobar. Igra dana s jednim pokušajem, izazovi pajdaša i dvoboj u Pikadu." },
  { id: "ducan", name: "Dućan", line: "Kostimi za Kriglu, prstenovi, titule i efekti runde. Plaćaš aurom koju skupiš druženjem, pravim novcem ne." },
  { id: "imenik", name: "Imenik i Možda poznaješ", line: "Nađi pajdaše iz kontakata koji već imaju LAKAT, brojeve ne spremamo. Pajdaše tvojih pajdaša dodaš jednim dodirom." },
  { id: "krigla", name: "Krigla", line: "Tvoj Krigla prati kako ti ide tjedan i ne štedi te." },
  { id: "film", name: "Film večeri", line: "Ako želiš, fotka se razvije tek sutra u podne, kao polaroid." },
  { id: "kamera", name: "Kamera bez traženja", line: "LAKAT kamera na zaključanom ekranu, u Kontrolnom centru ili na Action gumbu." },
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
