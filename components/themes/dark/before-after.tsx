"use client";

import Image from "next/image";
import { useState } from "react";

/** Drag (or use arrow keys) to compare two pixel-aligned images. Always left-to-right, in both languages. */
export function BeforeAfter({
  before,
  after,
  beforeAlt,
  afterAlt,
  beforeLabel,
  afterLabel,
  ariaLabel,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
  ariaLabel: string;
}) {
  const [pos, setPos] = useState(50);
  return (
    <div dir="ltr" className="group relative aspect-[16/9] w-full select-none overflow-hidden rounded-3xl border border-white/10">
      <Image src={after} alt={afterAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before} alt={beforeAlt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
      </div>
      <span className="absolute left-4 top-4 rounded-full bg-ink/75 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">{beforeLabel}</span>
      <span className="absolute right-4 top-4 rounded-full bg-cyan px-3 py-1 text-xs font-semibold uppercase tracking-widest text-ink">{afterLabel}</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_20px_rgba(41,200,255,0.9)]" style={{ left: `${pos}%` }}>
        <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-ink/80 text-white backdrop-blur group-has-[:focus-visible]:ring-4 group-has-[:focus-visible]:ring-cyan">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6 3 12l6 6M15 6l6 6-6 6" /></svg>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={ariaLabel}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
