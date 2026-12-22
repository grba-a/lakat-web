import Link from "next/link";
import { Instrument_Serif } from "next/font/google";
import { Dijeli, MjeriLinkove, Odbrojavanje } from "@/components/linkovi";
import { ANDROID_PLAY, docekDolazi, nowMs, playLink, storeLink } from "@/lib/launch";
import { MREZE } from "@/lib/opis";
import { stranica } from "@/lib/seo";
import s from "./linkovi.module.css";

// Službeni linktree za Instagram bio (Petar 22. 12.: Bento, verzija D „Krigla preko ruba“, artifact R1SXjtFaQ36kJdA534vSJk).
// Samo za bio: nema poveznice s weba, ne ide u sitemap ni u Google.
// Kurzivna rečenica ispod naslova (design system: aside). Učitava se samo na ovoj stranici.
const serif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin", "latin-ext"] });

const meta = stranica({
  naslov: "Linkovi · LAKAT",
  opis: "LAKAT na jednom mjestu: aplikacija, web, Instagram, TikTok, YouTube i Facebook.",
  put: "/linkovi",
  indeks: false,
});
// Vlastita slika za dijeljenje (Petar 22. 12., prijedlozi „og-slika“): Krigla preko ruba, kao na stranici.
const SLIKA_LINKOVI = { url: "/img/linkovi/og-linkovi.jpg", width: 1200, height: 630, alt: "LAKAT. Tko je vani večeras? Krigla viri preko ruba." };
export const metadata = { ...meta, openGraph: { ...meta.openGraph, images: [SLIKA_LINKOVI] }, twitter: { ...meta.twitter, images: [SLIKA_LINKOVI.url] } };

// Doček traka vrijedi do kraja eventa (docekDolazi), pa se stranica računa pri svakom posjetu, kao početna.
export const dynamic = "force-dynamic";

const APP_STORE_HR = "https://apps.apple.com/hr/app/lakat/id6823792924";

// UTM na pločicama koje vode na naš web (Petar 22. 12.): lib/share.js source() od utm_source + utm_content
// složi izvor „linkovi-web“, „linkovi-docek“…, pa ih /admin vidi u „Odakle dolaze“. Mreže i App Store ne dobivaju UTM
// (Instagram, TikTok… ga ne čitaju; App Store već ima ct=web-linkovi), nego se broje klikom (MjeriLinkove).
const utm = (put, sadrzaj, sidro = "") => `${put}?utm_source=linkovi&utm_medium=linktree&utm_content=${sadrzaj}${sidro}`;

// Znakovi mreža u bojama brendova, okrugli (kao Ulaznice u prijedlozima). Ista ikona kao MrezaIkona u mreze.jsx.
const ZNAK = {
  instagram: { bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)" },
  tiktok: { bg: "#000", rub: true },
  youtube: { bg: "#ff0033" },
  facebook: { bg: "#1877f2" },
};

