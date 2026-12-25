"use client";

import type { PointerEvent, ReactNode } from "react";

/** Leans its content towards the mouse. Touch and reduced motion leave it flat. */
export function Tilt({ children }: { children: ReactNode }) {
  function lean(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${-y * 12}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x * 12}deg`);
  }

  function reset(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--tilt-x");
    event.currentTarget.style.removeProperty("--tilt-y");
  }

  return (
    <div className="tilt" onPointerMove={lean} onPointerLeave={reset}>
      <div>{children}</div>
    </div>
  );
}
