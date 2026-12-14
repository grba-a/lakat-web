import Link from "next/link";
import { KriglaTyping } from "@/components/krigla-typing";
import { Stranica } from "@/components/stranica";
import { SLIKA } from "@/lib/seo";

// Vlastiti metapodaci (pregled WEB-03): bez canonicala i og:url početne, da podijeljeni krivi link ne pokaže karticu početne.
const NASLOV = "Krivi šank · LAKAT";
const OPIS = "Ova stranica ne postoji. Krigla je tu, šanka nema. Vrati se na laktarenje.com.";
export const metadata = {
  title: NASLOV,
  description: OPIS,
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: { locale: "hr_HR", type: "website", siteName: "LAKAT", title: NASLOV, description: OPIS, images: [SLIKA] },
  twitter: { card: "summary_large_image", title: NASLOV, description: OPIS, images: [SLIKA.url] },
};

// 404 s Kriglom (Petar k8).
export default function NotFound() {
  return (
    <Stranica className="grid min-h-[70dvh] content-center py-16">
      <div className="grid max-w-md gap-8">
      <h1 className="font-display text-[64px] leading-[0.92] uppercase">
        Krivi šank<span className="text-accent">.</span>
      </h1>
      <KriglaTyping size={72} text="Ovdje nema ni šanka ni Krigle. Čekaj, ja sam tu. Ali šanka nema." />
      <Link
        href="/"
        className="inline-flex min-h-[52px] items-center justify-center justify-self-start rounded-full bg-accent px-6 text-[16px] font-bold text-[#052e16]"
      >
        Natrag za šank
      </Link>
      </div>
    </Stranica>
  );
}
