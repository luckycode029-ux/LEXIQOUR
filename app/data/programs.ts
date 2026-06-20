export interface Program {
  id: string;
  title: string;
  subtitle: string;
  category: "wine" | "spirits" | "sake" | "languages";
  description: string;
  overview: string;
  outcomes: string[];
  audience: string[];
  duration: string;
  certification: string;
}

export const programs: Program[] = [
  {
    id: "wine",
    title: "Wine Certifications",
    subtitle: "From Vine to Glass",
    category: "wine",
    description:
      "Structured wine education from entry to expert level, covering viticulture, vinification, and sensory analysis across the world's major wine regions.",
    overview:
      "Our Wine Certification programs provide a rigorous academic foundation combined with hands-on tasting experience. Students progress from foundational wine knowledge through advanced sensory analysis, regional expertise, and professional service standards recognized globally.",
    outcomes: [
      "Master wine identification across major global regions",
      "Develop advanced sensory evaluation skills",
      "Understand viticulture and vinification processes",
      "Apply food and wine pairing principles professionally",
      "Navigate wine lists and communicate with confidence",
      "Attain internationally recognized certification",
    ],
    audience: ["Aspiring sommeliers", "Restaurant managers", "Wine enthusiasts", "Hotel beverage teams", "F&B professionals"],
    duration: "3–6 months per level",
    certification: "LEXIQOUR Wine Certification — Level I, II & III",
  },
  {
    id: "spirits",
    title: "Spirits Certifications",
    subtitle: "The Art of Distillation",
    category: "spirits",
    description:
      "Comprehensive spirits education covering whisky, gin, rum, vodka, brandy, and craft distillation — from production science to professional service.",
    overview:
      "The Spirits Certification program takes students on a global journey through the world's finest distilled beverages. Covering production methods, regional traditions, and professional service standards, graduates are equipped to consult, manage, and educate in any premium hospitality environment.",
    outcomes: [
      "Understand production processes across all major spirit categories",
      "Develop professional tasting and evaluation proficiency",
      "Apply craft cocktail knowledge in professional settings",
      "Navigate premium spirits selection and service",
      "Build knowledge of global spirit regions and traditions",
      "Earn a respected professional qualification",
    ],
    audience: ["Bartenders", "Beverage managers", "Hospitality professionals", "Brand ambassadors", "Bar consultants"],
    duration: "2–4 months per level",
    certification: "LEXIQOUR Spirits Certification — Level I & II",
  },
  {
    id: "sake",
    title: "Sake Certification",
    subtitle: "Japan's Liquid Heritage",
    category: "sake",
    description:
      "Japan's premier rice beverage explored from grain to glass — covering production, regional styles, tasting methodology, and cultural context.",
    overview:
      "The LEXIQOUR Sake Certification is India's most comprehensive sake education program. Students gain deep knowledge of Japanese brewing traditions, rice varieties, regional differences, and professional service protocol — all within a cultural framework essential for global hospitality careers.",
    outcomes: [
      "Understand sake production, rice varieties, and brewing methods",
      "Identify and evaluate sake styles through professional tasting",
      "Navigate sake categories: Junmai, Ginjo, Daiginjo, and beyond",
      "Apply sake and food pairing principles",
      "Appreciate the cultural context of sake in Japanese hospitality",
      "Achieve recognized certification in sake education",
    ],
    audience: ["Sommeliers", "Japanese restaurant professionals", "Asian cuisine enthusiasts", "Hotel beverage teams", "Trade professionals"],
    duration: "2–3 months",
    certification: "LEXIQOUR Sake Certification",
  },
  {
    id: "languages",
    title: "Hospitality Languages",
    subtitle: "Speak the Language of Service",
    category: "languages",
    description:
      "Industry-specific language training in Italian, French, Spanish, German, and Japanese — designed for hospitality professionals working in global environments.",
    overview:
      "Our Hospitality Language programs are uniquely designed for professionals in the wine, spirits, and hospitality industries. Unlike general language courses, every lesson is rooted in real-world hospitality contexts: guest communication, menu navigation, wine terminology, and cultural etiquette.",
    outcomes: [
      "Master professional hospitality vocabulary in your chosen language",
      "Communicate confidently with international guests and suppliers",
      "Read and interpret menus, wine lists, and beverage labels",
      "Understand cultural nuances essential to global hospitality service",
      "Conduct professional beverage consultations in a foreign language",
      "Earn a language proficiency certificate recognized by employers",
    ],
    audience: ["Hotel professionals", "Restaurant front-of-house staff", "Wine and beverage professionals", "Hospitality students", "International career seekers"],
    duration: "3–12 months per language",
    certification: "LEXIQOUR Language Proficiency Certificate",
  },
];
