// ============================================================
//  БҮХ АГУУЛГА ЭНД — текст, төсөл, холбоос солих бол зөвхөн энийг засна.
// ============================================================
import times from "../assets/stickers/times-sticker.webp";
import lake from "../assets/stickers/lake-sticker.webp";
import night from "../assets/stickers/night-sticker.webp";
import cv from "../assets/stickers/cv-sticker.webp";
import cvHalftone from "../assets/stickers/cv-halftone.webp";
import lakeHalftone from "../assets/stickers/lake-halftone.webp";
import strip1 from "../assets/photos/strip-1.jpg";
import strip2 from "../assets/photos/strip-2.jpg";
import strip3 from "../assets/photos/strip-3.jpg";

// Урагдсан цаасан стикерүүд (rembg-ээр арын дэвсгэрийг арилгаж, Python-оор ирмэг хийсэн)
export const stickers = { times, lake, night, cv, cvHalftone, lakeHalftone };
export const strip = [strip1, strip2, strip3];

export const me = {
  lastName: "Баттулга",
  firstName: "Энхжин",
  latin: "Enkhjin",
  role: "Мэдээллийн системийн шинжээч",
  // Нүүрний нэг өгүүлбэр — цаасан туузан дээр үг үгээр наагдана
  sentence: ["Өдөр бүрээ", "зураг, бичлэгээр", "баримтжуулж,", "аливааг", "эерэгээр", "хардаг."],
  // TODO: "YYYY-MM-DD" хэлбэрээр бичвэл нас автоматаар бодогдоно
  birthDate: "",
  city: "Улаанбаатар",
  bio: "СЭЗИС-ийн Мэдээллийн системийн менежментийн төгсөх курсын оюутан. Өгөгдлөөс утга олж, хүмүүсийг нэгтгэж, санааг бодит болгох дуртай.",
  facts: [
    "📸 утасны санах ой үргэлж дүүрэн",
    "🏐 волейболын 2-р зэрэгтэй",
    "🎉 3000+ оюутны эвент зохион байгуулсан",
  ],
};

export const contact = {
  email: "enhjinbattulga17@gmail.com",
  github: "https://github.com/Enkhjineeyo",
  instagram: "https://www.instagram.com/bnkhjn_aei/",
  instagramHandle: "@bnkhjn_aei",
  facebook: "https://www.facebook.com/enhjinbattulga17",
};

// Ур чадвар — "цагаан тугалган хайрцаг" дотор апп-ын дүрс шиг
export const skills = [
  { name: "SQL", short: "SQL", color: "#e38c2d" },
  { name: "Python", short: "Py", color: "#3776ab" },
  { name: "React", short: "⚛", color: "#1fa4c9" },
  { name: "JavaScript", short: "JS", color: "#e6c229" },
  { name: "HTML", short: "<>", color: "#e34c26" },
  { name: "C / C#", short: "C#", color: "#7b3fa0" },
  { name: "Power BI", short: "BI", color: "#d9a400" },
  { name: "SQL Server", short: "SS", color: "#b0262f" },
  { name: "MS Office", short: "Of", color: "#d24726" },
  { name: "Supabase", short: "Sb", color: "#2f9e6e" },
];

export const certs = [
  "Ректорын тэтгэлэг · 2026",
  "Голомт банк «100 оюутан» тэтгэлэг · 2026",
  "Magic Finance — нягтлан бодогчийн сургалт · 2025",
  "Санхүүгийн зохицуулах хороо — ЭШХ · 2026",
  "Оюутны холбоо ТББ — хүндэт гишүүн",
];

// Бүтээлүүд — device: "phone" | "laptop". image хоосон бол дэлгэц автоматаар зурагдана.
// Скриншот: public/projects/нэр.png хийгээд image: "/projects/нэр.png"
export const projects = [
  { id: "green-pyramid", title: "Green Pyramid", emoji: "♻️", color: "#2f9e5b", device: "phone",
    tags: ["🥇 1-р байр", "2026"], desc: "Хог ангилж, дахин боловсруулахыг хөгжилтэй болгох апп.", link: "" },
  { id: "ism-museum", title: "ISM Digital Museum", emoji: "🏛️", color: "#5b5bd6", device: "laptop",
    tags: ["React", "Supabase"], desc: "МСМ тэнхимийн багш нар, түүхийн цахим музей.", link: "https://github.com/Enkhjineeyo/ism-museum" },
  { id: "bella", title: "Bella", emoji: "💄", color: "#d6457a", device: "phone",
    tags: ["🥉 3-р байр", "AI"], desc: "AI-аар гоо сайхны зөвлөгөө өгөх апп.", link: "" },
  { id: "ufe-new-year", title: "СЭЗИС New Year", emoji: "🎆", color: "#a8323e", device: "laptop",
    tags: ["1200 оюутан", "Тасалбар"], desc: "Шинэ жилийн үдэшлэгийн тасалбар захиалгын сайт.", link: "https://github.com/Enkhjineeyo/ufe_new_year" },
  { id: "be-lightning", title: "Be Lightning", emoji: "💡", color: "#e0752d", device: "phone",
    tags: ["SWE334", "SaaS"], desc: "Гэрэл, халаагуурын онлайн дэлгүүр + админ.", link: "" },
];

// Тоон үр дүн — "role & impact"
export const impact = [
  { n: "1200", label: "оюутан · СЭЗИС шинэ жил 2025" },
  { n: "800", label: "оюутан · танилцах үдэшлэг 2026" },
  { n: "3000+", label: "нийт оролцогч · 5 эвент" },
  { n: "6", label: "хүний баг · Scrum Master" },
  { n: "1-р", label: "байр · бүтээлийн уралдаан" },
  { n: "Дэд", label: "тэргүүн · Оюутны холбоо" },
];

// Энхжиний шүүлтүүр — дарахад эерэг тал нь гарна
export const flips = [
  { bad: "Дедлайн маргааш", good: "Бүтэн 24 цаг байна!" },
  { bad: "Код ажиллахгүй", good: "Шинэ юм сурна!" },
  { bad: "Бороо орлоо", good: "Гоё зураг гарна!" },
];

// Story-нуудад ашиглах дэлгэрэнгүй
export const studentLife = {
  major: "Мэдээллийн системийн менежмент",
  years: "2023 – одоо",
  highschool: "ЕБ-ын 24-р сургууль · 2011–2023",
  roles: [
    { title: "Оюутны холбоо — Дэд тэргүүн", time: "2025–26" },
    { title: "IT Support — Digital Concept", time: "2025" },
    { title: "Mini Hackathon — Scrum Master", time: "2026" },
  ],
  courses: ["Internet Programming", "Өгөгдлийн сан", "Мэдээллийн систем", "Нягтлан бодох бүртгэл"],
};

export const awards = [
  { icon: "🥇", title: "Бүтээлийн уралдаан", note: "1-р байр · 2026" },
  { icon: "🥉", title: "Бүтээлийн уралдаан", note: "3-р байр · 2025" },
  { icon: "🎓", title: "Ректорын тэтгэлэг", note: "2026" },
  { icon: "🏦", title: "Голомт «100 оюутан»", note: "2026" },
  { icon: "🏐", title: "Волейбол", note: "2-р зэрэг" },
];
