import Image from "next/image";
import type { ImageField } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { Reveal } from "@/components/reveal";
import { ChamferFrame } from "@/components/ui/chamfer-card";
import { alt, flip } from "@/components/ui/cms-image";

type Props = { as?: "h2" | "h3"; eyebrow: string; title: string; body: string; images: ImageField[]; locale: Locale };

/** "From the field" photos: up to two sit beside the text, more go in a row below it. */
export function FieldGallery({ as: Heading = "h3", eyebrow, title, body, images, locale }: Props) {
  if (!images.length) return null;
  const wide = images.length > 2;
  return (
    <div className={`mt-20 grid gap-10 ${wide ? "" : "items-center lg:grid-cols-[1fr_1.3fr]"}`}>
      <Reveal className={wide ? "max-w-2xl" : ""}>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">{eyebrow}</p>
        <Heading className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">{title}</Heading>
        <p className="mt-4 leading-relaxed text-muted">{body}</p>
      </Reveal>
      <div className={`grid grid-cols-2 gap-4 sm:gap-6 ${wide ? "lg:grid-cols-4" : ""}`}>
        {images.map((img, i) => (
          <Reveal key={i} delay={i * 120} className={!wide && i % 2 ? "sm:mt-12" : ""}>
            <ChamferFrame size="chamfer-lg" className="aspect-[3/4]">
              <div className={`absolute inset-0 ${flip(img)}`}>
                <Image src={img.src} alt={alt(img, locale)} fill sizes={wide ? "(min-width: 1024px) 22vw, 50vw" : "(min-width: 1024px) 30vw, 50vw"} className="object-cover" />
              </div>
            </ChamferFrame>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
