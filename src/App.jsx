import { useEffect, useState } from "react";
import Cover from "./components/Cover";
import Contents, { personas } from "./components/Contents";
import { About, Contact, Impact, Skills, Work } from "./components/Pages";
import Stories from "./components/Stories";
import { FxProvider, store, useFx } from "./fx";
import { LangProvider, useLang } from "./i18n";
import { contact, ui } from "./data/profile";

function Site() {
  const { shots, snap, unlock, sound, setSound } = useFx();
  const { lang, setLang, t } = useLang();
  // Өдөр / шөнө горим: шөнө дэвтэр бараан цаастай болно
  const [night, setNight] = useState(() => store.get("night", false));
  const [openPersona, setOpenPersona] = useState(null);
  const [seen, setSeen] = useState(() => store.get("seen", []));
  const [rain, setRain] = useState(null);

  useEffect(() => {
    document.documentElement.dataset.theme = night ? "night" : "day";
    store.set("night", night);
  }, [night]);

  // Story нээх + "үзсэн" тэмдэглэх + achievement
  const open = (id) => {
    setOpenPersona(id);
    if (!seen.includes(id)) {
      const next = [...seen, id];
      setSeen(next);
      store.set("seen", next);
      if (next.length === 1) unlock("hello", t({ mn: "Энхжинтэй танилцлаа 👋", en: "You met Enkhjin 👋" }), "🤝");
      if (next.length === personas.length) unlock("all", t({ mn: "100% Энхжин — 4 хувилбарыг бүгдийг үзлээ", en: "100% Enkhjin — you saw all 4 versions" }), "💯");
    }
  };

  // EASTER EGG: гар дээр "cheese" гэж бичвэл стикер бороо орно
  useEffect(() => {
    let typed = "";
    const onKey = (e) => {
      typed = (typed + e.key.toLowerCase()).slice(-6);
      if (typed.endsWith("cheese")) {
        snap();
        setRain(Array.from({ length: 36 }, (_, i) => ({
          left: Math.random() * 100, delay: Math.random() * 1.5, size: 20 + Math.random() * 24,
          emoji: ["📸", "🎀", "✨", "☀️", "💗", "🧀"][i % 6],
        })));
        setTimeout(() => setRain(null), 3500);
        unlock("cheese", t({ mn: "Say cheese! Нууц код олсон 🧀", en: "Say cheese! You found the secret code 🧀" }), "🧀");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [snap, unlock, t]);

  // EASTER EGG 2: логог 5 удаа дарах
  const [logoClicks, setLogoClicks] = useState(0);
  const onLogo = () => {
    const n = logoClicks + 1;
    setLogoClicks(n);
    if (n === 5) unlock("logo", t({ mn: "Behind the scenes: 1000 удаа refresh хийсэн 😅", en: "Behind the scenes: refreshed 1000 times 😅" }), "🎬");
  };

  return (
    <>
      <nav className="nav">
        <button className="logo" onClick={onLogo} aria-label="Logo"><span>E</span>nkhjin</button>
        <div className="nav-links">
          <a href="#about">{t(ui.nav.about)}</a>
          <a href="#skills">{t(ui.nav.skills)}</a>
          <a href="#work">{t(ui.nav.work)}</a>
          <a href="#contact">{t(ui.nav.contact)}</a>
        </div>
        <div className="nav-tools">
          <span className="shots" title="📸">📸 {shots}</span>
          <a className="nav-cv" href={contact.cv} download aria-label={t(ui.cv)}>⬇ CV</a>
          {/* Хэл солих товч: MN ⇄ EN */}
          <button className="lang-btn" onClick={() => setLang(lang === "mn" ? "en" : "mn")} aria-label="Language / Хэл">
            {lang === "mn" ? "EN" : "MN"}
          </button>
          <button onClick={() => setSound(!sound)} aria-label="Sound">{sound ? "🔊" : "🔇"}</button>
          <button onClick={() => setNight(!night)} aria-label="Day / night">{night ? "🌙" : "☀️"}</button>
        </div>
      </nav>

      <main>
        <Cover />
        <Contents onOpen={open} seen={seen} />
        <About />
        <Skills />
        <Work />
        <Impact />
        <Contact />
      </main>

      <footer className="footer">
        <p className="script">xoxo, Enkhjin</p>
      </footer>

      {/* key солигдоход Stories шинээр эхэлнэ (slide 0-оос) */}
      {openPersona && <Stories key={openPersona} personaId={openPersona} onClose={() => setOpenPersona(null)} onSwitch={open} />}

      {rain && (
        <div className="rain" aria-hidden="true">
          {rain.map((d, i) => (
            <span key={i} style={{ left: `${d.left}%`, animationDelay: `${d.delay}s`, fontSize: `${d.size}px` }}>{d.emoji}</span>
          ))}
        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <FxProvider>
        <Site />
      </FxProvider>
    </LangProvider>
  );
}
