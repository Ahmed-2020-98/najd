"use client";

/**
 * <link rel="preload"> for a picture. It must be a client component: in a server component
 * React turns this tag into a hint that also runs when the page is only prefetched, so a
 * visitor would download the top picture of every page linked in the header.
 */
export function PreloadLink(props: { href: string; imageSrcSet?: string; imageSizes?: string; media?: string }) {
  return <link rel="preload" as="image" fetchPriority="high" {...props} />;
}
