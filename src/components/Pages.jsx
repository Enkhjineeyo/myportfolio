// Scrapbook-ийн хуудаснууд:
// Тухай (дэвтэр) · Ур чадвар (тугалган хайрцаг) · Бүтээл (мөнгөн таваг)
// · Үр дүн (бичгийн машины шошго) · Холбоо барих (стикер)
// Бүх текст t(...)-ээр дамжиж сонгосон хэлээр (MN/EN) гарна.
import { useState } from "react";
import { certs, contact, flips, impact, me, projects, skills, stickers, strip, ui } from "../data/profile";
import { useFx } from "../fx";
import { useLang } from "../i18n";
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
  const { t } = useLang();
  return (
    <section className="page about" id="about">
      <Lace className="lace-top" />
      <div className="binder">
        <div className="binder-page left">
          <PaperClip className="clip-l" />
          <p className="script hi">Hi,</p>
          <p className="caps im">{t(ui.imCaps)}</p>
          <p className="typewriter">{t(me.bio)}</p>
          <Pen className="pen-about" />
        </div>
        <div className="rings" aria-hidden="true"><i /><i /><i /><i /></div>
        <div className="binder-page right">
          <p className="caps small">{t(ui.threeFacts)}</p>
          <ul className="typewriter facts">{me.facts.map((f, i) => <li key={i}>{t(f)}</li>)}</ul>
          <p className="hand">{t(ui.alwaysPositive)}</p>
        </div>
      </div>
      <button className="photo-strip" onClick={snap} aria-label="Photo booth">
        {strip.map((s, i) => <img key={i} src={s} alt={`Enkhjin ${i + 1}`} />)}
      </button>
    </section>
  );
}

/* ---------- УР ЧАДВАР: маалинган дэвсгэр + тугалган хайрцаг ---------- */
export function Skills() {
  const [active, setActive] = useState(null); // дарсан ур чадвар
  const { unlock } = useFx();
  const { t } = useLang();

  // Түвшингээс хамаарч үг гаргах (мастер / итгэлтэй / дунд / сурч байна)
  const levelWord = (n) => {
    const words = t(ui.levels);
    if (n >= 85) return words[0];
    if (n >= 70) return words[1];
    if (n >= 60) return words[2];
    return words[3];
  };

  const pick = (s) => {
    setActive(s);
    unlock("skills", t({ mn: "Ур чадварын хайрцаг нээлээ 🧰", en: "Opened the skills tin 🧰" }), "🧰");
  };

  return (
    <section className="page skills" id="skills">
      <Heading script="Skills" caps={t(ui.skillsCaps)} />
      <div className="skills-grid">
        <ul className="certs typewriter">
          {certs.map((c, i) => <li key={i}>{t(c)}</li>)}
        </ul>
        <div className="tin">
          <div className="tin-in">
            {skills.map((s, i) => (
              <button key={s.name} className={`app ${active?.name === s.name ? "on" : ""}`} onClick={() => pick(s)}
                style={{ "--c": s.color, "--t": `${[-8, 6, -3, 10, -6, 4, -10, 7, -4, 9][i % 10]}deg` }} aria-pressed={active?.name === s.name}>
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
                <p><span>{levelWord(active.level)}</span> · {t(active.note)}</p>
              </div>
            ) : (
              <p className="meter-hint">{t(ui.meterHint)}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- БҮТЭЭЛ: мөнгөн таваг дээрх төхөөрөмжүүд ---------- */
export function Work() {
  const { t } = useLang();
  return (
    <section className="page work" id="work">
      <Heading script="Projects" caps={t(ui.workCaps)} />
      <div className="work-grid">
        {projects.map((p, i) => (
          <article className="work-item" key={p.id} style={{ "--t": `${[-1.5, 1, -1, 1.5, -.5][i % 5]}deg` }}>
            {/* Холбоос байвал таваг (зураг) дээр дарахад сайт руу шилжинэ */}
            {p.link ? (
              <a className="work-media" href={p.link} target="_blank" rel="noreferrer" aria-label={t(p.title)}>
                <Tray><Device project={p} /></Tray>
              </a>
            ) : (
              <Tray><Device project={p} /></Tray>
            )}
            <div className="work-tags">{p.tags.map((tag, j) => <Tag key={j} tilt={j ? 3 : -3}>{t(tag)}</Tag>)}</div>
            <h3 className="caps">{t(p.title)}</h3>
            <p>{t(p.desc)}</p>
            <div className="work-links">
              {p.link
                ? <a className="work-link" href={p.link} target="_blank" rel="noreferrer">{t(p.linkLabel || ui.viewSite)} ↗</a>
                : <span className="work-link soon">{t(ui.soon)}</span>}
              {p.code && <a className="work-link" href={p.code} target="_blank" rel="noreferrer">{t(ui.code)} ↗</a>}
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
  const { t } = useLang();
  const flip = (i) => {
    const next = on.includes(i) ? on.filter((x) => x !== i) : [...on, i];
    setOn(next);
    if (next.length === flips.length) unlock("optimist", t({ mn: "Optimist mode: бүгдийг эерэг болголоо", en: "Optimist mode: everything flipped positive" }), "🌈");
  };
  return (
    <section className="page impact" id="impact">
      <Heading script="Impact" caps={t(ui.impactCaps)} />
      <div className="impact-grid">
        {impact.map((m, i) => (
          <div className="metric" key={i} style={{ "--t": `${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg` }}>
            <b>{t(m.n)}</b>
            <Tag>{t(m.label)}</Tag>
          </div>
        ))}
      </div>
      <p className="caps filter-title">{t(ui.filterTitle)}</p>
      <div className="notes">
        {flips.map((f, i) => (
          <button key={i} className={`note ${on.includes(i) ? "on" : ""}`} onClick={() => flip(i)}>
            <span className="note-in">
              <span className="note-face bad">{t(f.bad)}</span>
              <span className="note-face good">{t(f.good)}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------- ХОЛБОО БАРИХ ---------- */
export function Contact() {
  const { t } = useLang();
  const links = [
    { label: "Gmail", sub: contact.email, href: `mailto:${contact.email}`, c: "#ea4335" },
    { label: "Instagram", sub: contact.instagramHandle, href: contact.instagram, c: "#d62976" },
    { label: "Facebook", sub: "enhjinbattulga17", href: contact.facebook, c: "#1877f2" },
    { label: "GitHub", sub: "Enkhjineeyo", href: contact.github, c: "#24292f" },
    { label: "CV ⬇", sub: t(ui.cvSub), href: contact.cv, c: "#b3126f", download: true },
  ];
  return (
    <section className="page contact paper" id="contact">
      <img className="contact-sticker" src={stickers.times} alt="Enkhjin waving" />
      <div className="contact-body">
        <p className="contact-words">
          {t(ui.sayHi).map((w, i) => <TapeWord key={w} tilt={[-3, 2, -1][i]}>{w}</TapeWord>)}
        </p>
        <p className="script big-script">let's talk</p>
        <div className="socials">
          {links.map((l, i) => (
            <a key={l.label} className={`social ${l.download ? "social-cv" : ""}`} href={l.href}
               {...(l.download ? { download: true } : { target: "_blank", rel: "noreferrer" })}
               style={{ "--c": l.c, "--t": `${[-3, 2, -2, 3, -1][i]}deg` }}>
              <b>{l.label}</b><small>{l.sub}</small>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
