import { useEffect, useState } from "react";
import Cover from "./components/Cover";
import Contents, { personas } from "./components/Contents";
import { About, Contact, Impact, Skills, Work } from "./components/Pages";
import Stories from "./components/Stories";
import { FxProvider, store, useFx } from "./fx";
import { me } from "./data/profile";

function Site() {
  const { shots, snap, unlock, sound, setSound } = useFx();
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
      if (next.length === 1) unlock("hello", "Энхжинтэй танилцлаа 👋", "🤝");
      if (next.length === personas.length) unlock("all", "100% Энхжин — 4 хувилбарыг бүгдийг үзлээ", "💯");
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
        unlock("cheese", "Say cheese! Нууц код олсон 🧀", "🧀");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [snap, unlock]);

  // EASTER EGG 2: логог 5 удаа дарах
  const [logoClicks, setLogoClicks] = useState(0);
  const onLogo = () => {
    const n = logoClicks + 1;
    setLogoClicks(n);
    if (n === 5) unlock("logo", "Behind the scenes: 1000 удаа refresh хийсэн 😅", "🎬");
  };

  return (
    <>
      <nav className="nav">
        <button className="logo" onClick={onLogo} aria-label="Лого"><span>E</span>nkhjin</button>
        <div className="nav-links">
          <a href="#about">тухай</a>
          <a href="#skills">чадвар</a>
          <a href="#work">бүтээл</a>
          <a href="#contact">холбоо</a>
        </div>
        <div className="nav-tools">
          <span className="shots" title="Энэ сайт дээр авсан зураг">📸 {shots}</span>
          <button onClick={() => setSound(!sound)} aria-label="Дуу асаах/унтраах">{sound ? "🔊" : "🔇"}</button>
          <button onClick={() => setNight(!night)} aria-label="Өдөр/шөнө горим">{night ? "🌙" : "☀️"}</button>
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
        <p>© {me.lastName} {me.firstName} · React + Vite · гараар хийсэн scrapbook</p>
        <p className="hint">psst… гар дээр <kbd>cheese</kbd> гэж бич 🤫</p>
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
    <FxProvider>
      <Site />
    </FxProvider>
  );
}
