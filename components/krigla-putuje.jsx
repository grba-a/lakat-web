"use client";

import { useEffect, useRef } from "react";

// Krigla putuje kroz web (Petar 7. 12., artifact TLtqH99y9V1yJ9spngveXK, sve „Da“, baza live web):
// jedna Krigla skače s naslova na naslov, viri iza ruba, reagira na dodir i na kraju legne u footer.
// Sidra su elementi s data-perch (poza) i data-at (gdje stoji). Bez biblioteke: Web Animations API.
// Hero ostaje CSS (velika Krigla u heroju je LCP); putnica preuzme njezino mjesto tek kad krene prvi skok.
// Smanjeno kretanje: nema leta ni ljuljanja, samo poza po sekciji.

const POSES = {
  mase: [273, 300], trci: [263, 300], "pokazuje-desno": [269, 300], "pokazuje-lijevo": [278, 300], "pokazuje-dolje": [258, 300],
  mobitel: [252, 300], viri: [211, 300], sjedi: [266, 300], sat: [235, 300], slavi: [292, 300], psst: [217, 300],
  slijeze: [265, 300], palac: [263, 300], zijeva: [243, 300], spava: [420, 233], smijeh: [282, 300], iznenaden: [271, 300],
  plese: [274, 300], djed: [242, 300],
};
const HSCALE = { spava: 0.72, sjedi: 0.9 };
// Optičko središte poze (udio širine slike): ležeća Krigla ima vrč lijevo i noge desno, pa „sredina slike“ nije sredina nje.
const CENTAR = { spava: 0.42 };
const TAP = ["smijeh", "iznenaden", "plese"];

const CSS = `
.kr{position:absolute;left:0;top:0;z-index:30;width:0;height:0;pointer-events:none;--kh:104px}
@media (min-width:768px){.kr{--kh:136px}}
.kr.off{visibility:hidden}
.kr.off .kr-bob,.kr.off .kr-zz span{animation:none}
.kr-move{position:absolute;left:0;top:0;transform-origin:50% 100%;will-change:transform}
.kr-flip,.kr-pop,.kr-bob{transform-origin:50% 100%}
.kr-flip.l{transform:scaleX(-1)}
.kr-bob{animation:kr-bob 2.6s ease-in-out infinite}
@keyframes kr-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px) scale(.985,1.015)}}
.kr-btn{pointer-events:auto;display:block;padding:0;margin:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:24px}
.kr.off .kr-btn{pointer-events:none}
.kr-btn:focus-visible{outline:2px solid var(--color-accent,#4ade80);outline-offset:4px}
.kr-btn img{height:var(--kh);width:auto;max-width:none;display:none;filter:drop-shadow(0 10px 14px rgba(0,0,0,.45));user-select:none;-webkit-user-drag:none}
.kr-btn img.on{display:block}
.kr-btn img[data-p=spava].on{height:calc(var(--kh)*.72)}
.kr-btn img[data-p=sjedi].on{height:calc(var(--kh)*.9)}
.kr-zz{position:absolute;left:74%;top:-2px;pointer-events:none;display:none}
.kr.sleep .kr-zz{display:block}
.kr-zz span{position:absolute;font:400 22px/1 var(--font-display,Anton),sans-serif;color:var(--color-accent,#4ade80);opacity:0;animation:kr-zz 3s linear infinite}
.kr-zz span:nth-child(2){animation-delay:1s;font-size:17px}
.kr-zz span:nth-child(3){animation-delay:2s;font-size:13px}
@keyframes kr-zz{0%{transform:translate(0,0);opacity:0}15%{opacity:1}100%{transform:translate(26px,-58px);opacity:0}}
.kr-say{position:absolute;left:0;top:0;width:max-content;max-width:min(240px,calc(100vw - 24px));padding:9px 14px;border-radius:16px;background:#131316;border:1px solid #27272a;color:#f4f4f5;font-size:14px;line-height:1.3;font-weight:600;box-shadow:0 12px 30px rgba(0,0,0,.45);opacity:0;transition:opacity .25s;pointer-events:none}
.kr-say.on{opacity:1}
.kr-dust{position:absolute;width:9px;height:9px;border-radius:50%;background:#d4d4d8;pointer-events:none;z-index:29}
@media (prefers-reduced-motion:reduce){.kr-bob,.kr-zz span{animation:none}.kr.sleep .kr-zz span:first-child{opacity:1}}
`;

