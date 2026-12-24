import { Alexandria, IBM_Plex_Sans_Arabic } from "next/font/google";

// `preload: false` for the same reason as in app/(en)/fonts.ts. The fallbacks are in globals.css.

// Alexandria: geometric Arabic that echoes the logo's diamond shapes.
export const alexandria = Alexandria({ variable: "--font-alexandria", subsets: ["arabic", "latin"], preload: false, adjustFontFallback: false, fallback: ["Alexandria Sized", "Arabic Spaces"] });
// Arabic font of the dark design (the previous look).
export const plexArabic = IBM_Plex_Sans_Arabic({ variable: "--font-plex-arabic", subsets: ["arabic", "latin"], weight: ["400", "500", "600", "700"], preload: false, adjustFontFallback: false, fallback: ["Plex Arabic Sized", "Arabic Spaces"] });
