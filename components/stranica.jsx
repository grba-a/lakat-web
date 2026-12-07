import { ZaglavljeGumb } from "./android";
import { Footer } from "./sections";
import { Zaglavlje } from "./zaglavlje";
import { KriglaPutuje } from "./krigla-putuje";
import { APP_STORE, isLive, isPreorder } from "@/lib/launch";

// Jedan okvir za cijeli web (Petar 7. 12.): isto zaglavlje (logo aplikacije + hamburger), ista širina (`okvir` u
// globals.css) i isti footer na svakoj stranici. Početna (runda.jsx) koristi ZaglavljeWeb i Footer izravno.

export function ZaglavljeWeb({ ct = "web-zaglavlje", podstranica = false }) {
  const live = isLive();
  const preorder = !live && isPreorder();
  return (
    <Zaglavlje
      podstranica={podstranica}
      desno={APP_STORE ? <ZaglavljeGumb ct={ct} label={preorder ? "Prednaruči LAKAT na App Storeu" : "Skini LAKAT na App Storeu"} /> : null}
    />
  );
}

export function Stranica({ children, className = "", ct }) {
  return (
    // Footer isti svugdje (Petar 8. 12.): i na podstranicama Krigla legne u krevet u footeru.
    <div className="relative overflow-x-clip">
      <ZaglavljeWeb ct={ct} podstranica />
      <main className={`okvir ${className}`}>{children}</main>
      <Footer krevet />
      <KriglaPutuje />
    </div>
  );
}
