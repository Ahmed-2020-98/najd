import Image from "next/image";
import { Reveal } from "@/components/reveal";

export function ImageCard({
  as: Heading = "h3",
  img,
  alt,
  flipRtl = false,
  title,
  body,
  chips,
  delay = 0,
  aspect = "aspect-[4/3]",
  contain = false,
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
  delay?: number;
  aspect?: string;
  contain?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal
      delay={delay}
      className={`group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-2 transition duration-500 hover:border-cyan/40 ${className}`}
    >
      <div className={`relative overflow-hidden ${aspect} ${contain ? "bg-[radial-gradient(ellipse_at_center,#1b2660,#0b1230_70%)]" : ""}`}>
        <div className={`absolute inset-0 ${flipRtl ? "rtl:-scale-x-100" : ""}`}>
          <Image
            src={img}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className={`${contain ? "object-contain p-6" : "object-cover"} transition duration-1000 group-hover:scale-105`}
          />
        </div>
        {!contain && <div className="absolute inset-0 bg-gradient-to-t from-ink-2/80 via-transparent to-transparent" />}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <Heading className="font-display text-xl font-bold text-white sm:text-2xl">{title}</Heading>
        {body ? <div className="mt-3 text-[0.95rem] leading-relaxed text-steel">{body}</div> : null}
        {chips?.length ? <Chips items={chips} /> : null}
        {children}
      </div>
    </Reveal>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((c) => (
        <li key={c} className="rounded-full border border-cyan/25 bg-cyan/5 px-3 py-1 text-xs font-medium text-cyan">
          {c}
        </li>
      ))}
    </ul>
  );
}
