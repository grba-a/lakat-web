import Link from "next/link";
import { KriglaSays } from "@/components/brand";
import { APP_STORE, isLive, isPreorder } from "@/lib/launch";
import { cinjenice, tekstEn, tekstHr } from "@/lib/press-tekst";
import { mrvice } from "@/lib/jsonld";
import { KAD, MREZE, ODLOMAK, kadSad } from "@/lib/opis";
import { jsonLd, stranica } from "@/lib/seo";

export const metadata = stranica({
  naslov: "Press · LAKAT",
  opis: "LAKAT za medije: činjenice, gotov tekst za objavu, ekrani s App Storea, najava, Krigla i kontakt.",
  put: "/press",
});

// Press kit (Petar n7): sve što novinar ili influencer treba na jednom mjestu. Samo potvrđene činjenice.
// Krigla u novim pozama, prozirna pozadina (kartica „stojelakat“: Press). Izvori: lakat-hero/out, lakat-krigla-poze-2/-3.
const POZE = [
  ["pokazuje", "Krigla pokazuje i smije se"],
  ["zvono", "Krigla zvoni zvoncem"],
  ["ulaznica", "Krigla drži ulaznicu"],
  ["plese", "Krigla pleše"],
  ["slavi", "Krigla slavi"],
  ["duh", "Krigla kao duh"],
];

// Ekrani s App Storea 1.1 (lakat-appstore-video/slike/out-2211, 1320×2868); naslovi su s istih slika (Petar 28. 11.: /press
// osvježen prije maila medijima, stari ekrani iz simulatora i popis funkcija iz listopada maknuti).
const SLIKE = [
  ["Sad ili nikad", "Zazvoni svima odjednom. Dvije minute."],
  ["Nazdravi", "Krigla umjesto lajka."],
  ["Tko je vani?", "Pajdaši na karti. Uživo, ne jučer."],
  ["Osam igara", "Igra dana, jedan pokušaj za sve."],
  ["Prvak igre", "Rekord vidi cijeli LAKAT."],
  ["Zovi narod", "Mjesto i vrijeme. Pajdaši kažu Stižem."],
  ["Krigla te zeza", "Pajdaš koji nikad ne šuti."],
];

// Pisali su o nama (Petar 1. 12., DuList 2. 12. dodan 2. 12.): naslovi doslovno (og:title), datumi provjereni na stranicama. Najnovije prvo.
// Dva različita „Župska portala“: zupskiportal.hr (ime „Župskiportal.hr“ iz og:title) i zupcica.hr (u footeru „Župski portal“).
const CLANCI = [
  ["DuList", "'NISAM OČEKIVAO OVAKAV ODJEK' Mladi Dubrovčanin Petar Grbić s LAKTOM prestigao Facebook, Viber i Telegram", "2026-12-02", "https://dulist.hr/nisam-ocekivao-ovakav-odjek-mladi-dubrovcanin-petar-grbic-s-laktom-prestigao-facebook-viber-i-telegram/1060197/"],
  ["Župskiportal.hr", "Dosta mu je dopisivanja po grupama: Petar Grbić osmislio aplikaciju za spontana druženja", "2026-12-01", "https://www.zupskiportal.hr/novost/9017/dosta-mu-je-dopisivanja-po-grupama_-petar-grbi%C4%87-osmislio-aplikaciju-za-spontana-dru%C5%BEenja"],
  ["Dubrovnik Net", "Dubrovčanin Petar Grbić osmislio i razvio LAKAT, novu aplikaciju za druženje", "2026-12-01", "https://www.dubrovniknet.hr/dubrovcanin-petar-grbic-osmislio-i-razvio-lakat-novu-aplikaciju-za-druzenje/"],
  ["Župski portal", "Petar Grbić student iz Mlina pokrenuo LAKAT – aplikaciju koja ekipu potiče na druženje uživo", "2026-12-01", "https://zupcica.com/index.php/figurin/prezenca/item/12699-petar-grbic-student-iz-mlina-pokrenuo-lakat-aplikaciju-koja-ekipu-potice-na-druzenje-uzivo"],
  ["Dubrovački dnevnik", "Student iz Dubrovnika lansira aplikaciju za druženje s ekipom", "2026-11-30", "https://dubrovackidnevnik.net.hr/lifestyle/student-iz-dubrovnika-lansira-aplikaciju-za-druzenje-s-ekipom"],
  ["Dubrovnik Portal", "Student iz Dubrovnika sutra lansira LAKAT – Aplikacija za druženje s ekipom", "2026-11-30", "https://dubrovnikportal.com/novosti/student-iz-dubrovnika-sutra-lansira-lakat-aplikacija-za-druzenje-s-ekipom/"],
  ["DuList", "'TKO JE VANI?' Dubrovački student Petar Grbić osmislio aplikaciju LAKAT koja okuplja ekipu", "2026-11-30", "https://dulist.hr/tko-je-vani-dubrovacki-student-petar-grbic-osmislio-aplikaciju-lakat-koja-okuplja-ekipu/1059752/"],
  ["N1", "Hrvati razvili aplikaciju za druženje: Ima jednu posebno zanimljivu mogućnost", "2026-11-23", "https://n1info.hr/magazin/tehnologija/lakat-hrvatska-aplikacija-spontana-druzenja/"],
];

