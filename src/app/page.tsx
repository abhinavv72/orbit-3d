"use client";

import React from "react";
import SmoothScroll from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";
import AnimatedBackground from "@/components/animated-background";
import SkillsSection from "@/components/sections/skills";
import SkillGroups from "@/components/sections/skill-groups";
import ServicesSection from "@/components/sections/services";
import AchievementsSection from "@/components/sections/achievements";
import FlightNav from "@/components/space/flight-nav";
import ExperienceSection from "@/components/sections/experience";
import ProjectsSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import HeroSection from "@/components/sections/hero";
import MissionSection from "@/components/sections/mission";
import AboutSection from "@/components/sections/about";
import SpaceBackground from "@/components/space/space-background";

function MainPage() {
  return (
    <SmoothScroll>
      <SpaceBackground />
      <AnimatedBackground />
      <main className={cn("canvas-overlay-mode")}>
        <HeroSection />
        <MissionSection />
        <AboutSection />
        <SkillsSection />
        <SkillGroups />
        <ExperienceSection />
        <ProjectsSection />
        <ServicesSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <FlightNav />
    </SmoothScroll>
  );
}

export default MainPage;
