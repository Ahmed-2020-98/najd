import type { Locale } from "@/lib/i18n";
import { SAUDI_HUBS, SAUDI_PATH, SAUDI_VIEWBOX } from "@/lib/saudi-map";

// City labels are part of the drawing, so they are translated here (not in the CMS).
const CITY_AR: Record<string, string> = { Riyadh: "الرياض", Jubail: "الجبيل", Dammam: "الدمام", Jeddah: "جدة", Yanbu: "ينبع", Jazan: "جازان", "Ras Tanura": "رأس تنورة" };

const labelled = new Set(["Riyadh", "Jubail", "Dammam", "Jeddah", "Yanbu", "Jazan"]);

/** Saudi Arabia outline (Natural Earth data) with industrial hubs we can mobilize to. */
const COLORS = {
  light: { fillA: "#eef0f8", fillB: "#f5f6fa", dot: "#4b5eaa", dotOpacity: 0.22, stroke: "#4b5eaa", route: "#0a8fc2", routeOpacity: 0.7, pulse: "#0a8fc2", hub: "#4b5eaa", capital: "#0f1530", label: "#0f1530" },
  dark: { fillA: "#2b3a85", fillB: "#121a3f", dot: "#6b7cc4", dotOpacity: 0.45, stroke: "#6b7cc4", route: "#29c8ff", routeOpacity: 0.55, pulse: "#29c8ff", hub: "#29c8ff", capital: "#ffffff", label: "#e8ecf8" },
};

export function SaudiMap({ className = "", locale = "en", theme = "light" }: { className?: string; locale?: Locale; theme?: "light" | "dark" }) {
  const k = COLORS[theme];
  const fillId = `ksa-fill-${theme}`;
  const dotsId = `ksa-dots-${theme}`;
  const label = (n: string) => (locale === "ar" ? CITY_AR[n] ?? n : n);
  const riyadh = SAUDI_HUBS.find((h) => h.name === "Riyadh")!;
  return (
    <svg
      viewBox={SAUDI_VIEWBOX}
      direction="ltr"
      className={className}
      role="img"
      aria-label={
        locale === "ar"
          ? "خريطة المملكة العربية السعودية تُظهر التغطية في المراكز الصناعية الرئيسية: الرياض والجبيل والدمام وجدة وينبع وجازان"
          : "Map of Saudi Arabia showing coverage across major industrial hubs: Riyadh, Jubail, Dammam, Jeddah, Yanbu and Jazan"
      }
    >
      <defs>
        <radialGradient id={fillId} cx="0.6" cy="0.45">
          <stop offset="0" stopColor={k.fillA} />
          <stop offset="1" stopColor={k.fillB} />
        </radialGradient>
        <pattern id={dotsId} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.1" fill={k.dot} fillOpacity={k.dotOpacity} />
        </pattern>
      </defs>
      <path d={SAUDI_PATH} fill={`url(#${fillId})`} stroke={k.stroke} strokeWidth="1.5" />
      <path d={SAUDI_PATH} fill={`url(#${dotsId})`} />
      {SAUDI_HUBS.filter((h) => h.name !== "Riyadh").map((h) => (
        <path
          key={`r-${h.name}`}
          d={`M${riyadh.x} ${riyadh.y} Q ${(riyadh.x + h.x) / 2} ${Math.min(riyadh.y, h.y) - 40} ${h.x} ${h.y}`}
          fill="none"
          stroke={k.route}
          strokeOpacity={k.routeOpacity}
          strokeWidth="1.5"
          strokeDasharray="4 6"
        >
          <animate attributeName="stroke-dashoffset" from="40" to="0" dur="2.4s" repeatCount="indefinite" />
        </path>
      ))}
      {SAUDI_HUBS.map((h) => (
        <g key={h.name} className="map-hub" transform={`translate(${h.x} ${h.y})`}>
          <circle r="14" fill={k.pulse} fillOpacity="0.15">
            <animate attributeName="r" values="5;18;5" dur="3s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.35;0;0.35" dur="3s" repeatCount="indefinite" />
          </circle>
          <circle r={h.name === "Riyadh" ? 6 : 4.5} fill={h.name === "Riyadh" ? k.capital : k.hub} />
          {labelled.has(h.name) && (
            <text
              x={h.name === "Jeddah" || h.name === "Yanbu" ? -10 : 10}
              y={h.name === "Dammam" ? 16 : h.name === "Jubail" ? -8 : 4}
              textAnchor={h.name === "Jeddah" || h.name === "Yanbu" ? "end" : "start"}
              fill={k.label}
              fontSize="14"
              fontWeight="600"
            >
              {label(h.name)}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
