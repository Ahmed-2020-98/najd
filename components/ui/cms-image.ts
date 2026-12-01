import type { ImageField } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";

/**
 * Class that mirrors an image in Arabic when the editor marked it as flippable.
 * Put it on a wrapper element, not on an element that also scales on hover.
 */
export const flip = (img: Pick<ImageField, "flip"> | undefined) => (img?.flip ? "rtl:-scale-x-100" : "");

export const alt = (img: ImageField | undefined, locale: Locale) => (img?.alt ? tr(img.alt, locale) : "");
