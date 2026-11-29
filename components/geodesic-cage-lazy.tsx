"use client";

import dynamic from "next/dynamic";

/** Loads three.js only on the client, after hydration. */
export const GeodesicCageLazy = dynamic(() => import("./geodesic-cage").then((m) => m.GeodesicCage), { ssr: false });
