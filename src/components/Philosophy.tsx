"use client";

import { useEffect, useRef } from "react";
import { drawLattice } from "./lattice";

type Props = { label: string; words: string[]; smallWords: string[]; beliefs: { title: string; text: string }[] };

/**
 * Words hanging in a three-dimensional grid that turns as the page scrolls, with one belief shown at a
 * time. Without JavaScript, or with reduced motion, the beliefs are a plain list.
 */
export function Philosophy({ label, words, smallWords, beliefs }: Props) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = section.current!;
    const surface = canvas.current!;
    const context = surface.getContext("2d");
    if (!context) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = [...root.querySelectorAll("li")];
    const light = { x: 0.6, y: 0.3 };
    const aim = { x: 0.6, y: 0.3 };
    let touched = -Infinity;
    let progress = 0;
    let frame = 0;
    if (!calm) root.dataset.live = "";

    function render(now: number) {
      frame = 0;
      const box = root.getBoundingClientRect();
      const target = calm ? 0.4 : Math.min(Math.max(-box.top / Math.max(box.height - window.innerHeight, 1), 0), 1);
      progress += (target - progress) * (calm ? 1 : 0.12);
      const step = Math.min(Math.floor(target * items.length), items.length - 1);
      items.forEach((item, index) => item.toggleAttribute("data-current", index === step));

      // The light drifts by itself until the pointer takes it over.
      if (now - touched > 2500) {
        aim.x = 0.55 + 0.35 * Math.sin(now / 3700);
        aim.y = 0.36 + 0.2 * Math.sin(now / 2600);
      }
      light.x += (aim.x - light.x) * 0.06;
      light.y += (aim.y - light.y) * 0.06;

      const ratio = Math.min(window.devicePixelRatio, 2);
      const width = surface.clientWidth;
      const height = surface.clientHeight;
      if (surface.width !== Math.round(width * ratio) || surface.height !== Math.round(height * ratio)) {
        surface.width = Math.round(width * ratio);
        surface.height = Math.round(height * ratio);
      }
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      drawLattice(context!, { width, height, ratio, words, smallWords, light, progress, time: calm ? 0 : now / 1000, font: getComputedStyle(root).fontFamily });
      if (!calm) request();
    }
    function request() {
      frame ||= requestAnimationFrame(render);
    }
    function onPointer(event: PointerEvent) {
      const box = surface.getBoundingClientRect();
      aim.x = (event.clientX - box.left) / box.width;
      aim.y = (event.clientY - box.top) / box.height;
      touched = performance.now();
    }

    // Only draws while the section is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (entry.isIntersecting) request();
    });
    observer.observe(root);
    root.addEventListener("pointermove", onPointer);
    window.addEventListener("resize", request);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", request);
    };
  }, [words, smallWords]);

  return (
    <section id="philosophy" className="philosophy" ref={section}>
      <div className="stage">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="beliefs">
          <h2 className="label">{label}</h2>
          <ol>
            {beliefs.map((belief) => (
              <li key={belief.title}>
                <h3>{belief.title}</h3>
                <p>{belief.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
