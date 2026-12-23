"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { STOPS } from "@/data/journey";
import styles from "./space.module.css";
import { cn } from "@/lib/utils";

const LAST = STOPS.length - 1;

/** 0 at the first stop, 1 at the second, and so on, with fractions in between. */
function readProgress() {
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) return LAST;
  const line = window.innerHeight * 0.35;
  const tops = STOPS.map(({ id }) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity);
  for (let i = LAST; i >= 0; i--) {
    if (tops[i] <= line) {
      if (i === LAST) return LAST;
      return i + Math.min(1, (line - tops[i]) / (tops[i + 1] - tops[i]));
    }
  }
  return 0;
}

/** A rocket that flies down the edge of the page; each dot is a stop. */
export default function FlightNav() {
  const rocket = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [flying, setFlying] = useState<"up" | "down" | null>(null);
  const heading = useRef<"up" | "down">("down");

  useEffect(() => {
    let frame = 0;
    let rest = 0;
    let previous = window.scrollY;
    const update = () => {
      frame = 0;
      if (window.innerWidth < 768) return; // hidden on phones
      const progress = readProgress();
      if (rocket.current) rocket.current.style.top = `${(progress / LAST) * 100}%`;
      setCurrent(Math.floor(progress + 0.001));
      if (Math.abs(window.scrollY - previous) > 1) {
        heading.current = window.scrollY > previous ? "down" : "up";
        setFlying(heading.current);
        previous = window.scrollY;
        window.clearTimeout(rest);
        rest = window.setTimeout(() => setFlying(null), 180);
      }
    };
    const request = () => { frame ||= requestAnimationFrame(update); };
    request();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(rest);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <nav aria-label="Page sections" className="fixed right-3 top-1/2 z-40 hidden h-[56vh] w-5 -translate-y-1/2 md:block">
      <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/15" />
      {STOPS.map((stop, i) => (
        <Link
          key={stop.id}
          href={stop.id === "hero" ? "/" : `#${stop.id}`}
          onClick={stop.id === "hero" ? () => window.scrollTo({ top: 0 }) : undefined}
          aria-label={stop.label}
          aria-current={i === current ? "location" : undefined}
          className={cn(styles.navStop, "absolute left-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center")}
          style={{ top: `${(i / LAST) * 100}%` }}
        >
          <span className={cn("size-1.5 rounded-full transition-colors", i <= current ? "bg-[#ffb86b]" : "bg-white/40")} />
          <span className={cn(styles.navLabel, "pointer-events-none absolute right-7 whitespace-nowrap rounded-md bg-[#0a121e] px-2.5 py-1 text-xs text-white ring-1 ring-white/15")}>
            {stop.label}
          </span>
        </Link>
      ))}
      <div ref={rocket} aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2">
        <svg viewBox="0 0 24 40" className={cn("h-9 w-5 transition-transform duration-300", heading.current === "down" && "rotate-180")}>
          <path d="M9 29c0 5 3 9 3 9s3-4 3-9z" fill="#ffb86b" className={cn("transition-opacity", flying ? "opacity-100" : "opacity-0")} />
          <path d="M5 22 1 30l6-2zM19 22l4 8-6-2z" fill="#d9673a" />
          <path d="M12 1c5 5 7 11 7 17 0 4-1 8-2 11H7c-1-3-2-7-2-11C5 12 7 6 12 1z" fill="#eef3f7" />
          <circle cx="12" cy="15" r="3" fill="#13263a" stroke="#9fd8ff" strokeWidth="1.4" />
        </svg>
      </div>
    </nav>
  );
}
