"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Abstract rotating geodesic cage (nod to collision-tolerant drones). Pauses off-screen. */
export function GeodesicCage({ className = "", theme = "light" }: { className?: string; theme?: "light" | "dark" }) {
  const mount = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const group = new THREE.Group();
    const geo = new THREE.IcosahedronGeometry(1.9, 1);
    group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial(theme === "dark" ? { color: 0x6b7cc4, transparent: true, opacity: 0.9 } : { color: 0x4b5eaa, transparent: true, opacity: 0.35 })));
    const nodes = new THREE.Points(geo, new THREE.PointsMaterial(theme === "dark" ? { color: 0x29c8ff, size: 0.09 } : { color: 0x0a8fc2, size: 0.07 }));
    group.add(nodes);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 0), new THREE.MeshBasicMaterial(theme === "dark" ? { color: 0x29c8ff, wireframe: true } : { color: 0x29c8ff, wireframe: true, transparent: true, opacity: 0.6 }));
    group.add(inner);
    scene.add(group);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h, false);
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let visible = false;
    let raf = 0;
    let pointerX = 0;
    const onPointer = (e: PointerEvent) => (pointerX = (e.clientX / window.innerWidth - 0.5) * 0.6);
    window.addEventListener("pointermove", onPointer, { passive: true });

    const loop = () => {
      group.rotation.y += 0.004 + pointerX * 0.01;
      group.rotation.x = Math.sin(performance.now() / 4000) * 0.25;
      inner.rotation.y -= 0.012;
      renderer.render(scene, camera);
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !reduced;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
      else renderer.render(scene, camera);
    });
    io.observe(el);
    group.rotation.set(0.3, 0.6, 0);
    renderer.render(scene, camera);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointer);
      geo.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [theme]);

  return <div ref={mount} className={className} aria-hidden="true" />;
}
