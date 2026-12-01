import Image from "next/image";

/**
 * Light-design photo: AI/stock photos (/assets/img/…) get the brand duotone
 * (indigo shadows on paper) so they sit with the illustrations; hovering the
 * card (.group) reveals full colour. Product cut-outs, illustrations, logos and
 * data graphics (the tank-floor heat map) keep their own colours.
 */
export function isDuotone(src: string) {
  return src.includes("/assets/img/") && !src.includes("floor-map");
}

export function Photo({
  src,
  alt,
  flip = false,
  sizes,
  className = "object-cover",
  preload = false,
  zoom = true,
}: {
  src: string;
  alt: string;
  flip?: boolean;
  sizes: string;
  className?: string;
  preload?: boolean;
  zoom?: boolean;
}) {
  const duo = isDuotone(src);
  return (
    <div className={`absolute inset-0 ${flip ? "rtl:-scale-x-100" : ""} ${duo ? "duotone" : ""}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`${className} ${zoom ? "transition-transform duration-700 group-hover:scale-[1.03]" : ""}`}
      />
      <span className="scan-line" aria-hidden="true" />
    </div>
  );
}
