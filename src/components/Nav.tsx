"use client";

import { useEffect, useState } from "react";
import { sections, site } from "@/content";

export function Nav() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    // A section is active while it crosses the middle of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <a className="brand" href="#home">
        {site.name}
      </a>
      <nav aria-label="Sections">
        {sections.map(({ id, label }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
