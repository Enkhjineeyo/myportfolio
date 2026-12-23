// ============================================================
//  БҮХ АГУУЛГА ЭНД — текст, төсөл, холбоос солих бол зөвхөн энийг засна.
//  Хоёр хэлтэй текст: { mn: "...", en: "..." } хэлбэртэй.
//  Компонент дотор t(x) функц сонгосон хэлийг нь гаргана (i18n.jsx).
// ============================================================
import times from "../assets/stickers/times-sticker.webp";
import night from "../assets/stickers/night-sticker.webp";
import cv from "../assets/stickers/cv-sticker.webp";
import bigSuit from "../assets/stickers/bighead-suit.webp";   // том толгойтой стикер (нүүр)
import bigRed from "../assets/stickers/bighead-red.webp";
import strip1 from "../assets/photos/strip-1.jpg";
import strip2 from "../assets/photos/strip-2.jpg";
import strip3 from "../assets/photos/strip-3.jpg";

// Урагдсан цаасан стикерүүд (rembg-ээр арын дэвсгэрийг арилгаж, Python-оор ирмэг хийсэн)
export const stickers = { times, night, cv, bigSuit, bigRed };
export const strip = [strip1, strip2, strip3];

export const me = {
  lastName: { mn: "Баттулга", en: "Battulga" },
  firstName: { mn: "Энхжин", en: "Enkhjin" },
  latin: "Enkhjin",
  role: { mn: "Мэдээллийн системийн шинжээч", en: "Information Systems Analyst" },
  // Нүүрний туузан дээр үг үгээр наагдах өгүүлбэр
  sentence: {
    mn: ["Монгол Улс", "дэлхийн талыг", "эзлэж явсан", "шүү 😎"],
    en: ["Mongolia", "once ruled", "half the world,", "you know 😎"],
  },
  // TODO: "YYYY-MM-DD" хэлбэрээр бичвэл нас автоматаар бодогдоно
  birthDate: "",
  city: { mn: "Улаанбаатар", en: "Ulaanbaatar" },
  bio: {
    mn: "СЭЗИС-ийн Мэдээллийн системийн менежментийн төгсөх курсын оюутан. Өгөгдөлтэй ажиллаж, дүн шинжилгээ хийж, хүмүүстэй харилцаж, идэвхтэй амьдрах дуртай.",
    en: "Final-year Information Systems Management student at UFE. I love working with data, analysing it, connecting with people and living an active life.",
  },
  facts: [
    { mn: "📸 утасны багтаамж үргэлж дүүрэн", en: "📸 phone storage: always full" },
    { mn: "🏐 волейболын 2-р зэрэгтэй", en: "🏐 2nd-rank volleyball player" },
    { mn: "🎉 олныг хамарсан арга хэмжээ зохион байгуулдаг туршлагатай", en: "🎉 experienced in organising large-scale events" },
  ],
};

export const contact = {
  email: "enhjinbattulga17@gmail.com",
  github: "https://github.com/Enkhjineeyo",
  instagram: "https://www.instagram.com/bnkhjn_aei/",
  instagramHandle: "@bnkhjn_aei",
  // Албан ёсны CV (гэрийн хаягийг хассан нийтийн хувилбар) — public/cv/ хавтсанд
  cv: "/cv/Battulga-Enkhjin-CV.pdf",
  facebook: "https://www.facebook.com/enhjinbattulga17",
};

// Ур чадвар — дарахад level (0–100%) гарна. TODO: өөрийнхөө үнэлгээгээр тохируул
export const skills = [
  { name: "SQL", short: "SQL", color: "#e38c2d", level: 85, note: { mn: "Query, JOIN, тайлан", en: "Queries, JOINs, reports" } },
  { name: "MS Office", short: "Of", color: "#d24726", level: 90, note: { mn: "Excel, Word, PowerPoint", en: "Excel, Word, PowerPoint" } },
  { name: "Power BI", short: "BI", color: "#d9a400", level: 75, note: { mn: "Dashboard, визуалчлал", en: "Dashboards, visualisation" } },
  { name: "Python", short: "Py", color: "#3776ab", level: 65, note: { mn: "Өгөгдөл боловсруулах", en: "Data processing" } },
  { name: "HTML / CSS", short: "<>", color: "#e34c26", level: 80, note: { mn: "Вэб хуудас, responsive", en: "Web pages, responsive" } },
  { name: "JavaScript", short: "JS", color: "#e6c229", level: 65, note: { mn: "DOM, логик", en: "DOM, logic" } },
  { name: "React", short: "⚛", color: "#1fa4c9", level: 70, note: { mn: "Компонент, state", en: "Components, state" } },
  { name: "SQL Server", short: "SS", color: "#b0262f", level: 70, note: { mn: "Өгөгдлийн сан", en: "Databases" } },
  { name: "Supabase", short: "Sb", color: "#2f9e6e", level: 60, note: { mn: "DB, auth, deploy", en: "DB, auth, deploy" } },
  { name: "C / C#", short: "C#", color: "#7b3fa0", level: 55, note: { mn: "Програмчлалын үндэс", en: "Programming basics" } },
];

