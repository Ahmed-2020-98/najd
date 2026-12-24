"use client";

import { useEffect, useRef, type ReactNode, type ElementType } from "react";

/**
 * Fades + slides children in when they enter the viewport. `eager` is for the top of a
 * page: it slides in with CSS alone, so the content is readable from the first paint.
 */
export function Reveal({
  children,
  as: Tag = "div",
  delay = 0,
  eager = false,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  eager?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || eager) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [eager]);
  return (
    <Tag ref={ref} className={`${eager ? "settle" : "reveal"} ${className}`} style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
