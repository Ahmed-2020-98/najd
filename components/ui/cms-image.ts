import type { ImageField } from "@/lib/content";
import { tr, type Locale } from "@/lib/i18n";

/**
 * Class that mirrors an image in Arabic when the editor marked it as flippable.
 * Put it on a wrapper element, not on an element that also scales on hover.
 */
export const flip = (img: Pick<ImageField, "flip"> | undefined) => (img?.flip ? "rtl:-scale-x-100" : "");

export const alt = (img: ImageField | undefined, locale: Locale) => (img?.alt ? tr(img.alt, locale) : "");

/** The dark design's image: uses `srcDark` when an editor set one (e.g. a photo where the light design uses an illustration). */
export const darkSrc = (img: { src: string; srcDark?: string }) => img.srcDark || img.src;

/** The brand emblem a section shows until an editor picks its own picture. */
export const DEFAULT_EMBLEM = "/assets/img/h3-emblem.webp";

/** True when an editor replaced a section's default emblem with their own picture. */
export const customImage = <T extends { src: string }>(img: T | null | undefined): img is T & ImageField => !!img?.src && img.src !== DEFAULT_EMBLEM;
