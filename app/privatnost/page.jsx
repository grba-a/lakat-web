import Link from "next/link";
import { stranica } from "@/lib/seo";
import { PravnaStranica, Odjeljak, Popis, VODITELJ } from "../pravno";

export const metadata = stranica({
  naslov: "Pravila privatnosti · LAKAT",
  opis: "Kako LAKAT čuva tvoje podatke: tko vidi tvoje runde i lokaciju, što spremamo, kome to šaljemo i kako obrisati račun.",
  put: "/privatnost",
});

// GDPR čl. 13 + Apple 5.1.1(i). Činjenice su iz koda (inventura 3.10.2026.):
// kad se promijeni tko dobiva podatke, mijenja se i ovo. Tekst pregledavaju
// Petar i Claude (artifact pravno/), ne pravnik.
// v11 (14. 12. 2026., pregled 1.3 PRAVO-01/03/05, WEB-02/08): Imenik t. a + t. f i čl. 14, Pajdaš je blizu uz privolu
// „Točno”, bez „kako si čuo”, 72 h i za javne runde, misije bez slika, brojač web_koraci + sessionStorage, pristup/prijenos.
// v10 (9. 12. 2026.): Android port (FCM, Google karte), brisanje bez appa za Google Play.
// v9 (web-1-12, 22. 11.): provjereno uz lakat-ios HEAD i lakat-pwa popis-18-11. Web app i web push više ne postoje,
// ekipe su u appu isključene (Znacajke.ekipe = false), AI roast maknut, AI filter ugašen (AIFilter.ukljucen = false).
export default function PrivatnostPage() {
  return (
    <PravnaStranica
      naslov="Pravila privatnosti"
      verzija="Verzija 11 · 15. 12. 2026. (iOS 1.3: Imenik, Faca, Pajdaš je blizu, slike rundi 72 sata, misije, rekorderi)"
      sazetak={[
        "Tvoje runde, slike i lokaciju vide samo tvoji prihvaćeni pajdaši. Iznimka je runda koju sam staviš „Javno u blizini”.",
        "Ne prodajemo ti podatke. Nema reklama, nema praćenja po drugim appovima.",
        "Lokaciju šaljemo kad objaviš rundu ili upališ „Vani sam”. Dok je app otvoren, svake 2 minute šalje i lokaciju zaokruženu na oko 100 m, da ti pokaže javne runde u blizini. Tu lokaciju ne spremamo.",
        <>
          Račun obrišeš kad hoćeš, u Profilu ili bez appa preko{" "}
          <Link className="whitespace-nowrap text-accent underline underline-offset-4" href="/obrisi-racun">laktarenje.com/obrisi-racun</Link>.
          S njim ide sve tvoje.
        </>,
        `Pitanja i zahtjevi: ${VODITELJ.mail}.`,
      ]}
    >
      <Odjeljak broj="1" naslov="Tko obrađuje tvoje podatke">
        <p>
          Voditelj obrade je {VODITELJ.ime}, {VODITELJ.adresa}, e-mail{" "}
          <a className="text-accent underline underline-offset-4" href={`mailto:${VODITELJ.mail}`}>{VODITELJ.mail}</a>.
          LAKAT nema službenika za zaštitu podataka jer ga zakon za ovu vrstu i veličinu obrade ne traži.
        </p>
      </Odjeljak>

      <Odjeljak broj="2" naslov="Koje podatke i zašto">
        <Popis
          stavke={[
            <>
              <b>Račun</b>: e-mail, lozinka (ne spremamo je u čitljivom obliku), ime, username i profilna. Bez toga nema
              računa (čl. 6. st. 1. t. b GDPR-a, izvršenje ugovora). Do verzije 1.3 pri registraciji smo pitali i kako si
              čuo za LAKAT; odgovor služi samo da znamo što radi (t. f). Od verzije 1.3 to više ne pitamo, a odgovori
              koje već imamo ostaju uz račun i brišu se s njim. Ako se prijaviš s Appleom, Apple nam da oznaku tvog Apple
              računa i e-mail (može biti Appleova skrivena adresa), a ime samo ako ga sam podijeliš. Čuvamo i Appleov
              token za tu prijavu, samo da je pri brisanju računa opozovemo. Ako se prijaviš s Googleom, Google nam da
              oznaku tvog Google računa, e-mail, ime i adresu profilne slike s Googlea; ime koristimo samo da ga ne
              upisuješ opet.
            </>,
            <>
              <b>Runde</b>: fotke i video koje snimiš, tekst i naljepnice na njima, piće koje odabereš, vrijeme i
              lokacija na kojoj je runda objavljena. Ako prihvatiš predloženi kafić, uz rundu spremamo samo Appleovu
              oznaku tog mjesta; ime kafića app čita uživo s Apple karte. To je sama svrha appa (t. b).
            </>,
            <>
              <b>„Vani sam”</b>: dok je upaljen i ako na to pristaneš, tvoja zadnja lokacija i vrijeme kad je
              poslana, i kad LAKAT nije u prvom planu (telefon to pokazuje oznakom). Čuva se samo zadnja točka,
              bez traga kretanja. Na „Doma sam” se briše odmah; u 4:00 (upaljen kasno: 2 sata nakon paljenja) prestaje vrijediti i pajdaši je više ne vide,
              a briše se u dnevnom čišćenju istog dana. Vide je samo pajdaši, osim onih od kojih se
              skrivaš. Bez pristanka šalje se samo točka u trenutku paljenja. Pristanak i dopuštenje možeš povući
              u postavkama telefona (čl. 6. st. 1. t. a, privola).
            </>,
            <>
              <b>Javne runde u blizini</b>: dok je app otvoren i dopustio si lokaciju, mobitel svake 2 minute pošalje
              lokaciju zaokruženu na oko 100 m, da ti pokažemo javne runde u krugu od oko 1 km. Ne spremamo je u bazu
              i nitko je ne vidi. Ako to ne želiš, isključi lokaciju za LAKAT u postavkama telefona (t. b).
            </>,
            <>
              <b>Kadar</b>: kad je pajdaš istog dana objavio rundu unutar oko 100 m od tvoje, poslužitelj vas označi
              zajedno („u kadru”) i javi to pajdašima (t. b).
            </>,
            <>
              <b>Druženje</b>: pajdaši, zahtjevi, komentari, reakcije, pozivi na laktanje (i „Stižem za 10/20/30”),
              aura, kupnje u Dućanu (za auru), rang, Magistrala i rezultati igara (t. b).
            </>,
            <>
              <b>Imenik (neobavezno)</b>: svoj broj mobitela upisuješ sam, ako hoćeš. Ne spremamo broj, nego njegov
              otisak (HMAC) napravljen tajnim ključem koji drži samo naš server: bez tog ključa iz otiska se broj ne može
              pročitati. Za tvoj broj osnova je tvoja privola (čl. 6. st. 1. t. a GDPR-a); povlačiš je kad makneš broj u
              appu. Kad tapneš „Sinkroniziraj” i dopustiš pristup kontaktima, app šifriranom vezom pošalje brojeve iz
              tvog imenika (najviše 2000) na naš server u EU. Server od njih napravi otiske, usporedi ih s otiscima
              brojeva koje su korisnici LAKTA sami upisali i odmah ih odbaci: ne spremamo ni tvoj imenik, ni imena, ni
              brojeve. Pamtimo samo to da imaš nekog korisnika LAKTA u imeniku (bez broja), 30 dana. Drugi korisnik ti se
              pokaže (samo username i profilna) jedino ako i on ima tebe u imeniku i sam je sinkronizirao svoj; pajdaš
              postaje tek kad pošalješ zahtjev i on ga prihvati. Brojeve drugih ljudi iz tvog imenika obrađujemo na
              temelju legitimnog interesa (čl. 6. st. 1. t. f): samo da ti pokažemo koji tvoji kontakti već imaju LAKAT,
              i samo kad se imate s obje strane. Broj i sve te veze brišeš u appu ili brisanjem računa. Ako nemaš LAKAT,
              a netko te ima u imeniku: tvoj broj prođe kroz naš server samo dok se ne usporedi, ne spremamo ga i od
              njega ne ostaje ništa (obavijest prema čl. 14 GDPR-a); pitanja i prigovor na {VODITELJ.mail}.
            </>,
            <>
              <b>Faca</b>: mirna slika lica (prednja kamera) koju pošalješ kao reakciju na pajdaševu rundu. Vidi je autor
              runde i tvoji pajdaši koji vide tu rundu, samo taj dan; sljedeće jutro brišemo i sliku i zapis.
            </>,
            <>
              <b>Pajdaš je blizu</b> (od verzije 1.3): ako ste ti i pajdaš oboje „Vani sam” na „Točno” i do 200 m, jednom
              dnevno javimo jednom drugome. Ne uzimamo nikakvu novu lokaciju, nego točku koju već dijeliš s pajdašima.
              Pamtimo samo par, dan, vrijeme i udaljenost zaokruženu na metre, da obavijest za taj par ne ide dvaput;
              taj zapis brišemo u dnevnom čišćenju nakon kraja tog dana. Osnova je privola koju daješ kad upališ „Vani sam” na
              „Točno”: tamo piše i da pajdaši dobiju obavijest kad si do 200 m od njih (t. a). Obavijesti za sebe gasiš
              u Profil → Postavke („Javi mi kad je pajdaš blizu”). Da pajdaš ne dobije obavijest o tebi, prebaci se s
              „Točno” ili se od njega sakrij.
            </>,
            <>
              <b>Misije</b>: napredak računamo iz onoga što već imamo: runde (vrijeme i mjesto), laktovi i igre dana
              (t. b). Nijedna misija ne gleda što je na slici. Jedino što na slici runde gleda tvoj mobitel je Appleovo
              upozorenje za osjetljiv sadržaj, i to samo ako si ga uključio u postavkama iPhonea: radi samo na
              mobitelu i slika zbog toga ne ide nikamo.
            </>,
            <>
              <b>Pogledi pina</b>: kad pajdaš otvori tvoj pin na karti, bilježimo tko je gledao i kad, jednom po danu.
              Ti vidiš samo broj, nikad tko. Zapis čita samo baza (t. b).
            </>,
            <>
              <b>Lakat i „Pokaži se”</b>: tko je kome poslao lakat ili zatražio sliku uživo, i kad (t. b).
            </>,
            <>
              <b>„Daj lakat” uživo</b>: kad oboje stisnete, bilježimo da ste se taj dan laktali, bez koordinata. Ulazi
              u bodove (t. b).
            </>,
            <>
              <b>Osobna i QR</b>: tvoja LAKAT osobna pokazuje username, profilnu, pozivni kod i nekoliko brojki s
              profila. Kad skeniraš pajdaševu osobnu, kamera samo pročita QR kod na mobitelu: ništa se ne snima ni
              ne šalje. Pajdaši postajete tek kad stisneš „Postani pajdaš” (t. b).
            </>,
            <>
              <b>Priča i spremanje slike</b>: priču za Instagram i spremanje u galeriju app slaže na tvom mobitelu, i
              samo od tvojih slika. Na Instagram ili drugamo ide tek kad je sam podijeliš, i od tad vrijede pravila te
              usluge. Nama se pri tome ništa ne šalje (t. b).
            </>,
            <>
              <b>Prijave i blokade</b>: tko je koga prijavio ili blokirao, razlog i napomena. Treba za sigurnost
              korisnika i za odgovor na prijavu (čl. 6. st. 1. t. f, legitimni interes).
            </>,
            <>
              <b>Filter teksta</b>: komentari, username i tekst na fotki prolaze automatsku provjeru mržnje i
              prijetnji na našem poslužitelju. Tekst se ne šalje nikome drugome (t. f).
            </>,
            <>
              <b>Obavijesti</b>: Apple nam da oznaku uređaja (token) za slanje obavijesti na iPhone. Za „Sad ili nikad”
              na zaključanom ekranu (Live Activity) Apple nam da još jednu oznaku, s kojom poslužitelj u trenutku
              zvona pokrene i ugasi odbrojavanje. Spremamo ih uz tvoj račun samo za to. Odvežemo ih od računa kad se
              odjaviš, a brišemo kad obavijesti odbiješ ili obrišeš račun (t. b). Na Androidu istu oznaku daje
              Googleov Firebase Cloud Messaging: odvežemo je kad se odjaviš, a brišemo kad obrišeš račun. Ako obavijesti
              isključiš u postavkama telefona, oznaka ostaje uz račun, ali ih telefon ne prikazuje. Obavijesti preko preglednika više ne šaljemo.
            </>,
            <>
              <b>E-mail dobrodošlice</b>: nakon registracije, ako je adresa potvrđena, jednom ti pošaljemo mail
              dobrodošlice s tvojim usernameom. Šalje ga Brevo (t. f). U mailu je link za odjavu; kad se odjaviš, više ti ne šaljemo mailove.
            </>,
            <>
              <b>Web</b>: na laktarenje.com Vercel Analytics broji posjete stranicama, bez kolačića i bez
              praćenja po drugim stranicama. Uz to imamo svoj brojač (tablica web_koraci): zbirno po danu broji posjete,
              korake na stranici i klikove na App Store, s izvorom (npr. Instagram) i A/B inačicom stranice, bez imena,
              IP adrese i kolačića. Da isti posjet ne brojimo dvaput, u sessionStorage preglednika zapišemo samo oznaku
              da je izbrojen i odakle si došao; briše se kad zatvoriš karticu (t. f).
            </>,
            <>
              <b>Brojanje u appu</b>: app broji koliko je puta otvoren iz obavijesti, widgeta, zaključanog zaslona ili
              linka, kao zbroj po danu, bez tvog imena, računa ili uređaja. Služi samo da znamo što ljudi koriste (t. f).
            </>,
          ]}
        />
        <p>Fotke se ne šalju nikakvoj umjetnoj inteligenciji.</p>
      </Odjeljak>

      <Odjeljak broj="3" naslov="Tko vidi što">
        <Popis
          stavke={[
            "Runde, slike, pića, lokaciju i „Vani sam” vide samo tvoji pajdaši: ljudi čiji si zahtjev prihvatio ili koji su u appu potvrdili tvoj pozivni link (jedan link vrijedi za najviše 20 ljudi). Pajdaša možeš maknuti kad hoćeš. To provodi baza, ne samo app.",
            "Komentare i reakcije na pajdaševoj rundi vide svi njegovi pajdaši. Zato tvoj komentar, username i profilnu ispod njegove runde mogu vidjeti i ljudi koji nisu tvoji pajdaši.",
            "Javnu rundu („Javno u blizini”, ugašeno dok ga sam ne upališ) 24 sata vide ljudi s LAKTOM u krugu od oko 1 km: fotku, tvoj username i profilnu. Mjesto vide zaokruženo na oko 100 m. Krug se računa iz lokacije koju javi njihov mobitel, pa javnu rundu smatraj javnom. Tko je s tobom u blokadi, ne vidi je.",
            "„Možda poznaješ”: pajdašima tvojih pajdaša možemo te predložiti. Vide tvoj username, profilnu i imena do dvoje vaših zajedničkih pajdaša. Isključiš to u Profilu.",
            "Tko otvori tvoj pozivni link ili dobije tvoju osobnu, vidi tvoj username i profilnu, i kad nema LAKAT. Runde i lokaciju ne vidi.",
            "Tjedni rang možeš podijeliti kao priču: na njoj su profilne tri najbolja pajdaša tog tjedna, iste koje u appu već vide svi pajdaši. Kad pajdaš podijeli svoju priču ranga, na njoj može biti i tvoja profilna.",
            "Link saziva koji sam pošalješ pokazuje tko zove, mjesto, vrijeme i koliko ljudi dolazi, bez imena. Nestaje 3 sata nakon početka.",
            "Rekorderi: ako si u top 5 neke igre u cijelom LAKTU, tvoj username, profilnu i rezultat vide svi s LAKTOM i mogu ti poslati zahtjev za pajdaša. Runde, lokacija i „Vani sam” i dalje ostaju samo za pajdaše. Tko je s tobom u blokadi, ne vidi te ni među rekorderima.",
            "Username i profilnu vidi svatko tko te traži po usernameu: pretraga u appu pokaže ljude čiji username počinje upisanim slovima, najviše deset odjednom. Ako si u Profilu isključio „Možda poznaješ”, nalazi te samo tko upiše tvoj točan username.",
            "Prijavljeni sadržaj vidi administrator, samo da bi odlučio o prijavi.",
            "Nikome ne prodajemo podatke i ne dijelimo ih za reklame.",
          ]}
        />
      </Odjeljak>

      <Odjeljak broj="4" naslov="Kome šaljemo podatke">
        <p>Samo izvršiteljima obrade koji nam trebaju da app radi:</p>
        <Popis
          stavke={[
            <>
              <b>Supabase</b>: baza, prijava i spremanje fotki. Poslužitelji su u EU (Irska). Supabase Pte. Ltd. je
              iz Singapura, pa se prijenos štiti standardnim ugovornim klauzulama EU-a (čl. 46 GDPR-a).
            </>,
            <>
              <b>Vercel Inc.</b> (SAD): poslužitelj appa i weba, funkcije rade u Frankfurtu. Prijenos u SAD se
              temelji na okviru EU–SAD za privatnost podataka ili standardnim ugovornim klauzulama.
            </>,
            <>
              <b>Brevo</b> (Sendinblue SAS, Francuska): šalje mail dobrodošlice (tvoj e-mail i username),
              obavijest kad mijenjamo ova pravila ili uvjete (tvoj e-mail) i administratoru e-mail o svakoj prijavi
              (tko, koga, razlog).
            </>,
            <>
              <b>OpenStreetMap Foundation</b> (Nominatim): iz lokacije runde, zaokružene na oko 100 m, dobivamo ime
              kvarta. Šalje je naš poslužitelj, pa OSM ne vidi tko si.
            </>,
            <>
              <b>Apple</b>: prijava s Appleom (ako je odabereš) i slanje obavijesti na iPhone. Tekst obavijesti, npr.
              ime pajdaša ili mjesto saziva, ide preko Appleovih poslužitelja, kao i odbrojavanje zvona na zaključanom
              ekranu. Karta i traženje kafića oko runde rade kroz Appleove servise na tvom telefonu (Apple karte), po
              Appleovim pravilima privatnosti.
            </>,
            <>
              <b>Google (Firebase Cloud Messaging)</b>: na Androidu šalje obavijesti, pa tekst obavijesti, npr. ime
              pajdaša ili mjesto saziva, ide preko Googleovih poslužitelja. Prijenos izvan EU-a štiti se okvirom EU–SAD
              ili standardnim ugovornim klauzulama, prema Googleovim uvjetima obrade podataka.
            </>,
          ]}
        />
        <p>
          Google je sam voditelj obrade, po svojim pravilima privatnosti (policies.google.com/privacy), za prijavu s
          Googleom, ako je odabereš, i za kartu na Androidu: Google karte od tvog telefona dobiju ono što treba za
          prikaz karte, npr. IP adresu i dio karte koji gledaš.
        </p>
        <p>Kopiju zaštitnih mjera za prijenos dobiješ na zahtjev, mailom.</p>
        <p>
          Tijelima vlasti podatke dajemo samo kad to zakon traži: kad prijavljujemo kazneno djelo, npr. sadržaj sa
          seksualnim zlostavljanjem djece (vidi{" "}
          <Link className="whitespace-nowrap text-accent underline underline-offset-4" href="/sigurnost-djece">laktarenje.com/sigurnost-djece</Link>),
          ili kad stigne zakonit nalog.
        </p>
      </Odjeljak>

      <Odjeljak broj="5" naslov="Koliko dugo">
        <Popis
          stavke={[
            "Račun i sve u njemu čuvamo dok imaš račun.",
            "„Vani sam” s lokacijom brišemo najkasnije dan nakon što istekne.",
            "Poglede pina, poslane laktove i zahtjeve „Pokaži se” brišemo nakon 7 dana, u dnevnom čišćenju.",
            "Javna runda je javna 24 sata; nakon toga je vide samo pajdaši.",
            "Od LAKAT-a 1.3 fotke i videe rundi, i javnih, brišemo sa servera u prvom jutarnjem čišćenju nakon što prođe 72 sata od kraja večeri (kraj večeri je 06:00 sljedećeg jutra; čišćenje je rano ujutro). Ostaje zapis da je runda bila (vrijeme, piće, mjesto, za rang i statistiku).",
            "Fotke i videe rundi snimljenih do 16. 12. 2026. u 06:00 počinjemo brisati 30. 12. 2026. u jutarnjem čišćenju; zbog količine to traje nekoliko jutara. Zapis runde ostaje.",
            "Iznimka od 72 sata: prijavljeni sadržaj čuvamo dok ga ne pregledamo, najdulje 30 dana.",
            "Uspomena, jedna slika večeri koju sam odabereš, ostaje dok je ne obrišeš; vidiš je samo ti. Kad obrišeš rundu, briše se i uspomena napravljena od nje.",
            <>
              Kad obrišeš račun (Profil → Obriši račun, ili mailom bez appa, vidi{" "}
              <Link className="whitespace-nowrap text-accent underline underline-offset-4" href="/obrisi-racun">laktarenje.com/obrisi-racun</Link>), brišemo profil, runde, fotke, profilnu i sve vezano uz tebe. Fotke brišemo s poslužitelja; kopija u međuspremniku mreže može ostati najviše godinu dana, a kopiju koju je app nekog pajdaša već spremio na njegov mobitel briše taj mobitel kad mu zatreba mjesta.
            </>,
            "Kad obrišeš račun prijavljen s Appleom, prijavu opozivamo i kod Applea. Ako za stari račun nemamo Appleov token, opozovi je sam u postavkama Apple računa, pod Prijava s Appleom. Ako Apple tad ne odgovori, token čuvamo i pokušavamo ponovno jednom dnevno, najviše 30 dana, pa ga brišemo.",
            "Iznimka: ako smo nešto prijavili policiji ili drugom nadležnom tijelu, prijavljeni sadržaj i podatke potrebne za istragu čuvamo koliko zakon traži, i nakon brisanja računa.",
            `Današnju rundu obrišeš sam: ⋯ na rundi → Obriši rundu (nestaje i slika, i uspomena od nje). Za stariju piši na ${VODITELJ.mail} i obrisat ćemo je.`,
          ]}
        />
      </Odjeljak>

      <Odjeljak broj="6" naslov="Tvoja prava">
        <p>
          Imaš pravo na pristup svojim podacima, ispravak, brisanje, ograničenje obrade, prijenos podataka i
          prigovor na obradu koja se temelji na legitimnom interesu. Privolu (npr. za „Vani sam” ili Imenik) možeš povući
          kad hoćeš; to ne mijenja zakonitost onoga što je bilo prije.
        </p>
        <p>
          Kopiju svojih podataka (pristup i prijenos) i sve ostale zahtjeve traži mailom na{" "}
          <a className="text-accent underline underline-offset-4" href={`mailto:${VODITELJ.mail}`}>{VODITELJ.mail}</a>.
          Odgovaramo najkasnije u roku od mjesec dana.
        </p>
        <p>
          Pritužbu možeš podnijeti Agenciji za zaštitu osobnih podataka (AZOP), Ulica Metela Ožegovića 16,
          10000 Zagreb, azop@azop.hr, azop.hr.
        </p>
      </Odjeljak>

      <Odjeljak broj="7" naslov="Dob">
        <p>LAKAT je samo za osobe od 18 godina naviše. Ako saznamo da račun ima mlađa osoba, brišemo ga.</p>
      </Odjeljak>

      <Odjeljak broj="8" naslov="Sigurnost">
        <p>
          Promet ide šifrirano (HTTPS). Lozinke se ne spremaju u čitljivom obliku. Tko što smije vidjeti provodi
          baza za svaki upit, ne samo app.
        </p>
      </Odjeljak>

      {/* Lista čekanja (Petar q9, pregledao 2026-10-05). */}
      <Odjeljak broj="9" naslov="Lista čekanja i ova stranica">
        <p>Kad se na laktarenje.com upišeš na listu čekanja, spremamo:</p>
        <Popis
          stavke={[
            "tvoj e-mail,",
            "je li ti mobitel iPhone ili Android,",
            "odakle si došao na stranicu (npr. Instagram ili link koji ti je poslao pajdaš, i čiji je to link),",
            "ako ih upišeš: grad, kvart i ime koje želiš rezervirati u aplikaciji,",
            "vrijeme upisa i potvrde.",
          ]}
        />
        <p>
          <b>Zašto:</b> da ti pošaljemo mail za potvrdu i jedan mail kad LAKAT izađe (ako imaš Android, kad izađe Android
          verzija). Grad i kvart koristimo samo za poredak kvartova na stranici, gdje se vidi samo kvart, nikad ti.
        </p>
        <p>
          <b>Osnova:</b> tvoja privola (čl. 6. st. 1. t. a GDPR-a). Povlačiš je kad hoćeš, linkom za odjavu u mailu ili mailom
          na <a className="text-accent underline underline-offset-4" href={`mailto:${VODITELJ.mail}`}>{VODITELJ.mail}</a>, i tada
          brišemo tvoje podatke s liste.
        </p>
        <p>
          <b>Tko još vidi podatke:</b> mailove šalje Brevo (Sendinblue SAS, Francuska). Podaci liste čuvaju se u bazi aplikacije
          (Supabase, regija eu-west-1, EU).
        </p>
        <p>
          <b>Koliko dugo:</b> do 60 dana nakon što ti pošaljemo zadnji najavljeni mail, ili dok ne povučeš privolu. Ako se
          registriraš u aplikaciji, rezervirano ime prelazi na tvoj račun, a upis na listi se briše.
        </p>
        <p>
          <b>Na ovoj stranici:</b> posjete brojimo preko Vercel Web Analyticsa i svog zbirnog brojača (vidi „Web” u točki 2),
          bez kolačića i bez praćenja po drugim stranicama.
          Kad potvrdiš mail, postavimo kolačić lakat_upis na 30 dana, samo da ti možemo spremiti grad i kvart bez nove prijave.
          Postavke zvuka, tvoj rekord u igri i lov na Krigle pamti samo tvoj preglednik i ne šalju se nama.
        </p>
        <p>
          <b>Ljestvica igre:</b> ako se sam upišeš na ljestvicu dana, spremamo nadimak koji upišeš, rezultat i dan. Nadimak i
          rezultat vide svi na stranici. Da nitko ne zatrpa ljestvicu, jedan dan čuvamo i šifrirani otisak tvoje IP adrese (ne samu
          adresu). Osnova je tvoja privola (upis je dobrovoljan), a upis brišemo nakon 30 dana ili ranije, na zahtjev mailom.
        </p>
      </Odjeljak>

      <Odjeljak broj="10" naslov="Izmjene">
        <p>
          Kad se ova pravila bitno promijene, javimo u appu i tražimo ponovni pristanak gdje je potreban. Na vrhu
          uvijek piše verzija.
        </p>
      </Odjeljak>
    </PravnaStranica>
  );
}
