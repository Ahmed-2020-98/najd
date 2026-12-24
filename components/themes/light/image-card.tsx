import { Photo } from "@/components/ui/photo";
import { ChamferCard } from "@/components/ui/chamfer-card";

export function ImageCard({
  as: Heading = "h3",
  img,
  alt,
  flipRtl = false,
  title,
  body,
  chips,
  code,
  delay = 0,
  aspect = "aspect-[4/3]",
  className = "",
  children,
}: {
  as?: "h2" | "h3";
  img: string;
  alt: string;
  flipRtl?: boolean;
  title: string;
  body?: React.ReactNode;
  chips?: string[];
  code?: string;
  delay?: number;
  aspect?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <ChamferCard code={code} delay={delay} className={className}>
      <div className={`relative overflow-hidden border-b border-line bg-paper ${aspect}`}>
        <Photo src={img} alt={alt} flip={flipRtl} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <Heading className="font-display text-xl font-bold text-ink">{title}</Heading>
        {body ? <div className="mt-3 text-[0.95rem] leading-relaxed text-muted">{body}</div> : null}
        {chips?.length ? <Chips items={chips} /> : null}
        {children}
      </div>
    </ChamferCard>
  );
}

export function Chips({ items, tone = "light" }: { items: string[]; tone?: "light" | "dark" }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-1.5">
      {items.map((c) => (
        <li
          key={c}
          className={`border px-2.5 py-1 text-xs font-medium ${tone === "dark" ? "border-white/15 text-steel" : "border-line bg-paper text-indigo-deep"}`}
        >
          {c}
        </li>
      ))}
    </ul>
  );
}
