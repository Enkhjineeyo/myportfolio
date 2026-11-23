// "Эффект" — камерын flash, дуу, зургийн тоолуур, achievement toast.
// React Context ашиглан бүх компонент snap() / unlock()-ийг дуудаж чадна.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const FxContext = createContext(null);
export const useFx = () => useContext(FxContext);

// localStorage зарим орчинд ажиллахгүй тул try/catch-аар хамгаална
const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  },
};
export { store };

// Камерын "чик" дууг файлгүйгээр WebAudio-р үүсгэнэ (цагаан шуугиан 60ms)
let audioCtx;
function shutterSound() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const len = audioCtx.sampleRate * 0.06;
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const src = audioCtx.createBufferSource();
    const gain = audioCtx.createGain();
    gain.gain.value = 0.35;
    src.buffer = buf;
    src.connect(gain).connect(audioCtx.destination);
    src.start();
  } catch { /* дуу гарахгүй бол зүгээр */ }
}

export function FxProvider({ children }) {
  const [shots, setShots] = useState(() => store.get("shots", 0));
  const [flash, setFlash] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [sound, setSound] = useState(() => store.get("sound", true));
  const unlocked = useRef(new Set(store.get("achievements", [])));

  useEffect(() => store.set("shots", shots), [shots]);
  useEffect(() => store.set("sound", sound), [sound]);

  const unlock = useCallback((id, title, icon = "🏆") => {
    if (unlocked.current.has(id)) return;
    unlocked.current.add(id);
    store.set("achievements", [...unlocked.current]);
    const toast = { id: id + Date.now(), title, icon };
    setToasts((t) => [...t, toast]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== toast.id)), 3800);
  }, []);

  const snap = useCallback(() => {
    if (sound) shutterSound();
    setFlash(true);
    setTimeout(() => setFlash(false), 180);
    setShots((s) => {
      const next = s + 1;
      if (next === 1) unlock("first-shot", "Анхны кадр! Энхжин шиг бодож эхэллээ", "📸");
      if (next === 25) unlock("paparazzi", "Paparazzi — 25 зураг авлаа", "🕶️");
      return next;
    });
  }, [sound, unlock]);

  return (
    <FxContext.Provider value={{ shots, snap, unlock, sound, setSound }}>
      {children}
      <div className={`flash ${flash ? "on" : ""}`} aria-hidden="true" />
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            <span className="toast-icon">{t.icon}</span>
            <div>
              <small>Achievement unlocked</small>
              <b>{t.title}</b>
            </div>
          </div>
        ))}
      </div>
    </FxContext.Provider>
  );
}
