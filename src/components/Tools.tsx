"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { site } from "@/content";
import { type Language, languages, pathFor } from "@/translations/languages";
import { music } from "./music";
import { ThemeToggle } from "./ThemeToggle";

type Labels = { play: string; mute: string; language: string; theme: string };

/** Music, language and theme, in the top right corner. On phones they step aside while scrolling down. */
export function Tools({ language, labels }: { language: Language; labels: Labels }) {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  const playing = useSyncExternalStore(music.subscribe, music.isOn, () => false);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    // Held here because the ref is already empty if a scroll arrives while the page is being swapped.
    const tools = box.current!;
    let last = window.scrollY;
    function onScroll() {
      const now = window.scrollY;
      if (Math.abs(now - last) < 8) return;
      tools.toggleAttribute("data-away", now > last && now > 200);
      last = now;
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function change(next: Language) {
    try {
      localStorage.setItem("language", next);
    } catch {
      // Storage can be blocked. The link still works for this visit.
    }
    router.push(pathFor(next), { scroll: false });
  }

  return (
    <div className="tools" ref={box}>
      {site.music && (
        <button type="button" className="tool music" data-playing={playing} onClick={music.toggle}>
          <span className="bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="tool-text">{playing ? labels.mute : labels.play}</span>
        </button>
      )}
      <label className="tool language">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" />
        </svg>
        <span aria-hidden="true">{language.toUpperCase()}</span>
        <select aria-label={labels.language} value={language} onChange={(event) => change(event.target.value as Language)}>
          {Object.entries(languages).map(([code, name]) => (
            <option key={code} value={code} lang={code}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <ThemeToggle label={labels.theme} />
    </div>
  );
}