export function KriglaPutuje() {
  const krRef = useRef(null);

  useEffect(() => {
    const kr = krRef.current;
    const root = kr?.parentElement;
    if (!kr || !root) return;
    const mv = kr.querySelector(".kr-move");
    const flip = kr.querySelector(".kr-flip");
    const pop = kr.querySelector(".kr-pop");
    const sayEl = kr.querySelector(".kr-say");
    const btn = kr.querySelector(".kr-btn");
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)");
    const perches = [...root.querySelectorAll("[data-perch]")];
    if (!perches.length) return;
    const hero = perches[0].dataset.at === "hero" ? perches[0] : null;
    const on = (i) => !perches[i].dataset.od || window.innerWidth >= Number(perches[i].dataset.od);

    // Poze se skidaju kad zatrebaju (pregled 7. 12.: 19 slika = 431 KB i onima koji ne skrolaju): unaprijed samo
    // let i poze sidara na ovoj stranici, reakcije (tap, slavi, sat…) tek kad se prvi put dogode. Save-Data: ništa unaprijed.
    const imgs = {};
    function loadPose(p) {
      if (imgs[p]) return imgs[p];
      const i = new Image();
      i.src = `/img/putuje/${p}.webp`;
      i.alt = "";
      i.dataset.p = p;
      i.decoding = "async";
      i.fetchPriority = "low";
      i.draggable = false;
      btn.appendChild(i);
      return (imgs[p] = i);
    }
    let loaded = false;
    function loadPoses() {
      if (loaded) return;
      loaded = true;
      const potrebne = new Set(["trci", ...perches.filter((_, i) => on(i)).map((el) => el.dataset.perch)]);
      if (potrebne.has("spava")) potrebne.add("zijeva");
      potrebne.delete("mase");
      if (hero) potrebne.add("mase");
      potrebne.forEach(loadPose);
    }

    // Visina poze iz CSS-a, pročitana jednom (i na resize), ne na svaki izračun.
    let KH = 0;
    const readKh = () => (KH = parseFloat(getComputedStyle(kr).getPropertyValue("--kh")) || 104);
    const kh = () => KH || readKh();
    const size = (p) => {
      const h = kh() * (HSCALE[p] || 1);
      return [(h * POSES[p][0]) / POSES[p][1], h];
    };
    let pose = null;
    // Dok nova poza nije skinuta, ostaje stara (nikad prazan okvir); zamijeni se čim stigne, ako je još tražena.
    let shown = null;
    function setPose(p, left = false) {
      loadPoses();
      const img = loadPose(p);
      pose = p;
      flip.classList.toggle("l", left);
      kr.classList.toggle("sleep", p === "spava");
      const swap = () => {
        if (pose !== p) return;
        if (shown && shown !== img) shown.classList.remove("on");
        img.classList.add("on");
        shown = img;
      };
      if (img.complete && img.naturalWidth) swap();
      else img.addEventListener("load", swap, { once: true });
    }

    const vw = () => root.clientWidth;
    const clampX = (x, w) => Math.max(4, Math.min(vw() - w - 4, x));
    // Tekst naslova: stvarni redovi teksta, ne cijeli blok (naslov je širok koliko i stupac).
    function lines(el) {
      const r = document.createRange();
      r.selectNodeContents(el);
      const rs = [...r.getClientRects()].filter((q) => q.width > 1 && q.height > 1);
      if (!rs.length) return [el.getBoundingClientRect()];
      const top = Math.min(...rs.map((q) => q.top));
      const first = rs.filter((q) => q.top < top + 4);
      return [{ top, right: Math.max(...first.map((q) => q.right)), left: Math.min(...first.map((q) => q.left)) }];
    }
    function target(el, kao) {
      const p = kao || el.dataset.perch;
      const at = el.dataset.at;
      const [w, h] = size(p);
      const o = root.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const L = (x) => x - o.left;
      const T = (y) => y - o.top;
      switch (at) {
        case "hero": {
          const s = Math.max(1, (r.height * 0.92) / h);
          return { x: L(r.left + r.width / 2) - w / 2, y: T(r.bottom) - h, s };
        }
        case "top": {
          const f = lines(el)[0];
          const fs = parseFloat(getComputedStyle(el).fontSize) || 48;
          return { x: clampX(L(f.right) - w * 0.8, w), y: T(f.top) + fs * 0.34 - h + 3 };
        }
        case "beside": {
          // Desno od gumba; ako je naslov sekcije odmah iznad i širi (desktop), stane desno od naslova da ga ne prekrije.
          let x = L(r.right) + 10;
          const h2 = el.closest("section")?.querySelector("h2");
          if (h2) {
            const hr = h2.getBoundingClientRect();
            if (hr.bottom > r.bottom - h) {
              const r2 = document.createRange();
              r2.selectNodeContents(h2);
              const right = Math.max(...[...r2.getClientRects()].filter((q) => q.width > 1).map((q) => q.right), hr.left);
              if (L(right) + 10 + w < vw() - 4) x = Math.max(x, L(right) + 10);
            }
          }
          return { x: clampX(x, w), y: T(r.bottom) - h + 4 };
        }
        case "peek-r":
          // viri iza desnog ruba samog elementa (na desktopu je traka uža od ekrana)
          return { x: Math.min(L(r.right), vw()) - w * 0.58, y: T(r.top) + Math.min(r.height * 0.5, 260) - h * 0.5 };
        case "bed": {
          // ležaj u footeru: veća, leži na dnu svog mjesta, na sredini
          const s = parseFloat(el.dataset.scale) || 1;
          const c = CENTAR[p] ?? 0.5;
          return { x: L(r.left + r.width / 2) - w / 2 + (0.5 - c) * w * s, y: T(r.bottom) - h, s };
        }
        case "floor":
          return { x: clampX(vw() * 0.5 - w * 0.5, w), y: T(r.top) - h + Math.round(h * 0.1) };
      }
      return { x: 0, y: 0 };
    }

    let cur = { x: 0, y: 0, s: 1 };
    let active = -1;
    let busy = false;
    let dwellT = 0;
    let leti = null; // let koji je u zraku, da se otkaže na unmount
    let dead = false;
    let ready = false;
    let reactT = 0;
    let idleT = 0;
    let sleepT = 0;
    const place = (t) => {
      cur = { x: t.x, y: t.y, s: t.s || 1 };
      mv.style.transform = `translate(${t.x}px,${t.y}px) scale(${t.s || 1})`;
    };
    // Bez heroja (podstranice, Petar 8. 12.: footer isti svugdje) putnica je uvijek vidljiva.
    const showHero = (on) => {
      if (hero) hero.style.visibility = on ? "" : "hidden";
      kr.classList.toggle("off", on && Boolean(hero));
    };

    // data-od="768": sidro radi tek od te širine (Petar 7. 12.: na mobitelu ne viri iznad slika ekrana, Krigle su već na njima).
    function pick() {
      const vh = window.innerHeight;
      let idx = 0;
      for (let i = 0; i < perches.length; i++) {
        if (!on(i)) continue;
        const r = perches[i].getBoundingClientRect();
        // Skače čim se iduće sidro pojavi pri dnu ekrana, ne tek kad je korisnik već na sekciji.
        if (r.height && r.top + Math.min(r.height * 0.5, 120) < vh * 0.88) idx = i;
      }
      if (window.scrollY + vh >= document.documentElement.scrollHeight - 4) idx = perches.length - 1;
      if (hero && window.scrollY < 40) idx = 0;
      // Jedno po jedno: ako je iduće sidro još na ekranu, prvo skoči na njega (ne preskače naslov pred nosom).
      if (!ravno && active >= 0 && idx > active + 1) {
        let nx = active + 1;
        while (nx < idx && !on(nx)) nx++;
        const n = perches[nx].getBoundingClientRect();
        if (n.height && n.bottom > 0 && n.top < vh) idx = nx;
      }
      return idx;
    }
    function dust(x, y) {
      if (RM.matches) return;
      for (let k = 0; k < 4; k++) {
        const d = document.createElement("i");
        d.className = "kr-dust";
        d.style.left = `${x}px`;
        d.style.top = `${y}px`;
        root.appendChild(d);
        const dx = (k < 2 ? -1 : 1) * (14 + Math.random() * 22);
        const dy = -6 - Math.random() * 10;
        d.animate(
          [
            { transform: "translate(-50%,-50%) scale(1)", opacity: 0.7 },
            { transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.2)`, opacity: 0 },
          ],
          { duration: 520, easing: "cubic-bezier(.2,.7,.3,1)" }
        ).onfinish = () => d.remove();
      }
    }
    function thud(el) {
      if (RM.matches || el.tagName !== "H2") return;
      el.animate([{ transform: "translateY(0)" }, { transform: "translateY(5px) scaleY(.97)" }, { transform: "translateY(-1px)" }, { transform: "none" }], {
        duration: 320,
        easing: "ease-out",
      });
    }
    // Krigla progovori (Petar 8. 12.): kad sleti na sidro sekcije s data-krigla, jednom kaže njezinu rečenicu.
    const rekla = new Set();
    let sayT = 0;
    function hush() {
      clearTimeout(sayT);
      sayEl.classList.remove("on");
    }
    function say(i, t) {
      const line = perches[i].closest("[data-krigla]")?.dataset.krigla;
      if (!line || rekla.has(i)) return;
      rekla.add(i);
      sayEl.textContent = line;
      const [w, h] = size(pose);
      const s = t.s || 1;
      const bw = sayEl.offsetWidth;
      const bh = sayEl.offsetHeight;
      const x = Math.max(8, Math.min(vw() - bw - 8, t.x + (w * s) / 2 - bw / 2));
      const y = t.y + h - h * s - bh - 10;
      sayEl.style.transform = `translate(${x}px,${y}px)`;
      sayEl.classList.add("on");
      clearTimeout(sayT);
      sayT = setTimeout(hush, 2600);
    }
    function land(i, quiet) {
      const el = perches[i];
      const p = el.dataset.perch;
      clearTimeout(sleepT);
      if (el === hero) {
        place(target(el));
        showHero(true);
        return;
      }
      showHero(false);
      const prva = p === "spava" ? "zijeva" : p;
      const t = target(el, prva);
      setPose(prva);
      place(t);
      if (RM.matches || quiet) {
        if (p === "spava") setPose("spava");
        return;
      }
      pop.animate([{ transform: "scale(1.22,.78)" }, { transform: "scale(.92,1.1)" }, { transform: "scale(1.03,.97)" }, { transform: "none" }], {
        duration: 460,
        easing: "ease-out",
      });
      const [w, h] = size(pose);
      const s = t.s || 1;
      dust(t.x + w / 2, t.y + h - 4 * s);
      if (el.dataset.at === "top") thud(el);
      say(i, t);
      if (p === "spava")
        sleepT = setTimeout(() => {
          if (active === perches.length - 1 && !busy) {
            setPose("spava");
            place(target(el));
          }
        }, 1300);
    }
    function hop(i) {
      const el = perches[i];
      if (RM.matches || !ready) {
        land(i);
        busy = false;
        return;
      }
      // Spori internet: dok slika leta nije stigla, velika Krigla iz heroja se ne gasi u prazno, nego putnica samo sleti.
      const trci = loadPose("trci");
      if (hero && hero.style.visibility === "" && !(trci.complete && trci.naturalWidth)) {
        land(i);
        busy = false;
        return;
      }
      busy = true;
      clearTimeout(reactT);
      hush();
      const from = { ...cur };
      if (hero && hero.style.visibility === "") {
        // polijeće iz heroja: velika Krigla postaje putnica na istom mjestu
        const t0 = target(hero);
        from.x = t0.x;
        from.y = t0.y;
        from.s = t0.s;
      }
      const t = target(el);
      const s1 = t.s || 1;
      const s0 = from.s || 1;
      // Polijeće s ruba ekrana: staro sidro je često već odskrolano, a let se mora vidjeti.
      const vTop = -root.getBoundingClientRect().top;
      const vh = window.innerHeight;
      const h0 = size(pose || "trci")[1] * s0;
      if (from.y + h0 < vTop + h0 * 0.45) from.y = vTop - h0 * 0.55;
      else if (from.y > vTop + vh - h0 * 0.45) from.y = vTop + vh - h0 * 0.45;
      setPose(el === hero ? "mase" : "trci", el !== hero && t.x < from.x - 2);
      showHero(false);
      const dx = t.x - from.x;
      const dy = t.y - from.y;
      const dist = Math.hypot(dx, dy);
      const dur = Math.min(800, Math.max(450, 340 + dist * 0.3));
      const arc = Math.min(180, 70 + Math.abs(dx) * 0.3 + Math.max(0, -dy) * 0.2);
      const N = 18;
      const kf = [{ transform: `translate(${from.x}px,${from.y}px) scale(${1.18 * s0},${0.82 * s0})`, offset: 0 }];
      for (let n = 0; n <= N; n++) {
        const s = n / N;
        const x = from.x + dx * s;
        const y = from.y + dy * s - 4 * arc * s * (1 - s);
        const k = s0 + (s1 - s0) * s;
        const rot = (dx >= 0 ? 1 : -1) * 10 * (1 - 2 * s);
        const sq = n === 0 ? [1.18, 0.82] : n < 4 ? [0.9, 1.12] : n > N - 2 ? [1.08, 0.94] : [1, 1];
        kf.push({ transform: `translate(${x}px,${y}px) rotate(${rot}deg) scale(${sq[0] * k},${sq[1] * k})`, offset: 0.12 + s * 0.88 });
      }
      const a = (leti = mv.animate(kf, { duration: dur, easing: "linear" }));
      cur = { x: t.x, y: t.y, s: s1 };
      a.onfinish = () => {
        if (dead) return;
        land(i);
        // Kratko zastane na sidru da se poza vidi, pa tek onda dalje.
        // Uvijek ponovno provjeri (pregled 7. 12.): zadnji scroll je mogao stići prije leta i Krigla bi zapela
        // jedno sidro prije footera. sync() ništa ne radi ako je već na pravom mjestu.
        dwellT = setTimeout(() => {
          busy = false;
          sync();
        }, 450);
      };
    }
    function sync() {
      const i = pick();
      if (i === active) return;
      if (busy) return;
      active = i;
      hop(i);
    }
    function react(p, ms = 1100) {
      if (busy || active < 0 || perches[active] === hero) return;
      clearTimeout(reactT);
      clearTimeout(sleepT);
      const base = perches[active].dataset.perch;
      const left = flip.classList.contains("l");
      setPose(p, left);
      if (!RM.matches)
        pop.animate([{ transform: "none" }, { transform: "translateY(-34px) scale(.94,1.08)", offset: 0.35 }, { transform: "translateY(0) scale(1.12,.9)", offset: 0.7 }, { transform: "none" }], {
          duration: 520,
          easing: "ease-out",
        });
      const t = target(perches[active], p);
      const [w, h] = size(p);
      const s = t.s || 1;
      place({ x: t.s ? t.x : clampX(t.x, w), y: t.y, s });
      reactT = setTimeout(() => {
        if (busy) return;
        const back = () => place(target(perches[active]));
        if (base === "spava") {
          setPose("zijeva");
          place(target(perches[active], "zijeva"));
          reactT = setTimeout(() => {
            setPose("spava");
            back();
          }, 900);
        } else {
          setPose(base, left);
          back();
        }
      }, ms);
    }
    function idle() {
      clearTimeout(idleT);
      idleT = setTimeout(() => {
        const b = perches[active]?.dataset.perch;
        if (!busy && perches[active] !== hero && b && !["spava", "sjedi", "viri"].includes(b)) react("sat", 1600);
      }, 7000);
    }

    // Klik na link unutar stranice: stranica skrola sama, pa Krigla ne skače po svakom naslovu usput,
    // nego jednom, kad skrolanje stane, ravno na odredište.
    let ravno = false;
    let ravnoT = 0;
    let raf = 0;
    const onScroll = () => {
      if (ravno) {
        clearTimeout(ravnoT);
        ravnoT = setTimeout(() => {
          ravno = false;
          sync();
        }, 160);
        return;
      }
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        sync();
        idle();
      });
    };
    let rafR = 0;
    const onResize = () => {
      if (rafR) return;
      rafR = requestAnimationFrame(() => {
        rafR = 0;
        readKh();
        if (active >= 0 && !busy) land(active, true);
      });
    };
    const onRM = () => {
      if (active >= 0) land(active, true);
    };
    let tapN = 0;
    const onTap = () => react(TAP[tapN++ % TAP.length]);
    const onToggle = (e) => {
      const d = e.target;
      if (d.tagName === "DETAILS" && d.open && perches[active]?.dataset.perch === "slijeze") react("palac", 1400);
    };
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (a && a.getAttribute("href").startsWith("#") && a.getAttribute("href").length > 1) {
        ravno = true;
        clearTimeout(ravnoT);
        ravnoT = setTimeout(() => {
          ravno = false;
          sync();
        }, 1500);
      }
      if (e.target.closest?.('a[href*="apps.apple.com"]')) react("slavi", 1500);
    };

    function start() {
      active = pick();
      if (perches[active] !== hero) loadPoses();
      land(active, true);
      ready = true;
      idle();
    }
    const startT = setTimeout(start, 0);
    // Poze se skidaju tek kad stranica stoji (ne smetaju LCP-u), ili čim krene skrolanje.
    let preT = 0;
    const preload = () => {
      preT = "requestIdleCallback" in window ? requestIdleCallback(loadPoses, { timeout: 2500 }) : setTimeout(loadPoses, 1500);
    };
    if (document.readyState === "complete") preload();
    else window.addEventListener("load", preload, { once: true });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    RM.addEventListener("change", onRM);
    btn.addEventListener("click", onTap);
    root.addEventListener("toggle", onToggle, true);
    root.addEventListener("click", onClick);
    document.fonts?.ready.then(() => {
      if (!dead && active >= 0 && !busy) land(active, true);
    });

    return () => {
      dead = true;
      leti?.cancel();
      clearTimeout(sayT);
      if ("cancelIdleCallback" in window) cancelIdleCallback(preT);
      clearTimeout(preT);
      clearTimeout(dwellT);
      cancelAnimationFrame(rafR);
      clearTimeout(startT);
      clearTimeout(reactT);
      clearTimeout(idleT);
      clearTimeout(sleepT);
      clearTimeout(ravnoT);
      cancelAnimationFrame(raf);
      window.removeEventListener("load", preload);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      RM.removeEventListener("change", onRM);
      btn.removeEventListener("click", onTap);
      root.removeEventListener("toggle", onToggle, true);
      root.removeEventListener("click", onClick);
      if (hero) hero.style.visibility = "";
    };
  }, []);

  return (
    <div ref={krRef} className="kr off">
      <style>{CSS}</style>
      <div className="kr-say" aria-hidden="true" />
      <div className="kr-move">
        <div className="kr-flip">
          <div className="kr-pop">
            <div className="kr-bob">
              <button type="button" tabIndex={-1} aria-hidden="true" className="kr-btn" />
            </div>
          </div>
        </div>
        <div className="kr-zz" aria-hidden="true">
          <span>z</span>
          <span>z</span>
          <span>z</span>
        </div>
      </div>
    </div>
  );
}
