// Фонтууд төсөл дотроо (@fontsource) — Монгол Ө, Ү үсгийг дэмждэг
import "@fontsource/onest/cyrillic-ext-400.css";
import "@fontsource/onest/cyrillic-400.css";
import "@fontsource/onest/latin-400.css";
import "@fontsource/onest/cyrillic-ext-800.css";
import "@fontsource/onest/cyrillic-800.css";
import "@fontsource/onest/latin-800.css";
import "@fontsource/pinyon-script/latin-400.css";          // Латин гар бичмэл (Enkhjin, Projects…)
import "@fontsource/bad-script/cyrillic-ext-400.css";      // Монгол гар бичмэл тэмдэглэл
import "@fontsource/bad-script/cyrillic-400.css";
import "@fontsource/pt-mono/cyrillic-ext-400.css";         // Бичгийн машин
import "@fontsource/pt-mono/cyrillic-400.css";
import "@fontsource/pt-mono/latin-400.css";
import "@fontsource/oswald/cyrillic-ext-500.css";          // Нарийн өндөр үсэг
import "@fontsource/oswald/cyrillic-500.css";
import "@fontsource/oswald/latin-500.css";
import "@fontsource/cormorant-garamond/cyrillic-ext-500.css"; // Тансаг том үсэг
import "@fontsource/cormorant-garamond/cyrillic-500.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/press-start-2p/latin-400.css";         // Пиксел (HELLO, I'M)
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