export const certs = [
  { mn: "Ректорын тэтгэлэг · 2026", en: "Rector's Scholarship · 2026" },
  { mn: "Голомт банк «100 оюутан» тэтгэлэг · 2026", en: "Golomt Bank “100 Students” Scholarship · 2026" },
  { mn: "Magic Finance — нягтлан бодогчийн сургалт · 2025", en: "Magic Finance — Accounting course · 2025" },
  { mn: "Санхүүгийн зохицуулах хороо — ЭШХ · 2026", en: "Financial Regulatory Commission — research conference · 2026" },
  { mn: "Оюутны холбоо ТББ — хүндэт гишүүн", en: "UFE Student Union — honorary member" },
];

// Бүтээлүүд — device: "phone" | "laptop". image хоосон бол дэлгэц автоматаар зурагдана.
// link = зураг дээр болон "сайт үзэх" дээр дарахад очих хаяг, code = GitHub
export const projects = [
  { id: "green-pyramid", title: "Green Pyramid", emoji: "♻️", color: "#2f9e5b", device: "phone",
    tags: [{ mn: "🥇 1-р байр", en: "🥇 1st place" }, "2026"],
    desc: { mn: "Хог ангилж, дахин боловсруулахыг хөгжилтэй болгох апп.", en: "An app that makes sorting and recycling waste fun." },
    link: "https://green-pyramid.vercel.app/" },
  { id: "ism-museum", title: "ISM Digital Museum", emoji: "🏛️", color: "#5b5bd6", device: "laptop",
    tags: ["React", "Supabase", "Vercel"],
    desc: { mn: "МСМ тэнхимийн түүх, багш нар, зургийн цомгийн цахим музей.", en: "A digital museum of the ISM department's history, teachers and photos." },
    image: "/projects/ism-museum.jpg", link: "https://ism-museum-nu.vercel.app/", code: "https://github.com/Enkhjineeyo/ism-museum" },
  { id: "powerbi-dashboard", title: "Sales Dashboard", emoji: "📊", color: "#d6457a", device: "laptop",
    tags: ["Power BI", "DAX"],
    desc: { mn: "AdventureWorks борлуулалтын dashboard — улс, ангилал, огноогоор шүүдэг.", en: "AdventureWorks sales dashboard with filters by country, category and date." },
    image: "/projects/powerbi-dashboard.jpg", link: "/projects/powerbi-dashboard.jpg", linkLabel: { mn: "томоор үзэх", en: "view full" } },
  { id: "excel-dashboard", title: "HR Dashboard", emoji: "📈", color: "#2b6cc4", device: "laptop",
    tags: ["Excel", "Pivot"],
    desc: { mn: "Ажилтны тогтвор суурьшил — 4 компани, 430 ажилтны эргэц, сэтгэл ханамж.", en: "Employee retention — turnover and satisfaction across 4 companies, 430 staff." },
    image: "/projects/excel-dashboard.jpg", link: "/projects/excel-dashboard.jpg", linkLabel: { mn: "томоор үзэх", en: "view full" } },
  { id: "bella", title: "Bella", emoji: "💄", color: "#d6457a", device: "phone",
    tags: [{ mn: "🥉 3-р байр", en: "🥉 3rd place" }, "AI"],
    desc: { mn: "AI-аар гоо сайхны зөвлөгөө өгөх апп.", en: "An AI app that gives personal beauty advice." },
    link: "" },
  { id: "ufe-new-year", title: { mn: "СЭЗИС New Year", en: "UFE New Year" }, emoji: "🎆", color: "#a8323e", device: "laptop",
    tags: [{ mn: "1200 оюутан", en: "1,200 students" }, { mn: "Тасалбар", en: "Tickets" }],
    desc: { mn: "Шинэ жилийн үдэшлэгийн тасалбар захиалгын сайт.", en: "Ticket booking site for the university New Year party." },
    link: "https://ufenewyear.vercel.app/", code: "https://github.com/Enkhjineeyo/ufe_new_year" },
  { id: "be-lightning", title: "Be Lightning", emoji: "💡", color: "#e0752d", device: "phone",
    tags: ["SWE334", "SaaS"],
    desc: { mn: "Гэрэл, халаагуурын онлайн дэлгүүр + админ.", en: "Online store for lights and heaters, with an admin panel." },
    link: "https://be-lightning.vercel.app/" },
];

// Тоон үр дүн
export const impact = [
  { n: "1200", label: { mn: "оюутан · СЭЗИС шинэ жил 2025", en: "students · UFE New Year 2025" } },
  { n: "800", label: { mn: "оюутан · танилцах үдэшлэг 2026", en: "students · Welcome Night 2026" } },
  { n: "3000+", label: { mn: "нийт оролцогч · 5 эвент", en: "attendees · 5 events" } },
  { n: "6", label: { mn: "хүний баг · Scrum Master", en: "person team · Scrum Master" } },
  { n: { mn: "1-р", en: "1st" }, label: { mn: "байр · бүтээлийн уралдаан", en: "place · creative competition" } },
  { n: { mn: "Дэд", en: "Vice" }, label: { mn: "тэргүүн · Оюутны холбоо", en: "president · Student Union" } },
];

