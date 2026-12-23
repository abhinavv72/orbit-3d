"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./space.module.css";
import { cn } from "@/lib/utils";

const GLOW: Record<string, string> = {
  ember: "#ff9a5c", gold: "#ffd27a", ice: "#8fdcff", home: "#6fc4ff", moss: "#8fe0ac", violet: "#b9a2ff",
};
const mapUrl = (planet: string) => `/assets/space/planet-${planet}.webp`;

export const PLANETS = Object.keys(GLOW).filter((name) => name !== "home");

/** A turning planet made from a flat map and CSS shading, so it costs no WebGL. */
export default function Globe({ planet, size, className }: { planet: string; size: number | string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  // Only planets on screen turn.
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => node.toggleAttribute("data-turning", entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={cn(styles.globe, className)}
      style={{ "--map": `url(${mapUrl(planet)})`, "--glow": GLOW[planet], width: size } as CSSProperties}
    />
  );
}
