// Metapodaci po stranici (SEO pregled: opisi-podstranica). Next openGraph objekt stranice zamijeni onaj iz
// layouta, pa ga gradimo ovdje cijelog: svaka stranica dobije svoj opis, og:url i isti siteName.
// Plitko spajanje zamijeni i sliku iz app/opengraph-image, pa je dajemo izričito (SEO pregled 7. 12.).
const SLIKA = { url: "/opengraph-image", width: 1200, height: 630, alt: "LAKAT, aplikacija za druženje s ekipom" };

export function stranica({ naslov, opis, put, indeks = true }) {
  return {
    title: naslov,
    description: opis,
    alternates: { canonical: indeks ? put : null },
    openGraph: { locale: "hr_HR", type: "website", siteName: "LAKAT", title: naslov, description: opis, url: put, images: [SLIKA] },
    twitter: { card: "summary_large_image", images: [SLIKA.url] },
    ...(indeks ? {} : { robots: { index: false, follow: false } }),
  };
}

// JSON-LD kao <script>, s „<“ pretvorenim da tekst ne može zatvoriti tag (Next 16 json-ld.md).
export function jsonLd(data) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
