"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { THEME_EVENT } from "./theme-toggle";

/**
 * State of the phone menu, shared by both headers. The page behind it can't scroll
 * while it is open. It closes on Escape, on a page change, when the design is switched
 * (the other header takes over) and when the screen gets wide enough for the full menu.
 */
export function useMobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(pathname);
  const button = useRef<HTMLButtonElement>(null);
  if (page !== pathname) {
    setPage(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      button.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 80rem)");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener(THEME_EVENT, close);
    wide.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(THEME_EVENT, close);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return { open, button, pathname, close: () => setOpen(false), toggle: () => setOpen((v) => !v) };
}
