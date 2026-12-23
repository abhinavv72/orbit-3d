"use client";

import { motion } from "motion/react";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import CountUp from "../space/count-up";
import styles from "../space/space.module.css";
import { MISSION_STATS } from "@/data/about";
import { cn } from "@/lib/utils";

// Milliseconds, for the bars only; the labels carry the figures as measured.
const LATENCY = { before: 71000, after: 40 };

const MissionSection = () => (
  <SectionWrapper id="mission" className="min-h-screen px-4 py-28 md:px-8">
    <div className="mx-auto max-w-6xl">
      <SectionHeader
        id="mission"
        title="Mission Control"
        desc="What the work has added up to so far."
        className="static mb-12 md:mb-16"
      />
      <div className="grid gap-4 md:grid-cols-6">
        <div className={cn(styles.panel, "p-6 md:col-span-6 md:p-8 lg:col-span-4 lg:row-span-2")}>
          <h3 className="text-lg font-semibold md:text-xl">Critical API response time</h3>
          <p className="mt-3 font-display text-5xl font-bold text-[#ffb86b] md:text-7xl">
            30–40
            <span className="ml-2 text-2xl md:text-3xl">ms</span>
          </p>
          <div className="mt-8 space-y-5">
            <LatencyBar label="Before" shown="71 seconds" value={LATENCY.before} color="#5b7288" />
            <LatencyBar label="After" shown="30–40 ms" value={LATENCY.after} color="#ffb86b" />
          </div>
          <p className="mt-6 max-w-lg text-sm text-muted-foreground md:text-base">
            From over a minute to almost instant, by reworking MySQL and MariaDB schemas, indexes and data access.
          </p>
        </div>
        {MISSION_STATS.map((stat) => (
          <div key={stat.label} className={cn(styles.panel, "p-6 md:col-span-3 lg:col-span-2")}>
            <p className="font-display text-3xl font-bold md:text-4xl">
              {stat.prefix}<CountUp to={stat.value} />{stat.suffix}
            </p>
            <h3 className="mt-3 font-semibold">{stat.label}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{stat.detail}</p>
          </div>
        ))}
      </div>
    </div>
  </SectionWrapper>
);

const LatencyBar = ({ label, shown, value, color }: { label: string; shown: string; value: number; color: string }) => (
  <div>
    <div className="mb-1.5 flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums">{shown}</span>
    </div>
    <div className="h-2.5 rounded-full bg-white/5">
      <motion.div
        className="h-full origin-left rounded-full"
        style={{ width: `max(10px, ${(value / LATENCY.before) * 100}%)`, background: color }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      />
    </div>
  </div>
);

export default MissionSection;
