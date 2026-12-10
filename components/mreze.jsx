// Ikone mreža, nacrtane u istoj liniji (2 px, zaobljeni krajevi) da stoje zajedno.
export function MrezaIkona({ id, size = 20 }) {
  const p = { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (id === "instagram")
    return (
      <svg {...p}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
      </svg>
    );
  if (id === "tiktok")
    return (
      <svg {...p}>
        <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
        <path d="M14 3c.4 2.6 2.2 4.4 5 4.7" />
      </svg>
    );
  if (id === "youtube")
    return (
      <svg {...p}>
        <rect x="2.5" y="5" width="19" height="14" rx="4" />
        <path d="M10.2 9.2v5.6l4.8-2.8z" fill="currentColor" />
      </svg>
    );
  if (id === "facebook")
    return (
      <svg {...p}>
        <path d="M14.5 21v-7.5H17l.5-3h-3V8.8c0-.9.4-1.5 1.6-1.5h1.5V4.6c-.6-.1-1.4-.2-2.3-.2-2.4 0-3.8 1.4-3.8 3.9v2.2H9v3h2.5V21" />
      </svg>
    );
  return null;
}

// Znak mreže u bojama brenda (Petar 7. 12.: „social ikone u bojama brendova“), za izbornik.
// Instagram: pločica s Instagramovim prijelazom; TikTok: crna pločica, nota s cijan/crvenim pomakom kao njihov znak.
export function MrezaZnak({ id, size = 52 }) {
  const ikona = Math.round(size * 0.5);
  if (id === "instagram")
    return (
      <span
        aria-hidden="true"
        className="grid place-items-center rounded-[30%] text-white"
        style={{ width: size, height: size, background: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)" }}
      >
        <MrezaIkona id="instagram" size={ikona} />
      </span>
    );
  if (id === "tiktok")
    return (
      <span aria-hidden="true" className="relative grid place-items-center rounded-[30%] border border-[#27272a] bg-black" style={{ width: size, height: size }}>
        <span className="absolute text-[#25F4EE]" style={{ translate: "-1.5px -1.5px" }}>
          <MrezaIkona id="tiktok" size={ikona} />
        </span>
        <span className="absolute text-[#FE2C55]" style={{ translate: "1.5px 1.5px" }}>
          <MrezaIkona id="tiktok" size={ikona} />
        </span>
        <span className="relative text-white">
          <MrezaIkona id="tiktok" size={ikona} />
        </span>
      </span>
    );
  if (id === "youtube")
    return (
      <span aria-hidden="true" className="grid place-items-center rounded-[30%] bg-[#FF0000] text-white" style={{ width: size, height: size }}>
        <MrezaIkona id="youtube" size={ikona} />
      </span>
    );
  return null;
}
