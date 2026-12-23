"use client";

import { useState } from "react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { APPROACH, SERVICES } from "@/data/services";
import styles from "../space/space.module.css";
import { cn } from "@/lib/utils";

const ServicesSection = () => {
  const [selected, setSelected] = useState(0);
  const active = SERVICES[selected];

  const ask = () => {
    window.dispatchEvent(new CustomEvent("contact:draft", {
      detail: `Hi Abhinav, I'd like help with ${active.ask}. Today we do it like this: `,
    }));
  };

  return (
    <SectionWrapper id="services" className="px-4 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="services" title="AI for Business" desc="I help businesses automate repetitive work with AI. What is slowing you down?" className="static mb-10 md:mb-14" />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[21rem_1fr] lg:gap-10">
          <div role="group" aria-label="Business problems" className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
            {SERVICES.map((service, i) => (
              <button
                key={service.id}
                type="button"
                aria-pressed={i === selected}
                onClick={() => setSelected(i)}
                className={cn(
                  "rounded-lg px-4 py-3 text-left transition-colors",
                  i === selected ? "bg-[#ffb86b] font-semibold text-[#1a0f05]" : "text-zinc-300 hover:bg-white/5 hover:text-white"
                )}
              >
                {service.problem}
              </button>
            ))}
          </div>
          <div className={cn(styles.panel, "min-w-0 p-6 md:p-8")} aria-live="polite">
            <h3 className="text-xl font-bold md:text-2xl">{active.title}</h3>
            <ol key={active.id} className={cn(styles.flow, "mt-8 grid gap-6 md:grid-cols-4 md:gap-4")}>
              {active.steps.map((step) => (
                <li key={step} className="relative flex items-center gap-4 md:block">
                  <span className={styles.flowDot} aria-hidden="true" />
                  <span className="block text-sm leading-relaxed md:mt-5 md:pr-2">{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 border-t border-white/10 pt-6 leading-relaxed text-zinc-300">
              <span className="font-semibold text-[#9fd8ff]">Where I have done this: </span>
              {active.proof}
            </p>
            <a href="#contact" onClick={ask} className="mt-6 inline-flex min-h-11 items-center rounded-md bg-[#ffb86b] px-5 font-semibold text-[#1a0f05] transition-colors hover:bg-[#ffc98d]">
              Ask me about this
            </a>
          </div>
        </div>
        <h3 className="mt-20 text-2xl font-bold md:text-3xl">How we would start</h3>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {APPROACH.map((step, i) => (
            <li key={step.title} className="border-t border-white/15 pt-4">
              <span className="text-sm text-[#9fd8ff]">Step {i + 1}</span>
              <h4 className="mt-1 font-semibold">{step.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </SectionWrapper>
  );
};

export default ServicesSection;
