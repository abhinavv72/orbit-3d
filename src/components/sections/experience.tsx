"use client";

import { useState } from "react";
import { EXPERIENCE, SKILLS } from "@/data/constants";
import { ROLE_WINS } from "@/data/journey";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import Globe from "../space/globe";
import styles from "../space/space.module.css";
import { cn } from "@/lib/utils";

const FLIGHT = [...EXPERIENCE].reverse(); // oldest first, so the path flies left to right

const ExperienceSection = () => {
  const [selected, setSelected] = useState(EXPERIENCE[0].id);

  const move = (event: React.KeyboardEvent, index: number) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    const next = FLIGHT[index + step];
    if (!step || !next) return;
    event.preventDefault();
    setSelected(next.id);
    document.getElementById(`role-tab-${next.id}`)?.focus();
  };

  return (
    <SectionWrapper id="experience" className="min-h-screen px-4 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="experience" title="Experience" desc="Each planet is a stop on the way. Pick one." className="static mb-10 md:mb-14" />

        <div role="tablist" aria-label="Roles" className="relative mx-auto grid max-w-4xl grid-cols-3 items-start">
          <svg viewBox="0 0 900 150" preserveAspectRatio="none" className="!pointer-events-none absolute inset-x-0 top-0 h-[8.25rem] w-full" aria-hidden="true">
            <path d="M150 112C290 150 330 40 450 84S650 120 750 66" fill="none" stroke="#9fd8ff" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {FLIGHT.map((role, index) => {
            const { short, planet, size } = ROLE_WINS[role.id];
            const active = role.id === selected;
            return (
              <button
                key={role.id}
                id={`role-tab-${role.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`role-${role.id}`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelected(role.id)}
                onKeyDown={(event) => move(event, index)}
                className={cn(styles.planetButton, "group relative flex flex-col items-center gap-4 rounded-xl pb-2 outline-none")}
              >
                <span className="grid h-[8.25rem] place-items-center">
                  <Globe planet={planet} size={`min(${size}px, ${size / 5}vw)`} className={cn(!active && "opacity-60 group-hover:opacity-100")} />
                </span>
                <span className="text-center">
                  <span className={cn("block text-sm font-semibold sm:text-lg", active ? "text-[#ffb86b]" : "text-foreground")}>{short}</span>
                  <span className="mt-0.5 block text-xs text-muted-foreground sm:text-sm">{role.periods[0].start} – {role.periods[0].end}</span>
                </span>
                <span className={cn("h-0.5 w-12 rounded-full transition-colors group-focus-visible:bg-white", active ? "bg-[#ffb86b]" : "bg-transparent")} />
              </button>
            );
          })}
        </div>

        {EXPERIENCE.map((role) => (
          <div key={role.id} id={`role-${role.id}`} role="tabpanel" aria-labelledby={`role-tab-${role.id}`} hidden={role.id !== selected} className={cn(styles.panel, "mt-8 p-6 md:p-10")}>
            <h3 className="text-xl font-bold md:text-2xl">{role.title}</h3>
            <p className="mt-1.5 text-muted-foreground">{role.company}</p>
            <ul className="mt-7 grid gap-6 border-y border-white/10 py-6 sm:grid-cols-3">
              {ROLE_WINS[role.id].wins.map((win) => (
                <li key={win.label}>
                  <span className="block font-display text-xl font-bold text-[#ffb86b] lg:text-2xl">{win.value}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{win.label}</span>
                </li>
              ))}
            </ul>
            <ul className={cn("mt-7 space-y-4 text-[0.95rem] leading-relaxed text-zinc-300", role.description.length > 3 && "gap-10 lg:columns-2")}>
              {role.description.map((point) => (
                <li key={point} className="break-inside-avoid border-l border-[#9fd8ff]/40 pl-4">{point}</li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-muted-foreground">
              {role.skills.map((name) => SKILLS[name].label).join(", ")}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default ExperienceSection;
