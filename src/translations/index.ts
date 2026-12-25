import { de } from "./de";
import { es } from "./es";
import { fr } from "./fr";
import { hi } from "./hi";
import type { Language } from "./languages";

const translations: Record<Exclude<Language, "en">, Record<string, string>> = { de, es, fr, hi };

/** Looks up an English sentence. One without a translation stays in English, and the build says so. */
export function translator(language: Language) {
  return (english: string) => {
    if (language === "en") return english;
    const text = translations[language][english];
    if (!text) console.warn(`No "${language}" translation for: ${english}`);
    return text ?? english;
  };
}
