"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const GeodesicCage = dynamic(() => import("./geodesic-cage").then((m) => m.GeodesicCage), { ssr: false });

/** Loads three.js only once the cage is on screen, so the hidden design never runs it. */
export function GeodesicCageLazy({ className = "", theme }: { className?: string; theme?: "light" | "dark" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      {seen ? <GeodesicCage theme={theme} className="h-full w-full" /> : null}
    </div>
  );
}
