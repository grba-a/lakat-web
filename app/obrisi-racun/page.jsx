import { stranica } from "@/lib/seo";
import { PravnaStranica, Odjeljak, Popis, VODITELJ } from "../pravno";

export const metadata = stranica({
  naslov: "Obriši račun · LAKAT",
  opis: "Kako obrisati LAKAT račun i sve podatke, u appu ili bez njega.",
  put: "/obrisi-racun",
});

// Google Play (Account deletion, 9. 12. 2026.): brisanje mora biti moguće i bez appa, preko weba.
// Što se briše prepisano je iz /privatnost, odjeljak 5. Zahtjeve mailom rješava Petar ručno.
export default function ObrisiRacunPage() {
  return (
    <PravnaStranica
      naslov="Obriši račun"
      verzija="LAKAT · prosinac 2026."
      sazetak={[
        "U appu: Profil → Obriši račun. Upišeš username i račun je obrisan odmah.",
        `Bez appa: piši na ${VODITELJ.mail} i obrisat ćemo ga za tebe.`,
        "S računom ide sve tvoje: profil, runde, fotke, profilna, komentari i pajdaši.",
      ]}
    >
      <Odjeljak broj="1" naslov="U appu">
        <p>
          Otvori LAKAT, pa Profil → Obriši račun. Upišeš svoj username da potvrdiš i račun se briše odmah, na iPhoneu i
          na Androidu isto.
        </p>
      </Odjeljak>

      <Odjeljak broj="2" naslov="Bez appa">
        <p>
          Ako app više nemaš ili ne možeš ući, pošalji mail na{" "}
          <a className="text-accent underline underline-offset-4" href={`mailto:${VODITELJ.mail}?subject=Obri%C5%A1i%20ra%C4%8Dun`}>
            {VODITELJ.mail}
          </a>{" "}
          s naslovom „Obriši račun”. Piši s adrese s kojom si se registrirao, ili u mailu napiši svoj username. Ako
          treba, pitat ćemo te nešto čime potvrdiš da je račun tvoj. Račun brišemo najkasnije u roku od mjesec dana i
          javimo ti kad je gotovo.
        </p>
      </Odjeljak>

      <Odjeljak broj="3" naslov="Što se briše">
        <Popis
          stavke={[
            "Profil, username, ime i profilna.",
            "Sve tvoje runde i fotke, komentari, nazdravice i pajdaši.",
            "Lokacija iz „Vani sam”, oznake za obavijesti i sve ostalo vezano uz tvoj račun.",
            "Ako si se prijavio s Appleom, prijavu opozivamo i kod Applea. Kad to ne uspije, opozovi je sam u postavkama Apple računa, pod Prijava s Appleom.",
            "Fotke brišemo s poslužitelja. Kopija u međuspremniku mreže može ostati najviše godinu dana. Kopiju koju je app nekog pajdaša već spremio na njegov mobitel briše taj mobitel kad mu zatreba mjesta.",
          ]}
        />
        <p>
          Sve o tome koliko što čuvamo piše u{" "}
          <a className="text-accent underline underline-offset-4" href="/privatnost">
            pravilima privatnosti
          </a>
          .
        </p>
      </Odjeljak>
    </PravnaStranica>
  );
}
