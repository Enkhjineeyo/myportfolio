// ГАРЧИГ — улаан судалтай ширээн дээрх 4 эд зүйл = 4 Энхжин.
// Аль нэгийг дарахад тухайн хувилбарын story нээгдэнэ.
import { stickers, ui } from "../data/profile";
import { useLang } from "../i18n";
import { Lace, Tag } from "./Deco";

export const personas = [
  { id: "citizen", emoji: "🇲🇳",
    label: { mn: "Монгол Улсын иргэн Энхжин", en: "Enkhjin, citizen of Mongolia" }, short: { mn: "Иргэн", en: "Citizen" }, tag: { mn: "иргэн Энхжин", en: "citizen Enkhjin" } },
  { id: "student", emoji: "🎓",
    label: { mn: "СЭЗИС-ийн оюутан Энхжин", en: "Enkhjin, UFE student" }, short: { mn: "Оюутан", en: "Student" }, tag: { mn: "СЭЗИС-ийн оюутан", en: "UFE student" } },
  { id: "creative", emoji: "🎨",
    label: { mn: "Бүтээлч Энхжин", en: "Creative Enkhjin" }, short: { mn: "Бүтээлч", en: "Creative" }, tag: { mn: "бүтээлч Энхжин", en: "creative Enkhjin" } },
  { id: "awarded", emoji: "🏆",
    label: { mn: "Шагналтай Энхжин", en: "Award-winning Enkhjin" }, short: { mn: "Шагналт", en: "Awards" }, tag: { mn: "шагналтай Энхжин", en: "award-winning Enkhjin" } },
];

// Эд зүйл бүрийн CSS зураг
function Thing({ id }) {
  const { t } = useLang();
  if (id === "citizen")
    return (
      <span className="obj passport">
        <i className="pp-sun" /><b>{t({ mn: "ПАСПОРТ", en: "PASSPORT" })}</b><small>MONGOLIA</small>
      </span>
    );
  if (id === "student")
    return (
      <span className="obj idcard">
        <span className="idcard-top">UFE · STUDENT</span>
        <img src={stickers.cv} alt="" />
        <span className="idcard-lines"><i /><i /><i /></span>
      </span>
    );
  if (id === "creative") return <span className="obj cd"><i /></span>;
  return (
    <span className="obj medal">
      <span className="ribbon" /><span className="coin">1</span>
    </span>
  );
}

export default function Contents({ onOpen, seen }) {
  const { t } = useLang();
  return (
    <section className="contents" id="contents" aria-label="Гарчиг">
      <h2 className="contents-title">
        <span className="script">Contents</span>
        <span className="caps">{t(ui.contentsCaps)}</span>
      </h2>
      <div className="table">
        <div className="doily"><Lace className="doily-lace" /></div>
        {personas.map((p, i) => (
          <button key={p.id} className={`thing t${i}`} onClick={() => onOpen(p.id)} aria-label={t(p.label)}>
            <Thing id={p.id} />
            <Tag tilt={[-4, 3, -2, 4][i]}>{seen.includes(p.id) ? "✓ " : ""}{t(p.tag)}</Tag>
          </button>
        ))}
      </div>
    </section>
  );
}
