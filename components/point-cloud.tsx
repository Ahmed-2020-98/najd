"use client";

import { useEffect, useRef } from "react";

/** Lightweight 2D canvas "LiDAR sweep": a terrain-like point field with a scanning line. */
export function PointCloud({ className = "", theme = "light" }: { className?: string; theme?: "light" | "dark" }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = false;
    const dpr = Math.min(window.devicePixelRatio, 2);
    type P = { x: number; z: number; y: number };
    let pts: P[] = [];
    const build = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = [];
      const cols = Math.round(w / 9), rows = 38;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const x = i / cols, z = j / rows;
        const y = Math.sin(x * 6 + z * 2) * 0.35 + Math.cos(x * 13 - z * 5) * 0.15 + Math.sin(z * 9) * 0.1;
        pts.push({ x, z, y });
      }
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const scan = reduced ? 0.6 : ((t / 5000) % 1.2) - 0.1;
      for (const p of pts) {
        const depth = 0.35 + p.z * 0.65;
        const sx = w / 2 + (p.x - 0.5) * w * depth * 1.25;
        const sy = h * 0.2 + p.z * h * 0.75 - p.y * 60 * depth;
        const lit = p.x < scan;
        const near = Math.max(0, 1 - Math.abs(p.x - scan) * 14);
        ctx.fillStyle =
          theme === "dark"
            ? near > 0
              ? `rgba(255,255,255,${0.5 + near * 0.5})`
              : lit
                ? `rgba(41,200,255,${0.45 + p.z * 0.55})`
                : `rgba(107,124,196,${0.22 + p.z * 0.35})`
            : near > 0
              ? `rgba(15,21,48,${0.4 + near * 0.5})`
              : lit
                ? `rgba(10,143,194,${0.35 + p.z * 0.5})`
                : `rgba(75,94,170,${0.12 + p.z * 0.25})`;
        const s = (lit ? 2.2 : 1.7) * depth + near * 1.4;
        ctx.fillRect(sx, sy, s, s);
      }
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    };
    build();
    draw(0);
    const ro = new ResizeObserver(() => { build(); draw(performance.now()); });
    ro.observe(c);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduced) raf = requestAnimationFrame(draw);
    });
    io.observe(c);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, [theme]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
