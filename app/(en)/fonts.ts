import { Archivo, Inter, Space_Grotesk } from "next/font/google";

// `preload: false`: each visitor sees one of the two designs, and preloading would download
// the other design's fonts as well. The browser fetches the ones in use from the stylesheet.

// Variable Archivo with the width axis: extra-wide headings, normal-width text.
export const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"], preload: false });
// Fonts of the dark design (the previous look).
export const inter = Inter({ variable: "--font-inter", subsets: ["latin"], preload: false });
export const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], preload: false });