function Ikona({ id }) {
  const p = { viewBox: "0 0 24 24", width: 23, height: 23, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (id === "instagram")
    return (
      <svg {...p}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
      </svg>
    );
  if (id === "tiktok")
    return (
      <svg {...p} strokeWidth={2.2} style={{ filter: "drop-shadow(-1.5px -1.5px 0 #25F4EE) drop-shadow(1.5px 1.5px 0 #FE2C55)" }}>
        <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
        <path d="M14 3c.4 2.6 2.2 4.4 5 4.7" />
      </svg>
    );
  if (id === "youtube")
    return (
      <svg {...p}>
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor" />
      </svg>
    );
  return (
    <svg {...p}>
      <path d="M14.5 21v-7.5H17l.5-3h-3V8.8c0-.9.4-1.5 1.6-1.5h1.5V4.6c-.6-.1-1.4-.2-2.3-.2-2.4 0-3.8 1.4-3.8 3.9v2.2H9v3h2.5V21" />
    </svg>
  );
}

const Strelica = ({ className = "", size = 20 }) => (
  <svg className={className} viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

const PlayZnak = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#8b8b94" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 3.5v17l9.5-8.5z" />
    <path d="M5 3.5l12 7-2.5 2M5 20.5l12-7-2.5-2" />
  </svg>
);

const Zelena = ({ children }) => <span className="text-accent">{children}</span>;

export default function Linkovi() {
  const docek = docekDolazi(nowMs());
  const appStore = storeLink("web-linkovi") || APP_STORE_HR;
  const kartica = "border border-line shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]";

  return (
    <main className={`${s.stranica} min-h-dvh`}>
      <MjeriLinkove />
      <div className="relative mx-auto flex w-full max-w-[430px] flex-col gap-[22px] px-4 pt-7 pb-10">
        <Dijeli url="https://laktarenje.com/linkovi" className={`${s.tap} absolute top-4 right-3.5 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-surface-2/85 text-soft`} />

        <header className={`${s.ulaz} ${kartica} relative mt-40 flex flex-col items-center gap-1 rounded-[28px] bg-surface px-5 pt-[30px] pb-6 text-center`}>
          <span aria-hidden="true" className={`${s.disanje} pointer-events-none absolute top-[-120px] left-1/2 -ml-[150px] h-[220px] w-[300px]`} style={{ background: "radial-gradient(closest-side, rgb(74 222 128 / 0.24), rgb(74 222 128 / 0))" }} />
          {/* Kutija završava 8 px ispod ruba: ravno dno krigle stoji na rubu, preko njega prelaze samo prsti. */}
          <span className={`${s.rez} absolute top-[-170px] left-1/2 -ml-[130px] flex h-[178px] w-[260px] items-end justify-center`}>
            <span className={`${s.izroni} block w-[218px]`}>
              <img src="/img/linkovi/krigla-preko-zida.webp" alt="Krigla viri preko ruba" width={440} height={333} fetchPriority="high" className={`${s.viri} block h-auto w-[218px] drop-shadow-[0_10px_18px_rgb(0_0_0/0.5)]`} />
            </span>
          </span>
          <h1 className="relative font-display text-[56px] leading-[0.9] uppercase">
            LAKAT<Zelena>.</Zelena>
          </h1>
          <p className={`${serif.className} relative mt-0.5 text-[21px] leading-tight text-soft italic`}>
            Tko je vani večeras?
          </p>
          <nav aria-label="Društvene mreže" className="relative mt-3.5 flex gap-3">
            {MREZE.map((m, i) => (
              <a
                key={m.id}
                href={m.href}
                data-lk={m.id}
                aria-label={m.ime}
                className={`${s.tap} ${s.pop} grid size-[50px] place-items-center rounded-full text-white shadow-[0_8px_18px_rgb(0_0_0/0.35)] ${ZNAK[m.id].rub ? "box-border border border-line" : ""}`}
                style={{ background: ZNAK[m.id].bg, animationDelay: `${0.55 + i * 0.08}s` }}
              >
                <Ikona id={m.id} />
              </a>
            ))}
          </nav>
        </header>

        <div className="grid grid-cols-2 gap-2.5">
          <a href={utm("/", "web")} data-lk="web" className={`${s.ulaz} ${s.tap} ${kartica} relative col-span-2 block aspect-[358/168] overflow-hidden rounded-3xl bg-[#0f1a2b] [container-type:inline-size]`} style={{ animationDelay: ".08s" }}>
            <img src="/img/scr-karta.webp" alt="" aria-hidden="true" width={560} height={1152} loading="lazy" className="absolute top-[-41.96cqw] left-0 h-auto w-full max-w-none" />
            <span aria-hidden="true" className={`${s.puls} absolute top-[calc(30.36cqw-16px)] left-[calc(69.64cqw-16px)] box-border size-8 rounded-full border-2 border-accent`} />
            <span aria-hidden="true" className={`${s.puls2} absolute top-[calc(30.36cqw-16px)] left-[calc(69.64cqw-16px)] box-border size-8 rounded-full border-2 border-accent`} />
            <span className="absolute inset-0" style={{ background: "linear-gradient(90deg, #131316 34%, rgb(19 19 22 / 0.55) 62%, rgb(19 19 22 / 0) 82%)" }} />
            <span className="absolute top-[18px] left-[18px] inline-flex h-[26px] items-center gap-1.5 rounded-full bg-accent/14 px-2.5 text-[12px] font-bold text-accent">
              <span className={`${s.treperi} size-[7px] rounded-full bg-accent`} />
              Pajdaši na karti
            </span>
            <span className="absolute bottom-[18px] left-[18px] flex flex-col gap-1">
              <span className="text-[12px] font-semibold tracking-[0.16em] text-muted">WEB</span>
              <span className="font-display text-[34px] leading-[0.95]">
                LAKTARENJE<Zelena>.</Zelena>COM
              </span>
            </span>
            <span className="absolute right-3.5 bottom-3.5 grid size-10 place-items-center rounded-full bg-fg text-bg">
              <Strelica className={s.strelica} size={18} />
            </span>
          </a>

          <a href={appStore} data-lk="app_store" className={`${s.ulaz} ${s.tap} relative row-span-2 flex min-h-[316px] flex-col overflow-hidden rounded-3xl bg-accent p-4 text-bg`} style={{ animationDelay: ".14s" }}>
            <span className="text-[12px] font-bold tracking-[0.16em]">IPHONE</span>
            <span className="mt-2 font-display text-[38px] leading-[0.9]">
              SKINI
              <br />
              LAKAT.
            </span>
            <span className="mt-1.5 text-[13px] font-semibold">Besplatno.</span>
            <span className="mt-2.5 inline-flex h-8 items-center gap-1.5 self-start rounded-full bg-bg px-3 text-[13px] font-semibold text-fg">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.9-.9-3.1-.8-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3.1.7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.7zM14.2 5.6c.6-.8 1.1-1.9 1-3-1 0-2.1.7-2.8 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.6 2.8-1.3z" />
              </svg>
              App Store
            </span>
            <img src="/img/appstore/lakat-1-400.webp" alt="Ekran aplikacije LAKAT" width={400} height={869} loading="lazy" className={`${s.ekran} absolute top-[178px] left-[18px] h-auto w-[150px] rounded-[18px] shadow-[0_18px_34px_rgb(0_0_0/0.45),0_4px_10px_rgb(0_0_0/0.3)]`} />
          </a>

          {/* Android (Petar 22. 12.): ista pločica i boje; kad je na Playu (ANDROID_PLAY), postaje link s UTM-om u referreru. */}
          {ANDROID_PLAY ? (
            <a href={playLink("linkovi", "android")} data-lk="android" className={`${s.ulaz} ${s.tap} relative box-border flex min-h-[153px] flex-col gap-2 rounded-3xl border-[1.5px] border-dashed border-[#3f3f46] p-4`} style={{ animationDelay: ".2s" }}>
              <PlayZnak />
              <span className="mt-auto text-[12px] font-semibold tracking-[0.16em] text-muted">ANDROID</span>
              <span className="font-display text-[28px] leading-[0.95]">
                SKINI<Zelena>.</Zelena>
              </span>
              <span className="flex items-center justify-between gap-2 text-[13px] leading-snug text-muted">
                Na Google Playu.
                <Strelica className={`${s.strelica} text-fg`} size={18} />
              </span>
            </a>
          ) : (
            <div className={`${s.ulaz} box-border flex min-h-[153px] flex-col gap-2 rounded-3xl border-[1.5px] border-dashed border-[#3f3f46] p-4`} style={{ animationDelay: ".2s" }}>
              <PlayZnak />
              <span className="mt-auto text-[12px] font-semibold tracking-[0.16em] text-muted">ANDROID</span>
              <span className="font-display text-[28px] leading-[0.95]">
                USKORO<Zelena>.</Zelena>
              </span>
              <span className="text-[13px] leading-snug text-muted">Na Google Playu, čim izađe.</span>
            </div>
          )}

          <Link href={utm("/sto-je-lakat", "sto-je-lakat")} data-lk="sto_je_lakat" className={`${s.ulaz} ${s.tap} relative box-border flex min-h-[153px] flex-col overflow-hidden rounded-3xl bg-amber p-4 text-[#151518]`} style={{ animationDelay: ".26s" }}>
            <span className="relative font-display text-[26px] leading-[0.95]">
              ŠTO JE
              <br />
              LAKAT?
            </span>
            <span className="relative mt-1.5 text-[13px] font-semibold">Ukratko.</span>
            <img src="/img/press/krigla-pokazuje-320.webp" alt="" aria-hidden="true" width={320} height={320} loading="lazy" className={`${s.mahni} absolute right-[-18px] bottom-[-22px] size-28 object-contain`} />
          </Link>

          {docek && (
            <Link href={utm("/", "docek", "#docek")} data-lk="docek" className={`${s.ulaz} ${s.tap} ${kartica} col-span-2 flex min-h-[196px] items-stretch overflow-hidden rounded-3xl bg-surface`} style={{ animationDelay: ".32s" }}>
              <span className="flex min-w-0 flex-1 flex-col gap-2 p-4">
                <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold tracking-[0.16em] text-soft">
                  <span className={`${s.treperiSporo} size-[7px] rounded-full bg-amber`} />
                  31. 12., U PONOĆ
                </span>
                <span className="pt-1 font-display text-[27px] leading-[0.95]">
                  DOČEK S KRIGLOM<Zelena>.</Zelena>
                </span>
                <Odbrojavanje />
                <span className="text-[13px] leading-snug text-soft">Krigla zvoni svima. Imaš 2 minute.</span>
              </span>
              <img src="/img/docek/djed-karta.webp" alt="Krigla kao Djed Mraz" width={400} height={400} loading="lazy" className="w-32 flex-none object-cover" />
            </Link>
          )}

          <Link href={utm("/press", "press")} data-lk="press" className={`${s.ulaz} ${s.tap} col-span-2 flex min-h-16 items-center gap-3 rounded-[20px] border border-line bg-surface py-0 pr-4 pl-3`} style={{ animationDelay: ".38s" }}>
            <span className="box-border grid size-10 flex-none place-items-center rounded-xl border border-line bg-surface-2 text-fg">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 5.5h12.5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
                <path d="M16.5 9H20v9.5a2 2 0 0 1-2 2h-1.5" />
                <path d="M7.5 9h5.5M7.5 12.5h5.5M7.5 16h3.5" />
              </svg>
            </span>
            <span className="flex-1 text-[16px] font-bold">Press i materijali za medije</span>
            <Strelica className="text-muted" />
          </Link>
        </div>
      </div>
    </main>
  );
}
