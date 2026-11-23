// Scrapbook-ийн хуудаснууд:
// Тухай (дэвтэр) · Ур чадвар (тугалган хайрцаг) · Бүтээл (мөнгөн таваг)
// · Үр дүн (бичгийн машины шошго) · Холбоо барих (стикер)
import { useState } from "react";
import { certs, contact, flips, impact, me, projects, skills, stickers, strip } from "../data/profile";
import { useFx } from "../fx";
import { Device, Lace, PaperClip, Pen, Tag, TapeWord, Tray } from "./Deco";

function Heading({ script, caps }) {
  return (
    <h2 className="heading">
      <span className="script">{script}</span>
      <span className="caps">{caps}</span>
    </h2>
  );
}

/* ---------- ТУХАЙ: нээлттэй дэвтэр + фото кабины хальс ---------- */
export function About() {
  const { snap } = useFx();
  return (
    <section className="page about" id="about">
      <Lace className="lace-top" />
      <div className="binder">
        <div className="binder-page left">
          <PaperClip className="clip-l" />
          <p className="script hi">Hi,</p>
          <p className="caps im">БИ ЭНХЖИН</p>
          <p className="typewriter">{me.bio}</p>
          <Pen className="pen-about" />
        </div>
        <div className="rings" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="binder-page right">
          <p className="caps small">ГУРВАН БАРИМТ</p>
          <ul className="typewriter facts">{me.facts.map((f) => <li key={f}>{f}</li>)}</ul>
          <p className="hand">— бас үргэлж эерэг ☀️</p>
        </div>
      </div>
      <button className="photo-strip" onClick={snap} aria-label="Фото кабины хальс">
        {strip.map((s, i) => <img key={i} src={s} alt={`Энхжин ${i + 1}`} />)}
      </button>
    </section>
  );
}

/* ---------- УР ЧАДВАР: маалинган дэвсгэр + тугалган хайрцаг ---------- */
// Түвшингээс хамаарч үг гаргах
function levelWord(n) {
  if (n >= 85) return "мастер ✨";
  if (n >= 70) return "итгэлтэй 💪";
  if (n >= 60) return "дунд 🙂";
  return "сурч байна 🌱";
}

