import type { SectionProps } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { SaduPattern } from "@/components/brand";
import { SectionHeading } from "@/components/themes/light/section-heading";
import { ChamferCard } from "@/components/ui/chamfer-card";
import { ValueIcon } from "@/components/ui/value-icons";

export function Values({ c, locale }: SectionProps<"values">) {
  return (
    <section id="values" className="relative overflow-hidden border-y border-line bg-paper py-24 sm:py-32">
      <SaduPattern id="sadu-values" opacity={0.08} />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="02" eyebrow={tr(c.eyebrow, locale)} title={tr(c.title, locale)} intro={tr(c.intro, locale)} />
        <div className="dim-siblings mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.items.map((v, i) => (
            <ChamferCard key={i} delay={i * 90} code={`V-0${i + 1}`}>
              <div className="flex flex-1 flex-col p-7">
                <ValueIcon index={i} className="h-12 w-12 text-indigo transition duration-300 group-hover:-translate-y-1 group-hover:text-cyan-deep" />
                <h3 className="mt-6 font-display text-xl font-bold text-ink">{tr(v.name, locale)}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{tr(v.body, locale)}</p>
              </div>
            </ChamferCard>
          ))}
        </div>
      </div>
    </section>
  );
}
