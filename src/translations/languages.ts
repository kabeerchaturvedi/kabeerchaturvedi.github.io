export const languages = { en: "English", hi: "हिन्दी", es: "Español", fr: "Français", de: "Deutsch" };
export type Language = keyof typeof languages;

export const isLanguage = (value: string): value is Language => Object.hasOwn(languages, value);
export const pathFor = (language: Language) => (language === "en" ? "/" : `/${language}/`);


/** Every language version of the home page, for search engines. */
export const alternatesFor = (): Record<string, string> => ({
  ...Object.fromEntries(Object.keys(languages).filter(isLanguage).map((code) => [code, pathFor(code)])),
  "x-default": "/",
});

/** Keeps a visitor's own choice, so the home page opens in it next time. */
export function rememberLanguage(language: Language) {
  try {
    localStorage.setItem("language", language);
  } catch {
    // Storage can be blocked. The link still works for this visit.
  }
}
