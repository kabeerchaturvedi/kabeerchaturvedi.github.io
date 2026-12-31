"use client";

import { isLanguage, languages, pathFor, rememberLanguage } from "@/translations/languages";

/** Plain links to every language, which search engines can follow. The menu at the top is for people. */
export function LanguageLinks({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      {Object.keys(languages)
        .filter(isLanguage)
        .map((code) => (
          <a key={code} href={pathFor(code)} lang={code} hrefLang={code} onClick={() => rememberLanguage(code)}>
            {languages[code]}
          </a>
        ))}
    </nav>
  );
}
