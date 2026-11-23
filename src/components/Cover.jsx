// НҮҮР ХУУДАС — цэгэн торон, үрчийсэн цаасан дээрх коллаж.
// Нэр (script), чиглэл, нэг өгүүлбэр (цаасан туузууд), урагдсан цаасан стикер.
import { me, stickers } from "../data/profile";
import { useFx } from "../fx";
import { TapeWord } from "./Deco";

export default function Cover() {
  const { snap } = useFx();
  return (
    <header className="cover paper" id="top">
      <img className="cover-halftone" src={stickers.cvHalftone} alt="" aria-hidden="true" />
      <span className="pixel-hi">HELLO, I'M</span>

      <h1 className="cover-name">
        <span className="sr-only">{me.lastName} {me.firstName}</span>
        <span className="script" aria-hidden="true">{me.latin}</span>
      </h1>

      <p className="cover-role">
        <span>Мэдээллийн системийн</span>
        <span>шинжээч</span>
      </p>

      <button className="cover-sticker" onClick={snap} aria-label="Энхжинийг зурагла">
        <img src={stickers.lake} alt="Баттулга Энхжин" />
      </button>

      <p className="cover-sentence">
        {me.sentence.map((w, i) => (
          <TapeWord key={w} tilt={[-3, 2, -1, 3, -2, 1][i % 6]}>{w}</TapeWord>
        ))}
      </p>

      <span className="hand-note">← намайг дар 📸</span>
      <span className="cover-meta">{me.lastName} {me.firstName} · {me.city}</span>
      <a className="scroll-hint" href="#contents">доош ↓</a>
    </header>
  );
}
