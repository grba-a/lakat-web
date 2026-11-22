import { AppStoreBadge } from "./app-store-badge";
import { storeLink } from "@/lib/launch";

// Nakon lansiranja: App Store + Android u siječnju 2027. (Petar s6 + c-android-sijecanj).
// Službeni Appleov badge (web-1-12, ranije TODO): isti kao u prednarudžbi (app-store-badge.jsx), ne animira se i ne naginje.
// Bez App Store linka u envu ostaje tekstualni link na listu, da gumb nikad ne vodi nikamo.
export function StoreButtons({ className = "", preorder = false }) {
  const ct = preorder ? "web-hero-pre" : "web-hero";
  return (
    <div className={`grid justify-items-center gap-3 md:justify-items-start ${className}`}>
      {storeLink(ct) ? (
        <AppStoreBadge ct={ct} height={54} label={preorder ? "Prednaruči LAKAT na App Storeu" : "Preuzmi LAKAT na App Storeu"} />
      ) : (
        <a href="#lista" className="inline-flex min-h-[48px] items-center text-[15px] font-semibold text-accent underline underline-offset-4">
          Javi mi kad izađe
        </a>
      )}
      <span className="max-w-[300px] text-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted md:max-w-none md:text-left">
        {preorder ? "iPhone · stiže sam 1. 12. · Android u siječnju 2027." : "Android u siječnju 2027."}
      </span>
    </div>
  );
}
