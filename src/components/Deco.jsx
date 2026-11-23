// Scrapbook-ийн жижиг "эд зүйлс" — бүгд CSS/SVG-ээр гараар зурсан (гадны зураггүй)
import { useLang } from "../i18n";

// Бичгийн машинаар бичсэн цаасан шошго
export function Tag({ children, tilt = 0, className = "" }) {
  return <span className={`tag ${className}`} style={{ "--t": `${tilt}deg` }}>{children}</span>;
}

// Цаасан туузан дээрх үг ("make" / "portfolio" шиг)
export function TapeWord({ children, tilt = 0 }) {
  return <span className="tape-word" style={{ "--t": `${tilt}deg` }}>{children}</span>;
}

// Нэхсэн торон хүрээ — SVG давталт (scallop + нүх)
export function Lace({ className = "" }) {
  return (
    <svg className={`lace ${className}`} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id="lace-p" width="28" height="22" patternUnits="userSpaceOnUse">
          <path d="M0 22 Q7 6 14 22 Q21 6 28 22" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="14" cy="9" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="0" cy="4" r="1.4" fill="currentColor" />
          <circle cx="28" cy="4" r="1.4" fill="currentColor" />
          <path d="M3 18 L11 18 M17 18 L25 18" stroke="currentColor" strokeWidth=".8" strokeDasharray="1.5 1.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#lace-p)" />
    </svg>
  );
}

export function PaperClip({ className = "" }) {
  return (
    <svg className={`clip ${className}`} viewBox="0 0 40 110" aria-hidden="true">
      <path d="M12 30 V88 a10 10 0 0 0 20 0 V18 a14 14 0 0 0 -28 0 V80" fill="none" stroke="url(#clip-g)" strokeWidth="5" strokeLinecap="round" />
      <defs>
        <linearGradient id="clip-g" x1="0" x2="1">
          <stop offset="0" stopColor="#8d8d93" /><stop offset=".45" stopColor="#f4f4f6" /><stop offset="1" stopColor="#9a9aa1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Pen({ className = "" }) {
  return <span className={`pen ${className}`} aria-hidden="true"><i /></span>;
}

// Мөнгөн таваг — бүтээлүүдийг дээр нь тавина
export function Tray({ children }) {
  return (
    <div className="tray">
      <div className="tray-rim" aria-hidden="true" />
      <div className="tray-in">{children}</div>
    </div>
  );
}

// Утас / зөөврийн компьютерийн хүрээ. Дэлгэц дээр скриншот эсвэл автомат "дэлгэц"
export function Device({ project }) {
  const { t } = useLang();
  const title = t(project.title);
  const screen = project.image ? (
    <img src={project.image} alt={`${title} screenshot`} loading="lazy" />
  ) : (
    <div className="screen-art" style={{ "--c": project.color }}>
      <span className="screen-emoji">{project.emoji}</span>
      <b>{title}</b>
    </div>
  );
  return project.device === "laptop" ? (
    <div className="laptop"><div className="laptop-screen">{screen}</div><div className="laptop-base" /></div>
  ) : (
    <div className="phone"><span className="notch" />{screen}</div>
  );
}
