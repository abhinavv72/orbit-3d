import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button, buttonVariants } from "../ui/button";
import { File, Github, Linkedin } from "lucide-react";
import { usePreloader } from "../preloader";
import { BlurIn } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin } from "react-icons/si";
import { config } from "@/data/config";
import { HERO_INTRO } from "@/data/about";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;

const HeroSection = () => {
  const { isLoading } = usePreloader();

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-start",
            "px-6 pt-24 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  Hi, I am
                  <br className="md:hidden" />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <h1
                  className={cn(
                    "-ml-[3px] mt-2 text-transparent text-slate-800 text-left",
                    "font-bold text-[min(3.6rem,14.5vw)] sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] sm:leading-[1.05] md:leading-[1.05] lg:leading-[1.05] xl:leading-[1.05]",
                    "cursor-default text-edge-outline font-display "
                  )}
                >
                  {config.author.split(" ")[0]}
                  <br className="md:block hiidden" />
                  {config.author.split(" ")[1]}
                </h1>
              </Blur>
              {/* <div className="md:block hidden bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0 w-screen h-px animate-fade-right animate-glow" /> */}
              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start mt-2 md:mt-4 font-medium text-lg text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  {config.tagline}
                </p>
                <p className="mt-4 max-w-md text-base leading-relaxed text-zinc-300 md:text-lg">
                  {HERO_INTRO}
                </p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <Blur animate={!isLoading} delay={1.4}>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/profile"
                    className={cn(buttonVariants(), "bg-[#ffb86b] font-semibold text-[#1a0f05] hover:bg-[#ffc98d]")}
                  >
                    I&apos;m hiring
                  </Link>
                  <Link href="#services" className={buttonVariants({ variant: "outline" })}>
                    I need AI automation
                  </Link>
                </div>
              </Blur>
              <div className="md:self-start flex flex-wrap gap-3">
                <Link href="/resume" className={buttonVariants({ variant: "outline", className: "gap-2" })}>
                  <File size={18} />
                  Resume
                </Link>
                <Link href="#contact" className={buttonVariants({ variant: "outline" })}>
                  Contact
                </Link>
                <div className="flex items-center h-full gap-2">
                  <Link
                    href={config.social.github}
                    target="_blank"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiGithub size={24} />
                    </Button>
                  </Link>
                  <Link
                    href={config.social.linkedin}
                    target="_blank"
                    className="cursor-can-hover"
                  >
                    <Button variant={"outline"}>
                      <SiLinkedin size={24} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] hidden translate-x-[-50%] md:block">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
