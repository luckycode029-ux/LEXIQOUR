export interface Language {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  description: string;
}

export const languages: Language[] = [
  {
    id: "italian",
    name: "Italian",
    nativeName: "Italiano",
    flag: "🇮🇹",
    description: "The language of fine dining, wine, and La Dolce Vita.",
  },
  {
    id: "french",
    name: "French",
    nativeName: "Français",
    flag: "🇫🇷",
    description: "The language of haute cuisine, champagne, and gastronomy.",
  },
  {
    id: "spanish",
    name: "Spanish",
    nativeName: "Español",
    flag: "🇪🇸",
    description: "The language of Rioja, tapas culture, and Latin hospitality.",
  },
  {
    id: "german",
    name: "German",
    nativeName: "Deutsch",
    flag: "🇩🇪",
    description: "The language of Riesling heritage and precision brewing.",
  },
  {
    id: "japanese",
    name: "Japanese",
    nativeName: "日本語",
    flag: "🇯🇵",
    description: "The language of sake, omotenashi, and refined hospitality.",
  },
];
