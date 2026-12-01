import { NajdMark } from "../brand";
import { ChamferFrame } from "./chamfer-card";

/** Flat logo mark on a Sadu-patterned plate (replaces the glossy 3D emblem). */
export function BrandEmblem({ className = "" }: { className?: string }) {
  return (
    <ChamferFrame size="chamfer-lg" className={`aspect-square ${className}`}>
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M20 4 36 20 20 36 4 20Z' fill='none' stroke='%23d9ddec' stroke-width='1'/%3E%3C/svg%3E\")",
          backgroundSize: "40px 40px",
        }}
      />
      <NajdMark className="absolute inset-[18%] h-auto w-auto" />
    </ChamferFrame>
  );
}
