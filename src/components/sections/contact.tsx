"use client";

import { ArrowUpRight } from "lucide-react";
import ContactForm from "../ContactForm";
import { config } from "@/data/config";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import styles from "../space/space.module.css";
import { cn } from "@/lib/utils";

const CHANNELS = [
  { label: "Email", value: config.email, href: `mailto:${config.email}` },
  { label: "LinkedIn", value: "abhinav-srivastava", href: config.social.linkedin },
  { label: "GitHub", value: config.githubUsername, href: config.social.github },
  { label: "LeetCode", value: "2005212", href: config.social.leetcode },
  { label: "Resume", value: "View or download", href: "/resume" },
];

const ContactSection = () => (
  <SectionWrapper id="contact" className="min-h-screen px-4 pb-48 pt-28 md:px-8">
    <div className="mx-auto max-w-6xl">
      <SectionHeader id="contact" title="Send Transmission" desc="Hiring, or something to automate? I'm listening." className="static mb-10 md:mb-16" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-8">
        <div className={cn(styles.panel, "min-w-0 p-6 md:p-8")}>
          <ContactForm />
        </div>
        <div className={cn(styles.panel, "min-w-0 p-6 md:p-8")}>
          <h3 className="text-xl font-bold">Direct channels</h3>
          <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
            {CHANNELS.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(channel.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center justify-between gap-3 py-4"
                >
                  <span className="text-muted-foreground">{channel.label}</span>
                  <span className="flex min-w-0 items-center gap-1.5 text-right text-sm transition-colors sm:text-base group-hover:text-[#ffb86b]">
                    <span className="[overflow-wrap:anywhere]">{channel.value}</span>
                    <ArrowUpRight size={16} className="hidden shrink-0 sm:block" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Based in Hyderabad, India.</p>
        </div>
      </div>
    </div>
  </SectionWrapper>
);

export default ContactSection;
