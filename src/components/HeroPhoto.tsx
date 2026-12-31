"use client";

import { useEffect, useRef, useState } from "react";
import { drawScatter } from "./scatter";

const DURATION = 3000;

/**
 * The full-screen photo. It starts as loose pieces that fly in and lock together, and comes
 * apart again as the page scrolls away. Without WebGL, or with reduced motion, it is a plain photo.
 */
export function HeroPhoto({ alt }: { alt: string }) {
  const photo = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"loading" | "moving" | "still">("loading");

  useEffect(() => {
    const image = photo.current!;
    const surface = canvas.current!;
    let frame = 0;
    let stopped = false;
    let draw: ReturnType<typeof drawScatter> = null;
    let began = 0;

    function render(now: number) {
      frame = 0;
      if (stopped || !draw) return;
      began ||= now;
      const intro = Math.min((now - began) / DURATION, 1);
      const away = Math.min(Math.max(window.scrollY / window.innerHeight, 0), 1);
      const together = intro * (1 - away * 0.75);
      if (away < 1) draw(together);
      setState(together === 1 ? "still" : "moving");
      if (intro < 1) request();
    }
    function request() {
      frame ||= requestAnimationFrame(render);
    }

    async function start() {
      // On a very slow connection the text should not wait for the photo.
      await Promise.race([image.decode().catch(() => {}), new Promise((done) => setTimeout(done, 5000))]);
      if (stopped) return;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      draw = calm || !image.naturalWidth ? null : drawScatter(surface, image);
      if (!draw) return setState("still");
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request);
      request();
    }
    start();

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <div className="hero-photo" data-state={state}>
      <picture>
        <source type="image/avif" media="(max-aspect-ratio: 1/1)" srcSet="/images/ride.avif" width={985} height={1665} />
        <source media="(max-aspect-ratio: 1/1)" srcSet="/images/ride.webp" width={985} height={1665} />
        <source type="image/avif" srcSet="/images/ride-wide.avif" />
        <img ref={photo} src="/images/ride-wide.webp" alt={alt} width={1960} height={1100} fetchPriority="high" />
      </picture>
      <canvas ref={canvas} aria-hidden="true" />
      <noscript>
        <style>{`.hero-photo img { opacity: 1 !important; }`}</style>
      </noscript>
    </div>
  );
}
