// Generički mobitel u CSS-u. Namjerno nije iPhone: Appleove marketinške smjernice
// zabranjuju 3D prikaz ili simulaciju njihovih uređaja.
export function Phone({ width = 200, className = "", style, children }) {
  return (
    <div className={`phone ${className}`} style={{ "--w": typeof width === "number" ? `${width}px` : width, ...style }}>
      <div className="phone-screen">{children}</div>
      <div className="phone-glare" />
    </div>
  );
}
