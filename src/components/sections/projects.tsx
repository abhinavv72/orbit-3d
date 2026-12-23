"use client";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { FloatingDock } from "../ui/floating-dock";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

import projects, { Project } from "@/data/projects";
import { SectionHeader } from "./section-header";

import SectionWrapper from "../ui/section-wrapper";
import Globe from "../space/globe";
import styles from "../space/space.module.css";
import { PROJECT_PLANETS } from "@/data/journey";
import { cn } from "@/lib/utils";

const ProjectsSection = () => {
  const [featured, ...others] = projects;
  return (
    <SectionWrapper id="projects" className="px-4 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader id="projects" title="Projects" desc="Five worlds I built. Land on one to look around." className="static mb-10 md:mb-14" />
        <ProjectPlanet project={featured} featured />
        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" className="!pointer-events-none absolute inset-x-0 top-6 hidden h-32 w-full lg:block" aria-hidden="true">
            <path d="M0 95C200 10 330 20 500 60S800 110 1000 20" fill="none" stroke="#9fd8ff" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="3 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {others.map((project) => (
            <ProjectPlanet key={project.id} project={project} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

const ProjectPlanet = ({ project, featured = false }: { project: Project; featured?: boolean }) => {
  const { planet, line } = PROJECT_PLANETS[project.id];
  return (
    <div className={cn("relative", featured && cn(styles.panel, "p-6 md:p-10"))}>
    <ResponsiveDialog>
      <ResponsiveDialogTrigger
        className={cn(
          styles.planetButton,
          "relative w-full rounded-2xl text-left outline-none focus-visible:ring-2 focus-visible:ring-[#ffb86b]",
          featured
            ? "grid items-center gap-8 md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_minmax(0,24rem)] lg:gap-12"
            : "flex items-center gap-5 sm:flex-col sm:items-start"
        )}
      >
        <Globe planet={planet} size={featured ? "clamp(7rem, 16vw, 12rem)" : "clamp(5.5rem, 11vw, 9rem)"} />
        <span className="block min-w-0">
          <span className={cn("block font-display font-bold", featured ? "text-2xl md:text-4xl" : "text-lg md:text-xl")}>{project.title}</span>
          <span className="mt-1.5 block text-sm text-[#9fd8ff]">{project.category}</span>
          <span className={cn("mt-3 block leading-relaxed text-zinc-300", featured ? "max-w-md md:text-lg" : "text-sm")}>{line}</span>
          <span className="mt-4 block text-sm font-semibold text-[#ffb86b]">See how it works</span>
        </span>
        {featured && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.src} alt="" width={1280} height={800} loading="lazy" className="hidden rounded-lg ring-1 ring-white/15 lg:block" />
        )}
      </ResponsiveDialogTrigger>

        <ResponsiveDialogContent className="md:max-w-4xl md:h-[85vh] md:!flex md:flex-col md:overflow-hidden md:p-0 md:gap-0">
          {/* Sticky header */}
          <div className="shrink-0 border-b border-border bg-background px-8 py-5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 min-w-0">
                <ResponsiveDialogTitle className="font-display text-xl md:text-2xl font-bold text-foreground tracking-tight truncate">
                  {project.title}
                </ResponsiveDialogTitle>
                <span className="hidden md:inline shrink-0 text-[11px] uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-0.5">
                  {project.category}
                </span>
              </div>
              <div className="shrink-0 flex items-center gap-4">
                {project.github && project.github !== "#" && (
                  <Link
                    href={project.github}
                    target="_blank"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors underline underline-offset-2"
                  >
                    Source
                  </Link>
                )}
                {project.live && project.live !== "#" && (
                  <Link href={project.live} target="_blank">
                    <button className="group flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full hover:bg-primary/80 transition-colors">
                      Visit
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Scrollable content */}
          <ScrollArea className="flex-1" type="always" data-lenis-prevent>
            <div className="px-8 py-8">
              <AfterOpen>
              {/* Tech stack */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex flex-col md:flex-row gap-6 md:gap-10 mb-10"
              >
                {project.skills.frontend?.length > 0 && (
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                      Frontend
                    </span>
                    <FloatingDock items={project.skills.frontend} />
                  </div>
                )}
                {project.skills.backend?.length > 0 && (
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                      Backend
                    </span>
                    <FloatingDock items={project.skills.backend} />
                  </div>
                )}
              </motion.div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-10" />

              {/* Project content */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {project.content}
              </motion.div>
              </AfterOpen>
            </div>
          </ScrollArea>

        </ResponsiveDialogContent>
    </ResponsiveDialog>
      <p className={cn("mt-4 flex gap-5 text-sm font-semibold", featured && "md:mt-6")}>
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`} className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
            Code <ArrowUpRight size={14} />
          </a>
        )}
        {project.live !== "#" && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`} className="inline-flex items-center gap-1 underline-offset-4 hover:underline">
            Live demo <ArrowUpRight size={14} />
          </a>
        )}
      </p>
    </div>
  );
};

/** Lets the pop-up finish opening before its pictures and icons are built. */
const AfterOpen = ({ children }: { children: React.ReactNode }) => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setShow(true), 220);
    return () => window.clearTimeout(timer);
  }, []);
  return show ? <>{children}</> : null;
};

export default ProjectsSection;
