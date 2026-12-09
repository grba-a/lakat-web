import { Runda } from "@/components/runda";
import { faqZa } from "@/lib/faq";
import { appStoreInfo } from "@/lib/app-store";
import { faqGraf, pocetnaGraf } from "@/lib/jsonld";
import { isLive } from "@/lib/launch";
import { jsonLd } from "@/lib/seo";

// Codex 29. 11.: ISR može nakon 9:00 vratiti stari HTML (stanje prije lansiranja), pa se stranica slaže na svaki zahtjev.
export const dynamic = "force-dynamic";

export default async function Page() {
  const live = isLive();
  const info = live ? await appStoreInfo() : null;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(pocetnaGraf(live, info))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqGraf(faqZa(live)))} />
      <Runda />
    </>
  );
}
