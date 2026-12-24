import Image, { getImageProps, type ImageProps } from "next/image";
import { PreloadLink } from "./preload-link";

/**
 * The large picture at the top of a page, fetched early. Both designs are in the HTML, so
 * next/image's own `preload` would also download the hidden design's picture: pass `theme`
 * to fetch it early only when the device setting matches (leave it out when both designs
 * show the same picture). The <img> itself is lazy, which browsers skip while it is hidden;
 * the "add loading=eager" hint that Next.js prints in development does not apply here.
 */
export function LeadImage({ theme, alt, ...props }: ImageProps & { theme?: "dark" | "light" }) {
  const { props: img } = getImageProps({ alt, ...props });
  return (
    <>
      <PreloadLink
        href={img.src}
        imageSrcSet={img.srcSet}
        imageSizes={img.sizes}
        media={theme && `(prefers-color-scheme: ${theme})`}
      />
      <Image alt={alt} {...props} loading="lazy" />
    </>
  );
}
