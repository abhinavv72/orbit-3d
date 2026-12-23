"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { ACHIEVEMENTS } from "@/data/journey";
import styles from "../space/space.module.css";
import { cn } from "@/lib/utils";

const AchievementsSection = () => {
  const [selected, setSelected] = useState(0);
  const active = ACHIEVEMENTS[selected];
  const outline = ACHIEVEMENTS.map((star) => `${star.x},${star.y}`).join(" ");

  return (
    <SectionWrapper id="achievements" className="px-4 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="achievements" title="Achievements" desc="A small constellation. Every star has a story." className="static mb-10 md:mb-14" />
        <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/10]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="!pointer-events-none absolute inset-0 size-full" aria-hidden="true">
              <polygon points={outline} fill="rgb(159 216 255 / 0.03)" stroke="#9fd8ff" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            </svg>
            {ACHIEVEMENTS.map((star, i) => (
              <button
                key={star.id}
                type="button"
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                onPointerEnter={(event) => event.pointerType === "mouse" && setSelected(i)}
                onFocus={() => setSelected(i)}
                className={cn(i === selected && styles.starOn, "group absolute flex w-28 -translate-x-1/2 -translate-y-6 flex-col items-center rounded-lg outline-none sm:w-40")}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
              >
                <svg viewBox="0 0 48 48" className="size-12" aria-hidden="true">
                  <circle cx="24" cy="24" r="18" className={styles.starHalo} />
                  <path d="M24 8c1.4 10 6 14.600 16 16-10 1.400-14.600 6-16 16-1.400-10-6-14.600-16-16 10-1.400 14.600-6 16-16z" className={styles.star} />
                </svg>
                <span className={cn("text-center text-xs font-medium leading-tight sm:text-sm", i === selected ? "text-[#ffb86b]" : "text-zinc-300 group-hover:text-white")}>
                  {star.name}
                </span>
              </button>
            ))}
          </div>

          <div className={cn(styles.panel, "min-h-[15rem] p-6 md:p-8")} aria-live="polite">
            <p className="text-sm text-[#9fd8ff]">{active.kind}</p>
            <h3 className="mt-2 text-xl font-bold leading-snug md:text-2xl">{active.name}</h3>
            <p className="mt-4 leading-relaxed text-zinc-300">{active.detail}</p>
            {active.link && (
              <a href={active.link.href} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-[#ffb86b] underline-offset-4 hover:underline">
                {active.link.label} <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
        {/* every achievement stays readable without picking stars */}
        <ul className="sr-only">
          {ACHIEVEMENTS.map((star) => <li key={star.id}>{star.name}, {star.kind}. {star.detail}</li>)}
        </ul>
      </div>
    </SectionWrapper>
  );
};

export default AchievementsSection;
