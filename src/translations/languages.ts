export const languages = { en: "English", hi: "हिन्दी", es: "Español", fr: "Français", de: "Deutsch" };
export type Language = keyof typeof languages;

export const isLanguage = (value: string): value is Language => Object.hasOwn(languages, value);
export const pathFor = (language: Language) => (language === "en" ? "/" : `/${language}/`);
