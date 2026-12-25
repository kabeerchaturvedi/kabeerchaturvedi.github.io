"use client";

import { useEffect, useState } from "react";

/** A slim upright bar on the left. On small screens it lies along the bottom instead. */
export function Nav({ label, sections }: { label: string; sections: { id: string; label: string }[] }) {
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
  }, [sections]);

  return (
    <nav className="nav" aria-label={label}>
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
