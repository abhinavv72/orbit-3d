"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { usePerfProfile } from "@/hooks/use-perf-profile";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

/** Fades a section in once. Scaling it with every scroll step made the browser redraw all its text. */
const SectionWrapper = ({ id, className, children, ...props }: SectionWrapperProps) => {
  const { reducedMotion } = usePerfProfile();
  return (
    <section id={id} className={cn("relative", className)} {...props}>
      <motion.div
        className="w-full h-full"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -12% 0px" }}
        transition={{ duration: reducedMotion ? 0 : 0.6 }}
      >
        {children}
      </motion.div>
    </section>
  );
};

export default SectionWrapper;
