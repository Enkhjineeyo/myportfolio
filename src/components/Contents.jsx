// ГАРЧИГ — улаан судалтай ширээн дээрх 4 эд зүйл = 4 Энхжин.
// Аль нэгийг дарахад тухайн хувилбарын story нээгдэнэ.
import { stickers } from "../data/profile";
import { Lace, Tag } from "./Deco";

export const personas = [
  { id: "citizen", label: "Монгол Улсын иргэн Энхжин", short: "Иргэн", emoji: "🇲🇳", tag: "иргэн Энхжин" },
  { id: "student", label: "СЭЗИС-ийн оюутан Энхжин", short: "Оюутан", emoji: "🎓", tag: "СЭЗИС-ийн оюутан" },
  { id: "creative", label: "Бүтээлч Энхжин", short: "Бүтээлч", emoji: "🎨", tag: "бүтээлч Энхжин" },
  { id: "awarded", label: "Шагналтай Энхжин", short: "Шагналт", emoji: "🏆", tag: "шагналтай Энхжин" },
];

// Эд зүйл бүрийн CSS зураг
function Thing({ id }) {
  if (id === "citizen")
    return (
      <span className="obj passport">
        <i className="pp-sun" /><b>ПАСПОРТ</b><small>MONGOLIA</small>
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
  return (
    <section className="contents" id="contents" aria-label="Гарчиг">
      <h2 className="contents-title">
        <span className="script">Contents</span>
        <span className="caps">4 ЭНХЖИН · ДАРААД ҮЗ</span>
      </h2>
      <div className="table">
        <div className="doily"><Lace className="doily-lace" /></div>
        {personas.map((p, i) => (
          <button key={p.id} className={`thing t${i}`} onClick={() => onOpen(p.id)} aria-label={p.label}>
            <Thing id={p.id} />
            <Tag tilt={[-4, 3, -2, 4][i]}>{seen.includes(p.id) ? "✓ " : ""}{p.tag}</Tag>
          </button>
        ))}
      </div>
    </section>
  );
}
