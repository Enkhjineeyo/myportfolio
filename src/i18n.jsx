// Хэл солих (Монгол / English)
// LangProvider — сонгосон хэлийг хадгална, t(x) — { mn, en } объектоос тохирох текстийг гаргана.
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { store } from "./storage";

const LangContext = createContext(null);

export function LangProvider({ children }) {
  // Анх хадгалсан хэл, эсвэл хөтчийн хэл англи бол "en", бусад үед "mn"
  const [lang, setLang] = useState(() => store.get("lang", navigator.language?.startsWith("en") ? "en" : "mn"));

  useEffect(() => {
    store.set("lang", lang);
    document.documentElement.lang = lang;
    document.title = lang === "en" ? "Enkhjin — Portfolio" : "Энхжин — Портфолио";
  }, [lang]);

  // x нь энгийн текст эсвэл { mn, en } объект байж болно
  const t = useCallback(
    (x) => (x && typeof x === "object" && !Array.isArray(x) && ("mn" in x || "en" in x) ? x[lang] ?? x.mn : x),
    [lang],
  );

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
