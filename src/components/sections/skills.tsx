"use client";

import { useEffect } from "react";
import { Box } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { enableFull3D, usePerfProfile } from "@/hooks/use-perf-profile";
import { useSceneStatus } from "@/lib/scene-health";

/**
 * Stage for the 3D keyboard. The same skills follow as readable HTML in
 * SkillGroups, so without 3D this shrinks to just the heading.
 */
const SkillsSection = () => {
  const { disable3D, lite, lowEnd, ready, reducedMotion } = usePerfProfile();
  const sceneStatus = useSceneStatus();
  const showGrid = !ready || disable3D || sceneStatus !== "ready";

  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [showGrid]);

  return (
    <SectionWrapper
      id="skills"
      className={showGrid
        ? "w-full pt-28"
        : "w-full h-[150dvh] pointer-events-none"}
    >
      <SectionHeader
        id="skills"
        title="Tech Stack"
        desc={showGrid ? "Tools I build with" : undefined}
        className={showGrid ? "static mb-0" : undefined}
      />
      {ready && lite && !lowEnd && !reducedMotion && sceneStatus !== "failed" && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={enableFull3D}
            className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-md border border-[#9fd8ff]/40 bg-[#0a121e] px-4 text-sm font-semibold text-[#9fd8ff]"
          >
            <Box size={16} aria-hidden="true" /> See my skills in 3D
          </button>
        </div>
      )}
      {ready && !disable3D && showGrid && sceneStatus !== "failed" && (
        <p className="mt-6 text-center text-sm font-semibold text-[#9fd8ff]" role="status">Loading 3D…</p>
      )}
    </SectionWrapper>
  );
};

export default SkillsSection;
