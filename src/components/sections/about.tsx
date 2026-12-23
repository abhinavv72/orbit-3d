"use client";

import Portrait from "@/components/ui/portrait";
import type { PointerEvent } from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import styles from "../space/space.module.css";
import { ABOUT, ID_CARD } from "@/data/about";
import { config } from "@/data/config";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { cn } from "@/lib/utils";

const AboutSection = () => (
  <SectionWrapper id="about" className="min-h-screen px-4 py-28 md:px-8">
    <div className="mx-auto max-w-6xl">
      <SectionHeader id="about" title="About Me" className="static mb-12 md:mb-16" />
      <div className="grid items-center gap-12 lg:grid-cols-[23rem_1fr] lg:gap-20">
        <IdCard />
        <div>
          <p className="text-2xl font-semibold leading-snug md:text-3xl">{ABOUT.lead}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground md:text-lg">{ABOUT.body}</p>
          <dl className="mt-9 max-w-2xl divide-y divide-white/10 border-y border-white/10">
            {ABOUT.strengths.map((item) => (
              <div key={item.title} className="py-4 sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6">
                <dt className="font-semibold text-[#9fd8ff]">{item.title}</dt>
                <dd className="mt-1 text-muted-foreground sm:mt-0">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  </SectionWrapper>
);

const IdCard = () => {
  const { reducedMotion } = usePerfProfile();

  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const card = event.currentTarget;
    const box = card.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    card.style.setProperty("--ry", `${(x - 0.5) * 16}deg`);
    card.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
    card.style.setProperty("--mx", `${x * 100}%`);
    card.style.setProperty("--my", `${y * 100}%`);
  };
  const level = (event: PointerEvent<HTMLDivElement>) => {
    for (const name of ["--rx", "--ry", "--mx", "--my"]) event.currentTarget.style.removeProperty(name);
  };

  return (
    <div
      onPointerMove={tilt}
      onPointerLeave={level}
      className={cn(styles.panel, styles.card, "mx-auto w-full max-w-[23rem] overflow-hidden")}
    >
      <div className="mx-auto mt-4 h-2.5 w-16 rounded-full bg-black/70 ring-1 ring-white/15" />
      <div className="flex items-center gap-4 px-6 pb-5 pt-8">
        <Portrait lazy className="w-28" />
        <div className="min-w-0">
          <h3 className="font-display text-xl font-bold leading-tight">{config.author}</h3>
          <p className="mt-1.5 text-[#ffb86b]">{ID_CARD.role}</p>
        </div>
      </div>
      <dl className="space-y-3 border-t border-white/10 px-6 py-5 text-sm">
        {ID_CARD.fields.map((field) => (
          <div key={field.label} className="flex justify-between gap-4">
            <dt className="text-muted-foreground">{field.label}</dt>
            <dd className="text-right">{field.value}</dd>
          </div>
        ))}
      </dl>
      <div className={cn(styles.scan, "mx-6 mb-6 h-8 opacity-60")} aria-hidden="true" />
    </div>
  );
};

export default AboutSection;
