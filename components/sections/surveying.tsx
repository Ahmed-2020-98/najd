import { ImageCard } from "../image-card";
import { PointCloud } from "../point-cloud";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";

const cards = [
  { img: "/assets/img/m2-topographic.webp", alt: "Aerial desert terrain with glowing contour lines", title: "Aerial Topographic Surveys", body: "RTK/PPK-enabled drones and GNSS ground control generate high-precision terrain models, contours and surface elevations for site planning, earthwork volumes and civil design, with minimal field downtime.", chips: ["RTK / PPK", "Contours", "Volumes"] },
  { img: "/assets/img/m3-lidar-powerline.webp", alt: "LiDAR point cloud of a power-line corridor", title: "High-Density LiDAR Mapping", body: "Airborne LiDAR payloads such as the Zenmuse L3 penetrate dense vegetation and capture complex structures as millimeter-accurate point clouds. Ideal for powerline sag analysis, asset baselines and stockpile volumes.", chips: ["Zenmuse L3", "Point clouds", "Powerline sag"] },
  { img: "/assets/img/m4-indoor-3d.webp", alt: "Colored point-cloud scan of a tank interior", title: "Confined Space & Indoor 3D Mapping", body: "The collision-tolerant Elios 3 LiDAR drone maps GPS-denied spaces in real time, capturing dense 3D models inside storage tanks, boiler tubes, mines and pipe racks with no scaffolds, rope access or entry.", chips: ["Elios 3", "GPS-denied", "Real-time SLAM"] },
  { img: "/assets/img/m5-digital-twin.webp", alt: "Industrial facility blending into its wireframe digital twin", title: "Digital Twin Generation", body: "Photogrammetry and LiDAR point clouds become georeferenced 3D digital twins: a continuous, high-fidelity replica of your assets for predictive maintenance, facility modification and long-term integrity management.", chips: ["Georeferenced", "Photogrammetry", "Integrity"] },
];

export function Surveying() {
  return (
    <section id="surveying" className="relative overflow-hidden bg-ink-2 py-28 sm:py-36">
      <PointCloud className="pointer-events-none absolute inset-x-0 top-0 h-[520px] w-full opacity-80 [mask-image:linear-gradient(to_bottom,black_40%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="pt-24 sm:pt-40">
          <SectionHeading
            index="09"
            eyebrow="Surveying & Mapping"
            title={
              <>
                Centimeter-level accuracy, <span className="text-gradient">from sky to tank floor</span>
              </>
            }
            intro="High-precision aerial and indoor mapping powered by drones and LiDAR. We turn raw sensor data into detailed maps, 3D models and digital twins for oil & gas, construction, utilities and civil infrastructure."
          />
        </div>
        <Reveal className="mt-10 flex flex-wrap gap-3">
          {["Topographic surveys", "Orthomosaic mapping", "Hydrographic surveys", "3D models", "Digital twins"].map((t) => (
            <span key={t} className="glass rounded-full px-4 py-2 text-sm text-white/85">{t}</span>
          ))}
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {cards.map((c, i) => (
            <ImageCard key={c.title} {...c} delay={(i % 2) * 120} aspect="aspect-[16/10]" />
          ))}
        </div>
      </div>
    </section>
  );
}
