import { BANGLADESH_MAP_PATH } from "@/components/ui/BangladeshArt";

export const STUDIO_GRAPHICS = [
  {
    id: "bd-flag",
    name: "বাংলাদেশের পতাকা",
    category: "জাতীয় প্রতীক",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><rect width="200" height="120" fill="#006A4E"/><circle cx="90" cy="60" r="40" fill="#F42A41"/></svg>`,
  },
  {
    id: "red-sun",
    name: "বিজয়ের লাল সূর্য",
    category: "জাতীয় প্রতীক",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" fill="#E11D32"/><circle cx="60" cy="60" r="57" fill="none" stroke="#D6AD60" stroke-width="2.5"/></svg>`,
  },
  {
    id: "bd-map",
    name: "বাংলাদেশের মানচিত্র",
    category: "মানচিত্র",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 470"><path d="${BANGLADESH_MAP_PATH}" fill="#D6AD60" stroke="#FFFDF7" stroke-width="4"/></svg>`,
  },
  {
    id: "smriti-soudho",
    name: "জাতীয় স্মৃতিসৌধ মোটিফ",
    category: "ঐতিহাসিক মোটিফ",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 100"><polygon points="90,8 78,88 102,88" fill="#D6AD60"/><polygon points="74,20 64,88 81,88" fill="#D6AD60" opacity="0.8"/><polygon points="106,20 99,88 116,88" fill="#D6AD60" opacity="0.8"/><polygon points="58,34 48,88 65,88" fill="#D6AD60" opacity="0.6"/><polygon points="122,34 115,88 132,88" fill="#D6AD60" opacity="0.6"/><rect x="20" y="88" width="140" height="5" fill="#E11D32"/></svg>`,
  },
  {
    id: "shapla-floral",
    name: "শাপলা অলংকরণ",
    category: "ফুল ও অলংকরণ",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 100"><path d="M70 15 C82 38, 86 58, 70 76 C54 58, 58 38, 70 15 Z" fill="#FFFDF7"/><path d="M70 76 C45 64, 34 46, 40 28 C54 40, 62 56, 70 76 Z" fill="#F5F0E6" opacity="0.9"/><path d="M70 76 C95 64, 106 46, 100 28 C86 40, 78 56, 70 76 Z" fill="#F5F0E6" opacity="0.9"/><path d="M25 82 Q70 92 115 82" stroke="#006A4E" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
  },
  {
    id: "gold-border",
    name: "সোনালি বর্ডার ফ্রেম",
    category: "ফ্রেম ও বর্ডার",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect x="8" y="8" width="184" height="184" fill="none" stroke="#D6AD60" stroke-width="4"/><rect x="18" y="18" width="164" height="164" fill="none" stroke="#E11D32" stroke-width="2"/></svg>`,
  },
  {
    id: "victory-ribbon",
    name: "বিজয় রিবন",
    category: "রিবন ও ব্যাজ",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 70"><polygon points="0,10 260,10 245,35 260,60 0,60 15,35" fill="#E11D32"/><rect x="15" y="16" width="230" height="38" fill="none" stroke="#D6AD60" stroke-width="1.5"/></svg>`,
  },
  {
    id: "star-burst",
    name: "তারকা চিহ্ন",
    category: "জ্যামিতিক ও আলো",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><polygon points="50,6 61,38 95,38 67,58 78,91 50,71 22,91 33,58 5,38 39,38" fill="#D6AD60"/></svg>`,
  },
  {
    id: "light-particles",
    name: "আলোককণা গুচ্ছ",
    category: "জ্যামিতিক ও আলো",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 120"><circle cx="30" cy="30" r="6" fill="#D6AD60" opacity="0.8"/><circle cx="85" cy="22" r="4" fill="#FFFDF7" opacity="0.7"/><circle cx="130" cy="48" r="8" fill="#E11D32" opacity="0.75"/><circle cx="55" cy="82" r="5" fill="#D6AD60" opacity="0.65"/><circle cx="110" cy="94" r="4" fill="#FFFDF7" opacity="0.8"/></svg>`,
  },
  {
    id: "geo-arch",
    name: "জ্যামিতিক তোরণ",
    category: "জ্যামিতিক ও আলো",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><path d="M20 150 L20 75 A60 60 0 0 1 140 75 L140 150 Z" fill="none" stroke="#D6AD60" stroke-width="5"/></svg>`,
  },
];

export const BACKGROUND_PRESETS = [
  { name: "গভীর অরণ্য", type: "gradient", color: "#071A15", gradientTo: "#003B2D" },
  { name: "পতাকা সবুজ", type: "gradient", color: "#006A4E", gradientTo: "#003B2D" },
  { name: "বিজয় লাল", type: "gradient", color: "#7F0D1B", gradientTo: "#E11D32" },
  { name: "উষ্ণ ক্রিম", type: "solid", color: "#F5F0E6" },
  { name: "আইভরি হোয়াইট", type: "solid", color: "#FFFDF7" },
  { name: "রক্তিম রাত", type: "gradient", color: "#071A15", gradientTo: "#3D0A14" },
  { name: "সোনালি গোধূলি", type: "gradient", color: "#1A180D", gradientTo: "#3B2E10" },
  { name: "নীল-সবুজ আবহ", type: "solid", color: "#003B2D" },
];
