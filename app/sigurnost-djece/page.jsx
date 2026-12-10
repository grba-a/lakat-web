import { stranica } from "@/lib/seo";
import { PravnaStranica, Odjeljak, Popis, VODITELJ } from "../pravno";

export const metadata = stranica({
  naslov: "Sigurnost djece · LAKAT",
  opis: "Standardi LAKTA protiv seksualnog zlostavljanja i iskorištavanja djece (CSAE): nula tolerancije, prijava i postupanje.",
  put: "/sigurnost-djece",
});

// Google Play (Child safety standards, 10. 12. 2026.): društvene aplikacije moraju javno objaviti standarde protiv
// CSAE i kontakt za CSAM. Pravila sadržaja i prijave su ista kao u /uvjeti (odjeljci 3 i 4); ovdje su izričito
// napisana za djecu. Engleski dio na dnu je za Googleove recenzente. Tekst je pregledao Petar, ne pravnik.
export default function SigurnostDjecePage() {
  return (
    <PravnaStranica
      naslov="Sigurnost djece"
      verzija="LAKAT · prosinac 2026."
      sazetak={[
        "Nula tolerancije za seksualno zlostavljanje i iskorištavanje djece. Bez iznimke.",
        "LAKAT je samo za punoljetne. Maloljetnici ne smiju imati račun.",
        "Takav sadržaj brišemo čim saznamo, račun trajno zatvaramo i prijavljujemo nadležnima.",
        `Prijavi u appu na rundi ili profilu, ili bez appa na ${VODITELJ.mail}.`,
      ]}
    >
      <Odjeljak broj="1" naslov="Što je zabranjeno">
        <p>U LAKTU je strogo zabranjeno svako seksualno zlostavljanje i iskorištavanje djece (CSAE), a posebno:</p>
        <Popis
          stavke={[
            "materijal seksualnog zlostavljanja djece (CSAM), u bilo kojem obliku: fotka, video, tekst, crtež ili poveznica;",
            "sadržaj koji seksualizira maloljetnike ili ih prikazuje u neprimjerenom kontekstu;",
            "vrbovanje (grooming), traženje kontakta s maloljetnikom ili nagovaranje na susret;",
            "dijeljenje, traženje ili nuđenje takvog sadržaja, i poticanje drugih na to.",
          ]}
        />
      </Odjeljak>

      <Odjeljak broj="2" naslov="Samo za punoljetne">
        <p>
          LAKAT smije koristiti samo osoba od 18 godina ili više, što potvrđuje pri registraciji. Račun za koji
          saznamo da pripada maloljetniku zatvaramo.
        </p>
      </Odjeljak>

      <Odjeljak broj="3" naslov="Kako prijaviti">
        <Popis
          stavke={[
            "U appu: svaku rundu, komentar i profil možeš prijaviti ili blokirati.",
            `Bez appa: piši na ${VODITELJ.mail}. Prijavu može poslati bilo tko, i bez računa.`,
            "Ako je dijete u neposrednoj opasnosti, odmah zovi policiju na 192 ili 112.",
          ]}
        />
      </Odjeljak>

      <Odjeljak broj="4" naslov="Što radimo kad saznamo">
        <Popis
          stavke={[
            "Sadržaj odmah uklanjamo i račun trajno zatvaramo.",
            "Prijave koje se tiču djece imaju prednost: gledamo ih što prije, u pravilu unutar 24 sata.",
            "Prijavljujemo nadležnim tijelima, u Hrvatskoj policiji (MUP RH). Prijavljeni sadržaj i podatke potrebne za istragu čuvamo koliko zakon traži (vidi pravila privatnosti).",
            "Surađujemo s tijelima vlasti kad zatraže podatke u skladu sa zakonom.",
          ]}
        />
      </Odjeljak>

      <Odjeljak broj="5" naslov="Kontakt">
        <p>
          Kontakt za sigurnost djece i pitanja o tome kako sprječavamo CSAM: {VODITELJ.ime},{" "}
          <a className="text-accent underline underline-offset-4" href={`mailto:${VODITELJ.mail}`}>{VODITELJ.mail}</a>.
        </p>
      </Odjeljak>

      <Odjeljak broj="6" naslov="Child safety standards (English)">
        <p>
          LAKAT has zero tolerance for child sexual abuse and exploitation (CSAE). Child sexual abuse material (CSAM),
          content that sexualises minors, grooming and any attempt to contact a minor for sexual purposes are
          prohibited. LAKAT is for adults only (18+); accounts found to belong to minors are closed. Users can report
          any round, comment or profile in the app, and anyone can report by email to {VODITELJ.mail}. We remove such
          content as soon as we learn of it, permanently close the account, report it to the competent authorities
          (in Croatia, the police) and comply with applicable child safety laws. Child safety contact:{" "}
          {VODITELJ.ime}, {VODITELJ.mail}.
        </p>
      </Odjeljak>
    </PravnaStranica>
  );
}
