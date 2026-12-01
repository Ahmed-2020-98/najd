import type { Locale } from "@/lib/i18n";

// Diagram labels are part of the drawing, so they are translated here rather than in the CMS.
const L = {
  en: {
    title: "Zero-entry tank cleaning setup",
    desc: "Two N-MER robots with onboard pumps work inside the Zone 0 tank. Each pumps 10 to 12 kilolitres per hour to a collection pit and transfer pump in Zone 1, which send sludge to the recovery unit at 20 to 24 kilolitres per hour. Operators stay in container control units outside the tank.",
    zone1: "ZONE 1",
    zone0: "ZONE 0 · EXPLOSIVE ATMOSPHERE",
    robots: "N-MER robots with onboard pumps",
    rate: "10–12 kL/hr",
    pit1: "Collection pit 1",
    pit2: "Collection pit 2",
    unit1: "Control unit 1",
    unit2: "Control unit 2",
    recovery: "To recovery · 20–24 kL/hr",
  },
  ar: {
    title: "منظومة تنظيف الخزانات دون دخول بشري",
    desc: "روبوتان من طراز N-MER بمضخات مدمجة يعملان داخل خزان في المنطقة Zone 0. يضخ كل منهما من 10 إلى 12 كيلولتراً في الساعة إلى حفرة تجميع ومضخة نقل في المنطقة Zone 1، ومنها تُنقل الحمأة إلى وحدة الاستخلاص بمعدل 20 إلى 24 كيلولتراً في الساعة. ويبقى المشغّلون في وحدات تحكم خارج الخزان.",
    zone1: "المنطقة 1",
    zone0: "المنطقة 0 · أجواء قابلة للانفجار",
    robots: "روبوتات N-MER بمضخات مدمجة",
    rate: "10–12 كلتر/ساعة",
    pit1: "حفرة التجميع 1",
    pit2: "حفرة التجميع 2",
    unit1: "وحدة التحكم 1",
    unit2: "وحدة التحكم 2",
    recovery: "إلى الاستخلاص · 20–24 كلتر/ساعة",
  },
};

/** Simplified, code-built view of the multi-robot Zone 0 tank-cleaning setup. */
export function CleaningDiagram({ locale = "en", idPrefix = "cd" }: { locale?: Locale; idPrefix?: string }) {
  const t = L[locale];
  const id = (name: string) => `${idPrefix}-${name}`;
  return (
    <svg viewBox="0 0 800 430" direction="ltr" className="h-auto w-full" role="img" aria-labelledby={`${id("title")} ${id("desc")}`}>
      <title id={id("title")}>{t.title}</title>
      <desc id={id("desc")}>{t.desc}</desc>
      <defs>
        <linearGradient id={id("wall")} x1="0" x2="1">
          <stop offset="0" stopColor="#1b2660" />
          <stop offset="0.5" stopColor="#2b3a85" />
          <stop offset="1" stopColor="#1b2660" />
        </linearGradient>
        <radialGradient id={id("floor")}>
          <stop offset="0" stopColor="#3a2a10" />
          <stop offset="1" stopColor="#120c05" />
        </radialGradient>
        <marker id={id("arrow")} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10z" fill="#29c8ff" />
        </marker>
      </defs>
      {/* Zone 1 ring */}
      <ellipse cx="400" cy="300" rx="380" ry="118" fill="none" stroke="#ffb547" strokeOpacity="0.35" strokeDasharray="6 8" />
      <text x="24" y="424" fill="#ffb547" fontSize="13" fontWeight="600" letterSpacing="2">{t.zone1}</text>
      {/* tank */}
      <path d="M150 120 V290 A250 82 0 0 0 650 290 V120" fill={`url(#${id("wall")})`} stroke="#4b5eaa" />
      <ellipse cx="400" cy="290" rx="250" ry="82" fill={`url(#${id("floor")})`} stroke="#6b7cc4" />
      <ellipse cx="400" cy="120" rx="250" ry="40" fill="#0b1230" stroke="#6b7cc4" />
      <text x="400" y="128" textAnchor="middle" fill="#ffb547" fontSize="14" fontWeight="700" letterSpacing="3">{t.zone0}</text>
      {/* robots */}
      {[{ x: 320, y: 300 }, { x: 470, y: 282 }].map((r, i) => (
        <g key={i} transform={`translate(${r.x} ${r.y})`}>
          <rect x="-26" y="-12" width="52" height="24" rx="6" fill="#29c8ff" />
          <rect x="-34" y="-8" width="10" height="16" rx="2" fill="#ffb547" />
          <circle r="34" fill="none" stroke="#29c8ff" strokeOpacity="0.35" />
        </g>
      ))}
      <text x="395" y="345" textAnchor="middle" fill="#e8ecf8" fontSize="13">{t.robots}</text>
      {/* hoses to pits */}
      <path d="M290 300 C220 320 170 330 120 330" fill="none" stroke="#29c8ff" strokeWidth="2.5" markerEnd={`url(#${id("arrow")})`} />
      <path d="M500 282 C590 300 640 330 690 330" fill="none" stroke="#29c8ff" strokeWidth="2.5" markerEnd={`url(#${id("arrow")})`} />
      <text x="110" y="302" textAnchor="middle" fill="#29c8ff" fontSize="12">{t.rate}</text>
      <text x="700" y="302" textAnchor="middle" fill="#29c8ff" fontSize="12">{t.rate}</text>
      {/* pits */}
      {[{ x: 95, label: t.pit1 }, { x: 705, label: t.pit2 }].map((p) => (
        <g key={p.x}>
          <circle cx={p.x} cy="335" r="20" fill="#0b1230" stroke="#ffb547" strokeWidth="2" />
          <text x={p.x} y="374" textAnchor="middle" fill="#9aa6c9" fontSize="12">{p.label}</text>
        </g>
      ))}
      {/* container control units */}
      {[{ x: 30, label: t.unit1 }, { x: 680, label: t.unit2 }].map((c) => (
        <g key={c.x}>
          <rect x={c.x} y="190" width="90" height="48" rx="6" fill="#4b5eaa" />
          <rect x={c.x + 10} y="200" width="30" height="16" rx="2" fill="#29c8ff" fillOpacity="0.8" />
          <text x={c.x + 45} y="256" textAnchor="middle" fill="#9aa6c9" fontSize="12">{c.label}</text>
        </g>
      ))}
      {/* to recovery */}
      <path d="M705 360 C705 400 560 410 470 412" fill="none" stroke="#29c8ff" strokeWidth="2.5" strokeDasharray="5 6" markerEnd={`url(#${id("arrow")})`} />
      <rect x="275" y="396" width="215" height="30" rx="15" fill="#ffb547" />
      <text x="382" y="416" textAnchor="middle" fill="#060a1c" fontSize="12" fontWeight="700">{t.recovery}</text>
    </svg>
  );
}
