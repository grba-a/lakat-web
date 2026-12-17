import Link from "next/link";
import { AppStoreBadge } from "@/components/app-store-badge";
import { Stranica } from "@/components/stranica";
import { faqZa } from "@/lib/faq";
import { FEATURES, JOS, JOS_11, TURA_11, jos12Sad, jos13Sad } from "@/lib/features";
import { faqGraf, mrvice } from "@/lib/jsonld";
import { APP_STORE, LAKAT_11, LAKAT_12, LAKAT_13, isLive, isPreorder } from "@/lib/launch";
import { KAD, MREZE, ODLOMAK, kadSad } from "@/lib/opis";
import { jsonLd, stranica } from "@/lib/seo";

// Codex 29. 11.: ISR može nakon 9:00 vratiti stari HTML (stanje prije lansiranja), pa se stranica slaže na svaki zahtjev.
export const dynamic = "force-dynamic";

export const metadata = stranica({
  naslov: "Što je LAKAT · aplikacija za druženje s ekipom",
  opis: "Što je LAKAT: aplikacija za druženje s ekipom. Funkcije, tko te vidi, gdje ga skinuti i tko stoji iza.",
  put: "/sto-je-lakat",
});

// Mirna, činjenična stranica za ljude, Google i AI alate (SEO pregled sto-je-lakat). Samo potvrđene činjenice.
function Blok({ naslov, children }) {
  return (
    <section className="grid gap-4 border-t border-line pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16 lg:pt-12">
      <h2 className="font-display text-[30px] leading-none uppercase md:text-[clamp(34px,3.4vw,48px)]">{naslov}</h2>
      <div className="grid max-w-[70ch] gap-3 text-[16px] leading-relaxed text-soft md:text-[17px]">{children}</div>
    </section>
  );
}

export default function StoJeLakat() {
  const live = isLive();
  const preorder = !live && isPreorder();
  const kad = KAD[kadSad(live, preorder)];
  const faq = faqZa(live);
  return (
    <Stranica ct="web-sto-je-lakat-zaglavlje" className="grid gap-12 py-12 md:gap-16 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(mrvice("Što je LAKAT", "/sto-je-lakat"))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqGraf(faq))} />
      <header className="grid gap-6">
        <h1 className="font-display text-[clamp(48px,12vw,128px)] leading-[0.9] uppercase">
          Što je LAKAT<span className="text-accent">?</span>
        </h1>
        <div className="grid max-w-[60ch] gap-3 text-[18px] leading-relaxed text-fg">
          {ODLOMAK.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="text-soft">{kad}</p>
        </div>
      </header>

      <Blok naslov="Što radi">
        <dl className="grid gap-4">
          {[...FEATURES, ...JOS].map((f) => (
            <div key={f.id} className="grid gap-1">
              <dt className="font-semibold text-fg">{f.name}</dt>
              <dd>{f.line}</dd>
            </div>
          ))}
        </dl>
        {/* 1.3 (Petar 15. 12.): novosti iz 1.3 iznad 1.2. */}
        {LAKAT_13 && (
          <>
            <h3 id="novo-13" className="scroll-mt-24 pt-4 font-display text-[22px] leading-none text-fg uppercase">
              Novo u 1.3<span className="text-accent">.</span>
            </h3>
            <dl className="grid gap-4">
              {jos13Sad().map((f) => (
                <div key={f.id} className="grid gap-1">
                  <dt className="font-semibold text-fg">{f.name}</dt>
                  <dd>{f.line}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {/* 1.2 (Petar 2. 12.): novosti iz 1.2 iznad 1.1, samo kad je 1.2 pušten. */}
        {LAKAT_12 && (
          <>
            <h3 id="novo-12" className="scroll-mt-24 pt-4 font-display text-[22px] leading-none text-fg uppercase">
              Novo u 1.2<span className="text-accent">.</span>
            </h3>
            <dl className="grid gap-4">
              {jos12Sad().map((f) => (
                <div key={f.id} className="grid gap-1">
                  <dt className="font-semibold text-fg">{f.name}</dt>
                  <dd>{f.line}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
        {/* 1.1 (kartica „stojelakat“): novosti iz 1.1, samo kad je 1.1 upaljen. */}
        {LAKAT_11 && (
          <>
            <h3 className="pt-4 font-display text-[22px] leading-none text-fg uppercase">
              Novo u 1.1 i 1.1.1<span className="text-accent">.</span>
            </h3>
            <dl className="grid gap-4">
              {[...TURA_11, ...JOS_11].map((f) => (
                <div key={f.id} className="grid gap-1">
                  <dt className="font-semibold text-fg">{f.name}</dt>
                  <dd>{f.line}</dd>
                </div>
              ))}
            </dl>
          </>
        )}
      </Blok>

      <Blok naslov="Tko te vidi">
        <p>Runde, fotke i gdje si vide samo pajdaši koje prihvatiš. To provodi baza, ne samo aplikacija.</p>
        <p>Iznimka je javna runda, i to samo kad je sam upališ: 24 sata je vide ljudi u krugu od 1 km, a mjesto vide zaokruženo na oko 100 m.</p>
        <p>
          Sve piše u <Link href="/privatnost" className="text-accent underline underline-offset-4">pravilima privatnosti</Link>.
        </p>
      </Blok>

      <Blok naslov="Kad i gdje">
        <p>{kad}</p>
        <p>LAKAT je besplatan i samo za punoljetne (18+). Treba iOS 26 ili noviji.</p>
      </Blok>

      <Blok naslov="Tko stoji iza">
        <p>LAKAT radi Petar Grbić. Pitanja, prijave i mediji: <a href="mailto:support@laktarenje.com" className="text-accent underline underline-offset-4">support@laktarenje.com</a>.</p>
        <p>
          Za novinare: <Link href="/press" className="text-accent underline underline-offset-4">press</Link>, s ekranima i najavom.
        </p>
        <p className="flex flex-wrap gap-x-5">
          {MREZE.map((m) => (
            <a key={m.id} href={m.href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-accent underline underline-offset-4">
              {m.ime}
            </a>
          ))}
        </p>
      </Blok>

      <Blok naslov="Pitanja">
        <dl className="grid gap-5">
          {faq.map(([q, a]) => (
            <div key={q} className="grid gap-1">
              <dt className="font-semibold text-fg">{q}</dt>
              <dd>{a}</dd>
            </div>
          ))}
        </dl>
      </Blok>

      {/* Prednarudžba (kartica „stojelakat“ + ispravci): umjesto „Rezerviraj svoje @ime“ službeni App Store badge. */}
      {preorder ? (
        <div className="grid justify-items-start gap-3">
          <p className="text-[16px] font-semibold text-fg">Prednaruči na App Storeu.</p>
          <AppStoreBadge ct="web-sto-je-lakat" height={52} />
        </div>
      ) : live && APP_STORE ? (
        // Nakon lansiranja (Petar 30. 11.): službeni badge kao na naslovnoj, da ova stranica vodi ravno u App Store.
        <div className="grid justify-items-start gap-3">
          <p className="text-[16px] font-semibold text-fg">Skini LAKAT na App Storeu.</p>
          <AppStoreBadge ct="web-sto-je-lakat" height={52} label="Skini LAKAT na App Storeu" />
        </div>
      ) : (
        <Link href={live ? "/" : "/#lista"} className="inline-flex min-h-[52px] items-center justify-center justify-self-start rounded-full bg-accent px-6 text-[16px] font-bold text-[#052e16]">
          {live ? "Natrag na LAKAT" : "Rezerviraj svoje @ime"}
        </Link>
      )}
    </Stranica>
  );
}