export function Skills() {
  const [active, setActive] = useState(null); // дарсан ур чадвар
  const { unlock } = useFx();
  const pick = (s) => {
    setActive(s);
    unlock("skills", "Ур чадварын хайрцаг нээлээ 🧰", "🧰");
  };
  return (
    <section className="page skills" id="skills">
      <Heading script="Skills" caps="& ГЭРЧИЛГЭЭ" />
      <div className="skills-grid">
        <ul className="certs typewriter">
          {certs.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <div className="tin">
          <div className="tin-in">
            {skills.map((s, i) => (
              <button key={s.name} className={`app ${active?.name === s.name ? "on" : ""}`} onClick={() => pick(s)}
                style={{ "--c": s.color, "--t": `${[-8, 6, -3, 10, -6, 4, -10, 7, -4, 9][i]}deg` }} aria-pressed={active?.name === s.name}>
                <b>{s.short}</b><small>{s.name}</small>
              </button>
            ))}
          </div>
          {/* Сонгосон ур чадварын түвшин — хувь + 10 зураас */}
          <div className="meter" aria-live="polite">
            {active ? (
              <div key={active.name} className="meter-in">
                <div className="meter-top">
                  <b>{active.name}</b>
                  <span className="meter-pct">{active.level}%</span>
                </div>
                <div className="dashes" role="progressbar" aria-valuenow={active.level} aria-valuemin={0} aria-valuemax={100}>
                  {Array.from({ length: 10 }, (_, i) => (
                    <i key={i} className={i < Math.round(active.level / 10) ? "fill" : ""} style={{ "--c": active.color, animationDelay: `${i * 60}ms` }} />
                  ))}
                </div>
                <p><span>{levelWord(active.level)}</span> · {active.note}</p>
              </div>
            ) : (
              <p className="meter-hint">👆 дүрс дээр дараад түвшинг нь хар</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- БҮТЭЭЛ: мөнгөн таваг дээрх төхөөрөмжүүд ---------- */
export function Work() {
  return (
    <section className="page work" id="work">
      <Heading script="Projects" caps="& БҮТЭЭЛ" />
      <div className="work-grid">
        {projects.map((p, i) => (
          <article className="work-item" key={p.id} style={{ "--t": `${[-1.5, 1, -1, 1.5, -.5][i]}deg` }}>
                        {/* Холбоос байвал таваг (зураг) дээр дарахад сайт руу шилжинэ */}
            {p.link ? (
              <a className="work-media" href={p.link} target="_blank" rel="noreferrer" aria-label={`${p.title} сайт руу орох`}>
                <Tray><Device project={p} /></Tray>
              </a>
            ) : (
              <Tray><Device project={p} /></Tray>
            )}
            <div className="work-tags">{p.tags.map((t, j) => <Tag key={t} tilt={j ? 3 : -3}>{t}</Tag>)}</div>
            <h3 className="caps">{p.title}</h3>
            <p>{p.desc}</p>
            <div className="work-links">
              {p.link
                ? <a className="work-link" href={p.link} target="_blank" rel="noreferrer">сайт үзэх ↗</a>
                : <span className="work-link soon">удахгүй</span>}
              {p.code && <a className="work-link" href={p.code} target="_blank" rel="noreferrer">код ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- ҮР ДҮН: тоонууд + Энхжиний шүүлтүүр ---------- */
export function Impact() {
  const [on, setOn] = useState([]);
  const { unlock } = useFx();
  const flip = (i) => {
    const next = on.includes(i) ? on.filter((x) => x !== i) : [...on, i];
    setOn(next);
    if (next.length === flips.length) unlock("optimist", "Optimist mode: бүгдийг эерэг болголоо", "🌈");
  };
  return (
    <section className="page impact" id="impact">
      <Heading script="Impact" caps="& ТООН ҮР ДҮН" />
      <div className="impact-grid">
        {impact.map((m, i) => (
          <div className="metric" key={m.label} style={{ "--t": `${[-2, 1.5, -1, 2, -1.5, 1][i]}deg` }}>
            <b>{m.n}</b>
            <Tag>{m.label}</Tag>
          </div>
        ))}
      </div>
      <p className="caps filter-title">ЭНХЖИНИЙ ШҮҮЛТҮҮР · ДАР</p>
      <div className="notes">
        {flips.map((f, i) => (
          <button key={i} className={`note ${on.includes(i) ? "on" : ""}`} onClick={() => flip(i)}>
            <span className="note-in">
              <span className="note-face bad">{f.bad}</span>
              <span className="note-face good">{f.good}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------- ХОЛБОО БАРИХ ---------- */
export function Contact() {
  const links = [
    { label: "Gmail", sub: contact.email, href: `mailto:${contact.email}`, c: "#ea4335" },
    { label: "Instagram", sub: contact.instagramHandle, href: contact.instagram, c: "#d62976" },
    { label: "Facebook", sub: "enhjinbattulga17", href: contact.facebook, c: "#1877f2" },
    { label: "GitHub", sub: "Enkhjineeyo", href: contact.github, c: "#24292f" },
  ];
  return (
    <section className="page contact paper" id="contact">
      <img className="contact-sticker" src={stickers.times} alt="Энхжин даллаж байна" />
      <div className="contact-body">
        <p className="contact-words">
          <TapeWord tilt={-3}>сайн уу</TapeWord>
          <TapeWord tilt={2}>гэж</TapeWord>
          <TapeWord tilt={-1}>бичээрэй</TapeWord>
        </p>
        <p className="script big-script">let's talk</p>
        <div className="socials">
          {links.map((l, i) => (
            <a key={l.label} className="social" href={l.href} target="_blank" rel="noreferrer"
               style={{ "--c": l.c, "--t": `${[-3, 2, -2, 3][i]}deg` }}>
              <b>{l.label}</b><small>{l.sub}</small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
