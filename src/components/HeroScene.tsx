"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { cells, columns, rows } from "./monogram";

const Blocks = dynamic(() => import("./Blocks"), { ssr: false });

const reducedMotion = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

let webgl: boolean | undefined;
function hasWebgl() {
  if (webgl === undefined) {
    const context = document.createElement("canvas").getContext("webgl2");
    webgl = context !== null;
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webgl;
}

const never = () => () => {};

/** The KC monogram behind the greeting: 3D where the browser can, flat where it can't. */
export function HeroScene() {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const still = useSyncExternalStore(subscribeToMotion, () => window.matchMedia(reducedMotion).matches, () => false);
  const canRender = useSyncExternalStore<boolean | null>(never, hasWebgl, () => null);

  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="scene" aria-hidden="true">
      {canRender === true && <Blocks still={still} visible={visible} />}
      {canRender === false && (
        <svg viewBox={`0 0 ${columns} ${rows}`}>
          {cells.map(({ letter, row, column }) => (
            <rect
              key={`${row}-${column}`}
              x={column + 0.04}
              y={row + 0.04}
              width={0.92}
              height={0.92}
              rx={0.12}
              fill={letter === 0 ? "#fff" : "#1c070d"}
            />
          ))}
        </svg>
      )}
    </div>
  );
}
