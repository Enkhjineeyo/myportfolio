// Instagram story шиг харагдац — 4 Энхжин бүр хэдэн "slide"-тай.
// Баруун тал дарвал дараах, зүүн тал өмнөх, 7 секунд тутамд автомат, Esc = хаах.
import { useCallback, useEffect, useState } from "react";
import { awards, contact, me, projects, stickers, studentLife } from "../data/profile";
import { useLang } from "../i18n";
import { personas } from "./Contents";
import { Device, Tag } from "./Deco";

const DURATION = 7000;

// Төрсөн огнооноос нас бодох
function age(birthDate) {
  if (!birthDate) return null;
  const b = new Date(birthDate);
  const now = new Date();
  let a = now.getFullYear() - b.getFullYear();
  if (now.getMonth() < b.getMonth() || (now.getMonth() === b.getMonth() && now.getDate() < b.getDate())) a--;
  return a;
}

// Persona бүрийн slide-ууд. t = орчуулах функц
const slideMap = {
  citizen: (t) => [
    <div key="id" className="s-center">
      <p className="s-kicker">{t({ mn: "иргэний үнэмлэх · fun хувилбар", en: "ID card · fun edition" })}</p>
      <div className="id-card">
        <div className="id-head">{t({ mn: "МОНГОЛ УЛС", en: "MONGOLIA" })} <span>{t({ mn: "ИРГЭНИЙ ҮНЭМЛЭХ", en: "IDENTITY CARD" })}</span></div>
        <div className="id-body">
          <img src={stickers.cv} alt="Enkhjin" />
          <dl>
            <dt>{t({ mn: "Овог", en: "Surname" })}</dt><dd>{t(me.lastName)}</dd>
            <dt>{t({ mn: "Нэр", en: "Given name" })}</dt><dd>{t(me.firstName)}</dd>
            <dt>{t({ mn: "Нас", en: "Age" })}</dt><dd>{age(me.birthDate) ?? t({ mn: "нууц 🤫", en: "secret 🤫" })}</dd>
            <dt>{t({ mn: "Хот", en: "City" })}</dt><dd>{t(me.city)}</dd>
          </dl>
        </div>
        <p className="id-sign">Enkhjin</p>
      </div>
    </div>,
    <div key="hobby" className="s-center">
      <img className="s-sticker" src={stickers.night} alt="" />
      <p className="s-big">{t({ mn: "Хүмүүс дурсамжаа санадаг. Би ", en: "People remember moments. I " })}<u>{t({ mn: "архивладаг", en: "archive them" })}</u>.</p>
      <div className="s-tags">{me.facts.map((f, i) => <Tag key={i} tilt={i % 2 ? 2 : -2}>{t(f)}</Tag>)}</div>
    </div>,
  ],
  student: (t) => [
    <div key="card" className="s-center">
      <p className="s-kicker">{t({ mn: "оюутны үнэмлэх", en: "student card" })}</p>
      <div className="student-card">
        <div className="sc-top">{t({ mn: "UFE · СЭЗИС", en: "UFE" })} <span>STUDENT</span></div>
        <div className="sc-body">
          <img src={stickers.cv} alt="Enkhjin" />
          <div><b>{t(me.lastName)} {t(me.firstName)}</b><p>{t(studentLife.major)}</p><p>{t(studentLife.years)}</p></div>
        </div>
        <div className="barcode" aria-hidden="true" />
      </div>
      <p className="s-note">{t({ mn: "өмнө нь: ", en: "before: " })}{t(studentLife.highschool)}</p>
    </div>,
    <div key="roles" className="s-list">
      <p className="s-kicker">{t({ mn: "сургууль дээрх ажлууд", en: "roles at university" })}</p>
      {studentLife.roles.map((r, i) => (
        <div className="s-row" key={i}><Tag>{r.time}</Tag><b>{t(r.title)}</b></div>
      ))}
      <p className="s-kicker" style={{ marginTop: 20 }}>{t({ mn: "хичээлүүд", en: "courses" })}</p>
      <div className="s-tags">{studentLife.courses.map((c, i) => <Tag key={i}>{t(c)}</Tag>)}</div>
    </div>,
  ],
  creative: (t) =>
    projects.slice(0, 4).map((p) => (
      <div key={p.id} className="s-center s-project">
        <p className="s-kicker">{t({ mn: "бүтээл", en: "project" })}</p>
        <Device project={p} />
        <p className="s-big">{t(p.title)}</p>
        <p>{t(p.desc)}</p>
        {p.link && <a className="s-link" href={p.link} target="_blank" rel="noreferrer">{t(p.linkLabel || { mn: "сайт үзэх", en: "view site" })} ↗</a>}
      </div>
    )),
  awarded: (t) => [
    <div key="podium" className="s-center">
      <p className="s-kicker">{t({ mn: "шагналтай Энхжин", en: "award-winning Enkhjin" })}</p>
      <div className="podium"><div className="pod p2">🥉<small>2025</small></div><div className="pod p1">🥇<small>2026</small></div><div className="pod p3">🎓</div></div>
      <p className="s-big">{t({ mn: "3-р байр → 1-р байр. Character development 💅", en: "3rd place → 1st place. Character development 💅" })}</p>
    </div>,
    <div key="list" className="s-list">
      <p className="s-kicker">{t({ mn: "шагнал, тэтгэлэг", en: "awards & scholarships" })}</p>
      {awards.map((a, i) => (
        <div className="s-row" key={i}><span className="s-icon">{a.icon}</span><b>{t(a.title)}</b><Tag>{t(a.note)}</Tag></div>
      ))}
      <p className="s-note">{contact.email}</p>
    </div>,
  ],
};

export default function Stories({ personaId, onClose, onSwitch }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const { t } = useLang();
  const slides = slideMap[personaId](t);
  const persona = personas.find((p) => p.id === personaId);
  const pIndex = personas.findIndex((p) => p.id === personaId);

  const next = useCallback(() => {
    if (index < slides.length - 1) setIndex(index + 1);
    else if (pIndex < personas.length - 1) onSwitch(personas[pIndex + 1].id);
    else onClose();
  }, [index, slides.length, pIndex, onSwitch, onClose]);

  const prev = useCallback(() => {
    if (index > 0) setIndex(index - 1);
    else if (pIndex > 0) onSwitch(personas[pIndex - 1].id);
  }, [index, pIndex, onSwitch]);

  // автомат шилжилт
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(next, DURATION);
    return () => clearTimeout(timer);
  }, [index, paused, next]);

  // гарын товч + ар талын scroll түгжих
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [next, prev, onClose]);

  return (
    <div className="stories" role="dialog" aria-modal="true" aria-label={t(persona.label)}>
      <div className={`story st-${personaId}`} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)}>
        <div className="bars">
          {slides.map((_, i) => (
            <span key={i} className="bar">
              <i className={i < index ? "done" : i === index ? (paused ? "run paused" : "run") : ""}
                 style={{ animationDuration: `${DURATION}ms` }} key={`${personaId}-${index}-${i}`} />
            </span>
          ))}
        </div>
        <div className="story-head">
          <img src={stickers.cv} alt="" />
          <b>{t(persona.label)}</b>
          <button className="story-x" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="story-content" key={`${personaId}-${index}`}>{slides[index]}</div>
        <button className="tap left" onClick={prev} aria-label="Previous" />
        <button className="tap right" onClick={next} aria-label="Next" />
        <div className="story-foot">
          {personas.map((p) => (
            <button key={p.id} className={p.id === personaId ? "on" : ""} onClick={() => onSwitch(p.id)}>{p.emoji} {t(p.short)}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
