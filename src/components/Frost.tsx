import { useEffect, useRef } from "react";
import ice from "../assets/images/ice.webp";

/** Where the ice melts first: [x, y, radius, delay], as fractions of the box. */
const MELT: [number, number, number, number][] = [
  [0.5, 0.42, 0.52, 0],
  [0.72, 0.64, 0.38, 0.12],
  [0.3, 0.7, 0.42, 0.2],
  [0.68, 0.22, 0.32, 0.28],
];
const MELT_MS = 2600;
const HOLD_MS = 500;

/**
 * Sheet of real ice over the hero photo. It melts from the middle on load,
 * leaves a frosted rim, and the rim wipes away under a cursor or finger.
 */
export default function Frost({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const wiped = document.createElement("canvas");
    const wipe = wiped.getContext("2d");
    if (!canvas || !ctx || !wipe) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();
    let raf = 0;
    let started = 0;
    let done = reduce;
    let w = 0;
    let h = 0;

    const hole = (c: CanvasRenderingContext2D, x: number, y: number, r: number, soft: number) => {
      const g = c.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(0,0,0,1)");
      g.addColorStop(soft, "rgba(0,0,0,.92)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = g;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    };

    const draw = (progress: number) => {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      const s = Math.max(w / img.width, h / img.height);
      ctx.globalAlpha = 0.94;
      ctx.drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "destination-out";
      for (const [x, y, r, delay] of MELT) {
        const p = Math.min(1, Math.max(0, (progress - delay) / (1 - delay)));
        if (p > 0) hole(ctx, x * w, y * h, (1 - (1 - p) ** 3) * r * Math.max(w, h), 0.62);
      }
      ctx.drawImage(wiped, 0, 0);
    };

    const tick = (now: number) => {
      started ||= now;
      const p = Math.max(0, (now - started - HOLD_MS) / MELT_MS);
      done = p >= 1;
      draw(Math.min(1, p));
      if (!done) raf = requestAnimationFrame(tick);
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      w = canvas.width = wiped.width = Math.max(1, Math.round(box.width));
      h = canvas.height = wiped.height = Math.max(1, Math.round(box.height));
      if (done && img.complete) draw(1);
    };

    const onMove = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      if (x < -80 || y < -80 || x > box.width + 80 || y > box.height + 80) return;
      hole(wipe, x, y, 95, 0.4);
      if (done && img.complete) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => draw(1));
      }
    };

    const observer = new ResizeObserver(resize);
    img.onload = () => {
      resize();
      observer.observe(canvas);
      if (reduce) draw(1);
      else raf = requestAnimationFrame(tick);
    };
    img.src = ice;
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      img.onload = null;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
