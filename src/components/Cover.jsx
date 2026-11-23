// НҮҮР ХУУДАС — цэгэн торон, үрчийсэн цаасан дээрх коллаж.
// Нэр (script), чиглэл, нэг өгүүлбэр (цаасан туузууд), том толгойтой стикерүүд.
import { contact, me, stickers, ui } from "../data/profile";
import { useFx } from "../fx";
import { useLang } from "../i18n";
import { TapeWord } from "./Deco";

export default function Cover() {
  const { snap } = useFx();
  const { t } = useLang();
  const [roleA, roleB] = t(ui.role);
  return (
    <header className="cover paper" id="top">
      {/* Хажуугийн жижиг том толгойтой стикер */}
      <button className="cover-side" onClick={snap} aria-label="📸">
        <img src={stickers.bigRed} alt="Enkhjin in a red sweater" />
      </button>
      <span className="pixel-hi">HELLO, I'M</span>

      <h1 className="cover-name">
        <span className="sr-only">{t(me.lastName)} {t(me.firstName)}</span>
        <span className="script" aria-hidden="true">{me.latin}</span>
      </h1>

      <p className="cover-role">
        <span>{roleA}</span>
        <span>{roleB}</span>
      </p>

      <button className="cover-sticker" onClick={snap} aria-label="📸">
        <img src={stickers.bigSuit} alt={`${t(me.lastName)} ${t(me.firstName)}`} />
      </button>

      <p className="cover-sentence">
        {t(me.sentence).map((w, i) => (
          <TapeWord key={w} tilt={[-3, 2, -1, 3, -2, 1][i % 6]}>{w}</TapeWord>
        ))}
      </p>

      {/* Албан ёсны CV татах */}
      <a className="cv-btn cover-cv" href={contact.cv} download>⬇ {t(ui.cv)} <small>PDF</small></a>

      <span className="hand-note">{t(ui.tapMe)}</span>
      <span className="cover-meta">{t(me.lastName)} {t(me.firstName)} · {t(me.city)}</span>
      <a className="scroll-hint" href="#contents">{t(ui.scroll)}</a>
    </header>
  );
}
