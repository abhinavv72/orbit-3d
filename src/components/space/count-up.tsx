"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { usePerfProfile } from "@/hooks/use-perf-profile";

const format = (value: number) => Math.round(value).toLocaleString("en-US");

/** The final value is in the HTML; the count is a visual flourish only. */
export default function CountUp({ from = 0, to }: { from?: number; to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const { reducedMotion } = usePerfProfile();

  useEffect(() => {
    const el = ref.current;
    if (!inView || reducedMotion || !el) return;
    const controls = animate(from, to, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => { el.textContent = format(value); },
    });
    return () => {
      controls.stop();
      el.textContent = format(to);
    };
  }, [inView, reducedMotion, from, to]);

  return <span ref={ref} className="tabular-nums">{format(to)}</span>;
}
