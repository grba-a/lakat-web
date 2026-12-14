import Link from "next/link";
import { stranica } from "@/lib/seo";
import { LAKAT_12 } from "@/lib/launch";
import { PravnaStranica, Odjeljak, Popis, VODITELJ } from "../pravno";

export const metadata = stranica({
  naslov: "Uvjeti korištenja · LAKAT",
  opis: "Uvjeti korištenja LAKTA: tko smije, pravila ponašanja, prijave i blokade, tvoj sadržaj i brisanje računa.",
  put: "/uvjeti",
});

// Apple 1.2 (nula tolerancije za uvredljiv sadržaj, prijava, blokada) + EU
// Akt o digitalnim uslugama (pravila sadržaja, obrazloženje, žalba). Prihvaća
// se u appu, korak „Prvo pravila." (supabase-uvjeti1.sql). Tekst pregledavaju
// Petar i Claude (artifact pravno/, 3.10.2026.), ne pravnik.
// 1.1 (web-1-12, 22. 11.): samo pojašnjenja (prijava s Appleom/Googleom, dijeljenje van appa).
// Nije bitna promjena (Petar 23. 11., q-uvjeti): bez ponovnog prihvaćanja, app i dalje traži Uvjeti.verzija = "1".
// 1.3 (14. 12., pregled PRAVO-06/07): aura i Dućan bez novčane vrijednosti, Rekorderi, Faca, Imenik, što prijava sadrži,
// automatsko skrivanje do pregleda, obrazloženje, žalba i sud, jezici kontakta.
export default function UvjetiPage() {
  return (
    <PravnaStranica
      naslov="Uvjeti korištenja"
      verzija={
        LAKAT_12
          ? "Verzija 1.3 · 14. 12. 2026. (iOS 1.3: aura i Dućan, Rekorderi, Faca, Imenik; kako prijaviti i kako odlučujemo)"
          : "Verzija 1.1 · studeni 2026. (pojašnjenja za iOS 1.1, bez novih obveza)"
      }
      sazetak={[
        "LAKAT je za punoljetne. Ako nisi, doviđenja.",
        "Psuj slobodno. Mržnja, prijetnje, psovanje Boga i vjere, golotinja i tuđe slike bez pristanka ne prolaze. Nula tolerancije.",
        "Svinjariju prijavi ili blokiraj, na rundi ili na profilu. Prijave gledamo brzo.",
        "Tvoje slike su tvoje. Nama daješ samo pravo da ih pokažemo onima kojima si ih namijenio.",
        "Aura i stvari iz Dućana su za zezanciju, ne za novac.",
        "Pij pametno, ne vozi pijan.",
      ]}
    >
      <Odjeljak broj="1" naslov="O ovim uvjetima">
        <p>
          Ovi uvjeti vrijede između tebe i pružatelja usluge LAKAT: {VODITELJ.ime}, {VODITELJ.adresa}, e-mail{" "}
          <a className="text-accent underline underline-offset-4" href={`mailto:${VODITELJ.mail}`}>{VODITELJ.mail}</a>.
          Registracijom ih prihvaćaš. Kako postupamo s podacima piše u{" "}
          <Link className="text-accent underline underline-offset-4" href="/privatnost">pravilima privatnosti</Link>.
        </p>
        <p>
          Za app preuzet iz App Storea vrijedi i Appleov standardni ugovor o licenci (EULA). Apple nije strana ovih
          uvjeta i ne odgovara za LAKAT.
        </p>
      </Odjeljak>

      <Odjeljak broj="2" naslov="Tko smije">
        <Popis
          stavke={[
            "Moraš imati 18 godina ili više.",
            "Jedan račun po osobi. Lozinku, ako je imaš, čuvaš ti. Isto vrijedi za Apple ili Google račun s kojim se prijavljuješ.",
            "Username ne smije vrijeđati, prijetiti ni glumiti nekog drugog.",
          ]}
        />
      </Odjeljak>

      <Odjeljak broj="3" naslov="Pravila ponašanja">
        <p>Psovke su dio LAKTA. Ovo nije, i za ovo nema tolerancije:</p>
        <Popis
          stavke={[
            "mržnja prema nekome zbog nacije, vjere, boje kože, spola, orijentacije ili invaliditeta;",
            "prijetnje, poticanje na nasilje ili samoozljeđivanje, maltretiranje i ponižavanje;",
            "psovanje Boga, svetaca i bilo koje vjere;",
            "golotinja, pornografija i seksualni sadržaj;",
            "slike drugih ljudi koje ne žele biti na njima, i bilo kakav sadržaj s maloljetnicima u neprimjerenom kontekstu;",
            "poticanje na prekomjerno pijenje, vožnju pod utjecajem ili drugo opasno ponašanje;",
            "spam, lažni profili, prevare i sve što je protuzakonito.",
          ]}
        />
      </Odjeljak>

      <Odjeljak broj="4" naslov="Kako to provodimo">
        <Popis
          stavke={[
            "Automatski filter odbije komentar, username ili tekst na fotki s mržnjom, prijetnjama ili psovanjem Boga.",
            "Svaku rundu i svaki profil možeš prijaviti ili blokirati. Blokirani te više ne vidi, ni ti njega.",
            "Javna runda se sama sakrije kad je prijave dvije različite osobe, dok je ne pogledamo.",
            // 1.2 (lakat-pwa-1-2/supabase-lakat12-moderacija.sql): razlog „neprimjereno“ ili „tuđa slika“; prijaviti može samo
            // onaj tko rundu vidi. Skrivenu rundu vide samo autor i mi (admin) dok ne odlučimo (Codex r4b).
            ...(LAKAT_12
              ? ["Rundu s golotinjom ili s nekim tko nije pristao biti na slici dovoljno je prijaviti jednom: odmah se skrije svima osim autoru, dok je mi ne pogledamo."]
              : []),
            "Skrivanje nakon prijave je automatsko i privremeno: sadržaj ostaje skriven dok ga ne pregleda čovjek, koji onda odluči.",
            "Prijave pregledavamo što prije, u pravilu unutar 24 sata.",
            "Kad maknemo ili sakrijemo tvoj sadržaj, u appu ti kažemo što i zašto. Ako se ne slažeš, stisni „Žali se” u appu ili piši na e-mail; žalbu gleda čovjek i odgovorit ćemo. Uvijek se možeš obratiti i nadležnom sudu.",
            "Za teže ili ponovljene prekršaje zatvaramo račun.",
          ]}
        />
        <p>
          Nezakonit sadržaj može prijaviti i netko tko nema LAKAT, na{" "}
          <a className="text-accent underline underline-offset-4" href={`mailto:${VODITELJ.mail}`}>{VODITELJ.mail}</a>.
          To je i kontaktna točka za korisnike i tijela vlasti. Pišemo hrvatski i engleski.
        </p>
        <p>Da prijavu mailom možemo obraditi, napiši:</p>
        <Popis
          stavke={[
            "zašto misliš da sadržaj krši zakon ili ove uvjete,",
            "koji je to sadržaj: username, link ili opis runde (kad, gdje) da ga možemo naći,",
            "svoje ime i e-mail,",
            "da prijavu šalješ u dobroj vjeri i da je, koliko znaš, točna.",
          ]}
        />
      </Odjeljak>

      <Odjeljak broj="5" naslov="Tvoj sadržaj">
        <p>
          Fotke, video i tekst koje objaviš ostaju tvoji. Dok su u LAKTU, daješ nam neisključivo i besplatno pravo
          da ih spremimo i prikažemo onima kojima su namijenjeni (tvojim pajdašima, a javnu rundu ljudima u blizini).
          Ne koristimo ih ni za što drugo i ne prodajemo ih. Pravo prestaje kad sadržaj ili račun obrišeš.
        </p>
        <p>Odgovaraš za ono što objaviš, i za to da ljudi na slici pristaju biti na njoj.</p>
        <p>
          Svoju rundu, priču ili osobnu možeš podijeliti i van LAKTA (Instagram, poruke, AirDrop). Tuđe runde se ne
          dijele. Što podijeliš van appa, vidi publika te usluge i vrijede njezina pravila, a odgovornost za to je tvoja.
        </p>
      </Odjeljak>

      <Odjeljak broj="6" naslov="Aura, Dućan i ostalo u appu">
        <Popis
          stavke={[
            "Aura i sve iz Dućana (i ono što za auru uzmeš) su virtualni: nemaju novčanu vrijednost, ne mogu se kupiti ni zamijeniti za novac. Brisanjem računa nestaju.",
            "Rekorderi: ako si u top 5 neke igre, tvoj username, profilnu i rezultat vide svi korisnici LAKTA.",
            "Facu, tvoju sliku lica kao reakciju na rundu, vide samo pajdaši, i to samo taj dan.",
            "Imenik je neobavezan. Pokaže ti samo kontakte koji imaju LAKAT i tebe u imeniku. Upiši samo svoj broj, nikad tuđi.",
          ]}
        />
        <p>
          Što se pri tome događa s podacima piše u{" "}
          <Link className="text-accent underline underline-offset-4" href="/privatnost">pravilima privatnosti</Link>.
        </p>
      </Odjeljak>

      <Odjeljak broj="7" naslov="Alkohol i sigurnost">
        <p>
          LAKAT služi za druženje uživo. Pij odgovorno, ne vozi pod utjecajem i pazi na sebe i druge. Javnu rundu stavljaš svjesno: vide je i ljudi koje ne poznaješ.
        </p>
      </Odjeljak>

      <Odjeljak broj="8" naslov="Usluga">
        <p>
          LAKAT je besplatan i dajemo ga takav kakav jest. Trudimo se da radi, ali ne možemo obećati da nikad neće
          stati ili izgubiti nešto. Za štetu odgovaramo samo koliko to zakon ne dopušta isključiti, uvijek za namjeru
          i krupnu nepažnju. Tvoja zakonska prava potrošača ostaju.
        </p>
      </Odjeljak>

      <Odjeljak broj="9" naslov="Prestanak">
        <p>
          Račun brišeš kad hoćeš, u appu: Profil → Obriši račun. Mi ga možemo zatvoriti ako kršiš ove uvjete, uz
          obrazloženje.
        </p>
      </Odjeljak>

      <Odjeljak broj="10" naslov="Izmjene i pravo">
        <p>
          Kad se uvjeti bitno promijene, javimo u appu i tražimo da ih ponovno prihvatiš. Vrijedi hrvatsko pravo;
          ako si potrošač iz druge zemlje EU, zadržavaš zaštitu koju ti daje pravo tvoje zemlje. Spor rješava nadležni
          sud prema zakonu.
        </p>
      </Odjeljak>
    </PravnaStranica>
  );
}
