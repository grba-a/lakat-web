import { DOMENA } from "@/lib/opis";
// Svi botovi dobrodošli, i AI (SEO pregled robots-ai): novom brendu više vrijedi da ga modeli znaju.
// Zatvoreni su /api/ i /admin (pregled WEB-03; /admin ima i noindex, nofollow). Proxyjane stare rute nisu ovdje: dobivaju noindex zaglavlje, a Google ga mora moći pročitati.
export default function robots() {
  const base = process.env.SITE_URL || DOMENA;
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/admin"] }, sitemap: `${base}/sitemap.xml` };
}
