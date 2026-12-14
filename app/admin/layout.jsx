import { JetBrains_Mono } from "next/font/google";
import "./admin.css";

// Monospace samo za /admin (telemetrija); javni web ga ne učitava.
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin", "latin-ext"], weight: ["400", "700"] });

// /admin je nevidljiv tražilicama i karticama (pregled WEB-03): noindex, nofollow za sve podstranice, bez canonicala,
// opisa i Open Graph kartice početne. robots.js ga uz to zatvara (Disallow: /admin), a sitemap ga nema.
export const metadata = {
  robots: { index: false, follow: false },
  description: null,
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
};

export default function AdminLayout({ children }) {
  return (
    <div className={`adm ${mono.variable}`}>
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}