// Энхжиний шүүлтүүр — дарахад эерэг тал нь гарна
export const flips = [
  { bad: { mn: "Дедлайн маргааш", en: "Deadline tomorrow" }, good: { mn: "Бүтэн 24 цаг байна!", en: "A whole 24 hours left!" } },
  { bad: { mn: "Код ажиллахгүй", en: "Code won't run" }, good: { mn: "Шинэ юм сурна!", en: "Time to learn something!" } },
  { bad: { mn: "Бороо орлоо", en: "It's raining" }, good: { mn: "Гоё зураг гарна!", en: "Perfect photo weather!" } },
];

// Story-нуудад ашиглах дэлгэрэнгүй
export const studentLife = {
  major: { mn: "Мэдээллийн системийн менежмент", en: "Information Systems Management" },
  years: { mn: "2023 – одоо", en: "2023 – present" },
  highschool: { mn: "ЕБ-ын 24-р сургууль · 2011–2023", en: "School No. 24 · 2011–2023" },
  roles: [
    { title: { mn: "Оюутны холбоо — Дэд тэргүүн", en: "Student Union — Vice President" }, time: "2025–26" },
    { title: { mn: "IT Support — Digital Concept", en: "IT Support — Digital Concept" }, time: "2025" },
    { title: { mn: "Mini Hackathon — Scrum Master", en: "Mini Hackathon — Scrum Master" }, time: "2026" },
  ],
  courses: [
    "Internet Programming",
    { mn: "Өгөгдлийн сан", en: "Databases" },
    { mn: "Мэдээллийн систем", en: "Information Systems" },
    { mn: "Нягтлан бодох бүртгэл", en: "Accounting" },
  ],
};

export const awards = [
  { icon: "🥇", title: { mn: "Бүтээлийн уралдаан", en: "Creative competition" }, note: { mn: "1-р байр · 2026", en: "1st place · 2026" } },
  { icon: "🥉", title: { mn: "Бүтээлийн уралдаан", en: "Creative competition" }, note: { mn: "3-р байр · 2025", en: "3rd place · 2025" } },
  { icon: "🎓", title: { mn: "Ректорын тэтгэлэг", en: "Rector's Scholarship" }, note: "2026" },
  { icon: "🏦", title: { mn: "Голомт «100 оюутан»", en: "Golomt “100 Students”" }, note: "2026" },
  { icon: "🏐", title: { mn: "Волейбол", en: "Volleyball" }, note: { mn: "2-р зэрэг", en: "2nd rank" } },
];

// Сайтын жижиг бичвэрүүд (товч, гарчиг…)
export const ui = {
  nav: { about: { mn: "тухай", en: "about" }, skills: { mn: "чадвар", en: "skills" }, work: { mn: "бүтээл", en: "work" }, contact: { mn: "холбоо", en: "contact" } },
  role: { mn: ["Мэдээллийн системийн", "шинжээч"], en: ["Information Systems", "Analyst"] },
  tapMe: { mn: "намайг дар 📸 →", en: "tap me 📸 →" },
  scroll: { mn: "доош ↓", en: "scroll ↓" },
  contentsCaps: { mn: "4 ЭНХЖИН · ДАРААД ҮЗ", en: "4 ENKHJINS · TAP ONE" },
  imCaps: { mn: "БИ ЭНХЖИН", en: "I'M ENKHJIN" },
  threeFacts: { mn: "ГУРВАН БАРИМТ", en: "THREE FACTS" },
  alwaysPositive: { mn: "— бас үргэлж эерэг ☀️", en: "— and always positive ☀️" },
  skillsCaps: { mn: "& ГЭРЧИЛГЭЭ", en: "& CERTIFICATES" },
  workCaps: { mn: "& БҮТЭЭЛ", en: "& WORK" },
  impactCaps: { mn: "& ТООН ҮР ДҮН", en: "& NUMBERS" },
  filterTitle: { mn: "ЭНХЖИНИЙ ШҮҮЛТҮҮР · ДАР", en: "ENKHJIN'S FILTER · TAP" },
  meterHint: { mn: "👆 дүрс дээр дараад түвшинг нь хар", en: "👆 tap an icon to see the level" },
  levels: { mn: ["мастер ✨", "итгэлтэй 💪", "дунд 🙂", "сурч байна 🌱"], en: ["master ✨", "confident 💪", "intermediate 🙂", "learning 🌱"] },
  viewSite: { mn: "сайт үзэх", en: "view site" },
  code: { mn: "код", en: "code" },
  soon: { mn: "удахгүй", en: "coming soon" },
  sayHi: { mn: ["сайн уу", "гэж", "бичээрэй"], en: ["just", "say", "hi"] },
  cv: { mn: "CV татах", en: "Download CV" },
  cvSub: { mn: "албан ёсны CV · PDF", en: "formal CV · PDF" },
};
