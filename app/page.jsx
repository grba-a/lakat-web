import { Runda } from "@/components/runda";
import { faqZa } from "@/lib/faq";
import { faqGraf, pocetnaGraf } from "@/lib/jsonld";
import { isLive } from "@/lib/launch";
import { jsonLd } from "@/lib/seo";

// Codex 29. 11.: ISR može nakon 9:00 vratiti stari HTML (stanje prije lansiranja), pa se stranica slaže na svaki zahtjev.
export const dynamic = "force-dynamic";

export default function Page() {
  const live = isLive();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pocetnaGraf(live))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqGraf(faqZa(live)))} />
      <Runda />
    </>
  );
}
