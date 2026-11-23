// Instagram story шиг харагдац — 4 Энхжин бүр хэдэн "slide"-тай.
// Баруун тал дарвал дараах, зүүн тал өмнөх, 7 секунд тутамд автомат, Esc = хаах.
import { useCallback, useEffect, useState } from "react";
import { awards, contact, me, projects, stickers, studentLife } from "../data/profile";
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

const slideMap = {
  citizen: () => [
    <div key="id" className="s-center">
      <p className="s-kicker">иргэний үнэмлэх · fun хувилбар</p>
      <div className="id-card">
        <div className="id-head">МОНГОЛ УЛС <span>ИРГЭНИЙ ҮНЭМЛЭХ</span></div>
        <div className="id-body">
          <img src={stickers.cv} alt="Энхжин" />
          <dl>
            <dt>Овог</dt><dd>{me.lastName}</dd>
            <dt>Нэр</dt><dd>{me.firstName}</dd>
            <dt>Нас</dt><dd>{age(me.birthDate) ?? "нууц 🤫"}</dd>
            <dt>Хот</dt><dd>{me.city}</dd>
          </dl>
        </div>
        <p className="id-sign">Enkhjin</p>
      </div>
    </div>,
    <div key="hobby" className="s-center">
      <img className="s-sticker" src={stickers.night} alt="" />
      <p className="s-big">Хүмүүс дурсамжаа санадаг. Би <u>архивладаг</u>.</p>
      <div className="s-tags">{me.facts.map((f, i) => <Tag key={f} tilt={i % 2 ? 2 : -2}>{f}</Tag>)}</div>
    </div>,
  ],
  student: () => [
    <div key="card" className="s-center">
      <p className="s-kicker">оюутны үнэмлэх</p>
      <div className="student-card">
        <div className="sc-top">UFE · СЭЗИС <span>STUDENT</span></div>
        <div className="sc-body">
          <img src={stickers.cv} alt="Энхжин" />
          <div><b>{me.lastName} {me.firstName}</b><p>{studentLife.major}</p><p>{studentLife.years}</p></div>
        </div>
        <div className="barcode" aria-hidden="true" />
      </div>
      <p className="s-note">өмнө нь: {studentLife.highschool}</p>
    </div>,
    <div key="roles" className="s-list">
      <p className="s-kicker">сургууль дээрх ажлууд</p>
      {studentLife.roles.map((r) => (
        <div className="s-row" key={r.title}><Tag>{r.time}</Tag><b>{r.title}</b></div>
      ))}
      <p className="s-kicker" style={{ marginTop: 20 }}>хичээлүүд</p>
      <div className="s-tags">{studentLife.courses.map((c) => <Tag key={c}>{c}</Tag>)}</div>
    </div>,
  ],
  creative: () =>
    projects.slice(0, 4).map((p) => (
      <div key={p.id} className="s-center s-project">
        <p className="s-kicker">бүтээл</p>
        <Device project={p} />
        <p className="s-big">{p.title}</p>
        <p>{p.desc}</p>
        {p.link && <a className="s-link" href={p.link} target="_blank" rel="noreferrer">үзэх ↗</a>}
      </div>
    )),
  awarded: () => [
    <div key="podium" className="s-center">
      <p className="s-kicker">шагналтай Энхжин</p>
      <div className="podium"><div className="pod p2">🥉<small>2025</small></div><div className="pod p1">🥇<small>2026</small></div><div className="pod p3">🎓</div></div>
      <p className="s-big">3-р байр → 1-р байр. Character development 💅</p>
    </div>,
    <div key="list" className="s-list">
      <p className="s-kicker">шагнал, тэтгэлэг</p>
      {awards.map((a) => (
        <div className="s-row" key={a.title + a.note}><span className="s-icon">{a.icon}</span><b>{a.title}</b><Tag>{a.note}</Tag></div>
      ))}
      <p className="s-note">{contact.email}</p>
    </div>,
  ],
};

export default function Stories({ personaId, onClose, onSwitch }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slides = slideMap[personaId]();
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
    const t = setTimeout(next, DURATION);
    return () => clearTimeout(t);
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
    <div className="stories" role="dialog" aria-modal="true" aria-label={persona.label}>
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
          <b>{persona.label}</b>
          <button className="story-x" onClick={onClose} aria-label="Хаах">✕</button>
        </div>
        <div className="story-content" key={`${personaId}-${index}`}>{slides[index]}</div>
        <button className="tap left" onClick={prev} aria-label="Өмнөх" />
        <button className="tap right" onClick={next} aria-label="Дараах" />
        <div className="story-foot">
          {personas.map((p) => (
            <button key={p.id} className={p.id === personaId ? "on" : ""} onClick={() => onSwitch(p.id)}>{p.emoji} {p.short}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