function datum(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}. ${m}. ${y}.`;
}

function Tekst({ t, jezik }) {
  return (
    <article lang={jezik} className="grid gap-3 text-[16px] leading-relaxed text-soft select-text">
      <h3 className="text-[19px] font-bold leading-snug text-fg">{t.naslov}</h3>
      {t.odlomci.map((o) => (
        <p key={o.slice(0, 24)}>{o}</p>
      ))}
      <p className="text-[14px] text-muted">{t.kraj}</p>
    </article>
  );
}

// 60 s kao početna: gumb i tekst prijeđu na „poslije izlaska“ oko minute iza 1. 12. u 9; prvi posjet nakon isteka može još dobiti staru verziju dok se stranica ne složi iznova (ISR, Codex 28. 11.).
// Codex 29. 11.: bez ISR-a, da nakon 9:00 nitko ne dobije stari tekst.
export const dynamic = "force-dynamic";

export default function Press() {
  const live = isLive();
  const preorder = !live && isPreorder();
  return (
    <main className="mx-auto grid max-w-5xl gap-14 px-5 py-14 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(mrvice("Press", "/press"))} />
      <header className="grid gap-5">
        <Link href="/" className="inline-flex min-h-[44px] w-fit items-center font-display text-[22px] leading-none">
          LAKAT<span className="text-accent">.</span>
        </Link>
        <h1 className="font-display text-[clamp(52px,13vw,104px)] leading-[0.92] uppercase">
          Press<span className="text-accent">.</span>
        </h1>
        <KriglaSays size={56}>Pišeš o nama? Ovdje je sve. Ako fali nešto, javi se.</KriglaSays>
      </header>

      <section className="grid gap-4 md:grid-cols-[1fr_1.2fr] md:gap-10">
        <h2 className="font-display text-[34px] leading-none uppercase">Ukratko</h2>
        <div className="grid gap-3 text-[16px] text-soft">
          <p>{ODLOMAK.join(" ")}</p>
          <p>{KAD[kadSad(live, preorder)]}</p>
          {(live || preorder) && APP_STORE ? (
            <p>
              <a href={APP_STORE} target="_blank" rel="noopener" className="inline-flex min-h-[48px] items-center rounded-full bg-accent px-5 text-[15px] font-bold text-black">
                {live ? "LAKAT na App Storeu" : "Prednaruči na App Storeu"}
              </a>
            </p>
          ) : null}
          <p>
            Sve činjenice na jednom mjestu:{" "}
            <Link href="/sto-je-lakat" className="text-accent underline underline-offset-4">
              Što je LAKAT
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="grid gap-5">
        <h2 className="font-display text-[34px] leading-none uppercase">
          Pisali su o nama<span className="text-accent">.</span>
        </h2>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {CLANCI.map(([medij, naslov, dan, href]) => (
            <li key={href} className="bg-surface">
              <a href={href} target="_blank" rel="noopener" className="grid min-h-[44px] gap-1 px-4 py-3 transition-colors hover:bg-[#1c1c20]">
                <span className="flex items-baseline justify-between gap-3 text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">
                  <span>{medij}</span>
                  <time dateTime={dan} className="shrink-0 tabular-nums">{datum(dan)}</time>
                </span>
                <span className="text-[16px] font-semibold leading-snug text-fg text-pretty">{naslov}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-5">
        <h2 className="font-display text-[34px] leading-none uppercase">Činjenice</h2>
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {cinjenice(live).map(([k, v]) => (
            <div key={k} className="grid gap-1 bg-surface px-4 py-3">
              <dt className="text-[12px] font-semibold tracking-[0.08em] text-muted uppercase">{k}</dt>
              <dd className="text-[16px] font-semibold text-fg">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="grid gap-5">
        <div className="grid gap-2">
          <h2 className="font-display text-[34px] leading-none uppercase">Gotov tekst</h2>
          <p className="text-[15px] text-muted">Slobodno ga objavite, skratite ili prilagodite. Za izjavu ili razgovor javite se na support@laktarenje.com.</p>
        </div>
        <div className="grid gap-4 rounded-2xl border border-line bg-surface p-5 md:p-7">
          <Tekst t={tekstHr(live)} jezik="hr" />
        </div>
        <details lang="en" className="group rounded-2xl border border-line bg-surface p-5 md:p-7">
          <summary className="flex min-h-[44px] cursor-pointer items-center font-display text-[22px] uppercase">In English</summary>
          <div className="pt-4">
            <Tekst t={tekstEn(live)} jezik="en" />
          </div>
        </details>
      </section>

      <section className="grid gap-5">
        <h2 className="font-display text-[34px] leading-none uppercase">Ekrani</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {SLIKE.map(([naslov, red], i) => (
            <a key={naslov} href={`/img/appstore/lakat-${i + 1}.webp`} download className="grid content-start gap-2 rounded-2xl border border-line bg-surface p-3 transition-colors hover:border-[#3f3f46]">
              <img
                src={`/img/appstore/lakat-${i + 1}-400.webp`}
                srcSet={`/img/appstore/lakat-${i + 1}-400.webp 400w, /img/appstore/lakat-${i + 1}-800.webp 800w`}
                sizes="(min-width: 1024px) 220px, (min-width: 768px) calc((100vw - 104px) / 4), calc((100vw - 76px) / 2)"
                alt={`LAKAT na App Storeu: ${naslov} ${red}`}
                width={400}
                height={869}
                loading="lazy"
                className="aspect-[1320/2868] w-full rounded-xl object-cover"
              />
              <b className="font-display text-[20px] leading-none font-normal uppercase">{naslov}</b>
              <span className="text-[13px] text-muted">{red} WebP 1320 px.</span>
            </a>
          ))}
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <a href="/video/najava.mp4" download className="grid gap-2 rounded-2xl border border-line bg-surface p-5 hover:border-[#3f3f46]">
          <b className="font-display text-[24px] leading-none font-normal uppercase">Najava · 0:49</b>
          <span className="text-[14px] text-muted">Video 9:16, MP4. Preuzmi.</span>
        </a>
        <a href="/img/krigla/puna.webp" download className="grid grid-cols-[64px_1fr] items-center gap-4 rounded-2xl border border-line bg-surface p-5 hover:border-[#3f3f46]">
          <img src="/img/krigla/puna.webp" alt="Krigla" width={64} height={64} className="size-16 object-contain" />
          <span className="grid gap-1">
            <b className="font-display text-[24px] leading-none font-normal uppercase">Krigla</b>
            <span className="text-[14px] text-muted">Maskota, WebP s prozirnom pozadinom.</span>
          </span>
        </a>
      </section>

      <section className="grid gap-5">
        <h2 className="font-display text-[34px] leading-none uppercase">Krigla u pozama</h2>
        <div className="grid grid-cols-2 gap-3 min-[560px]:grid-cols-3">
          {POZE.map(([id, alt]) => (
            <a key={id} href={`/img/press/krigla-${id}.webp`} download className="grid content-start gap-2 rounded-2xl border border-line bg-surface p-3 transition-colors hover:border-[#3f3f46]">
              <img src={`/img/press/krigla-${id}-320.webp`} alt={alt} width={320} height={320} loading="lazy" className="aspect-square w-full object-contain" />
              <span className="text-[13px] text-muted">{alt} · WebP 1024 px, prozirno</span>
            </a>
          ))}
        </div>
      </section>

      <section className="grid gap-3">
        <h2 className="font-display text-[34px] leading-none uppercase">Kontakt</h2>
        <div className="flex flex-wrap gap-2">
          <a href="mailto:support@laktarenje.com" className="inline-flex min-h-[48px] items-center rounded-full border border-line px-5 text-[15px] font-semibold">
            support@laktarenje.com
          </a>
          {MREZE.map((m) => (
            <a key={m.id} href={m.href} target="_blank" rel="noopener" className={`inline-flex min-h-[48px] items-center rounded-full px-5 text-[15px] font-bold ${m.id === "instagram" ? "ig-btn text-white" : "border border-line text-fg"}`}>
              {m.ime}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
