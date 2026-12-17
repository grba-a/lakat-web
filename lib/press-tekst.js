// Gotov tekst za objavu na /press (Petar 28. 11.: „rado ćemo napisati članak sami“). Samo potvrđene činjenice:
// lib/opis.js, /sto-je-lakat (besplatan, 18+, iOS 26), lib/features.js (Sad ili nikad kao u opisu na App Storeu 1.3, Stižem) i odobrene slike
// na App Storeu 1.1.1 („Osam igara. Igra dana, jedan pokušaj za sve.“, „Zovi narod“). Aplikacija je na hrvatskom.
// Autor sam, student Algebre Bernays: Petar 28. 11. Izjava autora ide tek kad je Petar napiše ili odobri — ovdje je nema.
// Prvi odlomak ovisi o stanju (prije izlaska / poslije 1. 12. u 9), da tekst ne tvrdi prednarudžbu nakon lansiranja.

export const tekstHr = (live) => ({
  naslov: live ? "Student iz Dubrovnika lansirao LAKAT, aplikaciju za druženje s ekipom" : "Student iz Dubrovnika lansira LAKAT, aplikaciju za druženje s ekipom",
  odlomci: [
    live
      ? "LAKAT, aplikacija za druženje s ekipom, od 1. prosinca 2026. je na iPhoneu, na App Storeu u 27 zemalja Europske unije te u Srbiji, Bosni i Hercegovini, Crnoj Gori, Sjevernoj Makedoniji, Albaniji i na Kosovu. Napravio ju je sam Petar Grbić, student Sveučilišta Algebra Bernays iz Dubrovnika."
      : "LAKAT, aplikacija za druženje s ekipom, izlazi u utorak, 1. prosinca 2026. u 9 sati, na iPhoneu. Napravio ju je sam Petar Grbić, student Sveučilišta Algebra Bernays iz Dubrovnika. Prednarudžba je već otvorena na App Storeu u 27 zemalja Europske unije te u Srbiji, Bosni i Hercegovini, Crnoj Gori, Sjevernoj Makedoniji, Albaniji i na Kosovu.",
    "Ideja je jednostavna: vidjeti tko je od ekipe vani i naći se. Na karti se vide pajdaši koji su upalili „Vani sam“, a svatko može objaviti rundu, fotku s mjesta gdje se druži. Rundu vide samo pajdaši koje korisnik prihvati, a javna je samo kad to sam upali.",
    "Uz to tu je „Sad ili nikad“: jednom na dan, navečer, u vrijeme koje nitko ne zna unaprijed, zazvoni odjednom svima kojima su bar dva pajdaša vani. Imaju dvije minute da obje kamere pokažu gdje su i s kim, a tuđe slike vide tek kad objave svoju. Tko želi okupiti društvo, zove narod: upiše mjesto i vrijeme, a pajdaši jednim dodirom odgovore „Stižem“.",
    "U aplikaciji je i osam igara s igrom dana koja je ista za sve, uz jedan pokušaj, te Krigla, lik koji daje zadatke, pamti večeri i zeza kad ostaneš doma.",
    "U verziji 1.3 (15. 12. 2026.) stigli su Pikado, izazovi među pajdašima, Imenik i obavijest kad je pajdaš blizu, a slike iz rundi brišu se nakon 72 sata.",
    "LAKAT je besplatan i namijenjen punoljetnima (18+). Treba iPhone s iOS-om 26 ili novijim.",
  ],
  kraj: "Više: laktarenje.com · Instagram i TikTok: @lakat_app · Kontakt: support@laktarenje.com",
});

export const tekstEn = (live) => ({
  naslov: live ? "Dubrovnik student launches LAKAT, an app for hanging out with friends" : "Dubrovnik student to launch LAKAT, an app for hanging out with friends, on 1 December",
  odlomci: [
    live
      ? "LAKAT, an app for hanging out with your friends, has been on iPhone since 1 December 2026, on the App Store in 27 European Union countries plus Serbia, Bosnia and Herzegovina, Montenegro, North Macedonia, Albania and Kosovo. It was built single-handedly by Petar Grbić, a student at Algebra Bernays University from Dubrovnik."
      : "LAKAT, an app for hanging out with your friends, launches on iPhone on Tuesday, 1 December 2026 at 9 am. It was built single-handedly by Petar Grbić, a student at Algebra Bernays University from Dubrovnik. Pre-orders are already open on the App Store in 27 European Union countries plus Serbia, Bosnia and Herzegovina, Montenegro, North Macedonia, Albania and Kosovo.",
    "The idea is simple: see which of your friends are out and meet up. A map shows the friends who have switched on “Vani sam” (I'm out), and anyone can post a round: a photo from where they are hanging out. Only friends the user accepts can see it, and it goes public only if the user switches that on.",
    "There is also “Sad ili nikad” (now or never): once a day, in the evening, at a time nobody knows in advance, it rings at once for everyone who has at least two friends out. They have two minutes to show with both cameras where they are and who they are with, and they see the others' photos only after posting their own. To gather the crew, a user calls everyone out with a place and a time, and friends answer “Stižem” (on my way) with one tap.",
    "The app also has eight games with a daily game that is the same for everyone, one attempt each, and Krigla, a character who sets challenges, remembers your nights and teases you when you stay home.",
    "Version 1.3 (15 December 2026) added darts (Pikado), challenges between friends, finding friends from contacts and a nearby-friend alert, and round photos are now deleted after 72 hours.",
    "LAKAT is free and for adults only (18+). It needs an iPhone with iOS 26 or later. The app is in Croatian.",
  ],
  kraj: "More: laktarenje.com · Instagram and TikTok: @lakat_app · Contact: support@laktarenje.com",
});

// Kratke činjenice za tablicu na /press.
export const cinjenice = (live) => [
  ["Što", "Aplikacija za druženje s ekipom"],
  [live ? "Izašla" : "Izlazi", "1. 12. 2026. u 9 ujutro, iPhone"],
  // 1.3 na App Storeu od 15. 12. 2026. (iTunes lookup 17. 12.).
  ...(live ? [["Verzija", "1.3, od 15. 12. 2026."]] : []),
  ["Gdje", "App Store, 27 zemalja EU + 6 u regiji"],
  ["Cijena", "Besplatno"],
  // Petar 1. 12.: poredak s datumom, jer se mijenja. Provjereno na apps.apple.com/hr 1. 12. („No. 5 Social Networking“).
  ...(live ? [["Poredak", "Top 5 u Društvenim mrežama, App Store Hrvatska, 1. 12. 2026."]] : []),
  ["Za koga", "18+, iOS 26 ili noviji"],
  ["Autor", "Petar Grbić, student Sveučilišta Algebra Bernays, Dubrovnik"],
  ["Kontakt", "support@laktarenje.com"],
];
