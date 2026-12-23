import Portrait from "@/components/ui/portrait";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { config } from "@/data/config";
import { EXPERIENCE, SKILLS } from "@/data/constants";
import { ACHIEVEMENTS, PROJECT_PLANETS, ROLE_WINS, SKILL_GROUPS } from "@/data/journey";
import projects from "@/data/projects";
import CopySummary from "./copy-summary";

export const metadata: Metadata = {
  title: "Quick profile | Abhinav Srivastava",
  description: "Abhinav Srivastava on one page: experience, tech stack, projects, awards and contact details.",
};

const RESUME = "/Abhinav_Srivastava_Resume.pdf";
const FACTS = [
  { label: "Now", value: "Associate Software Engineer, Osmosys" },
  { label: "Location", value: "Hyderabad, India" },
  { label: "Education", value: "B.Tech Computer Science, KIIT, CGPA 9.09" },
  { label: "Focus", value: "Full-stack platforms, AI agents, RAG" },
];

const summary = [
  `${config.author}, ${config.tagline}`,
  ...FACTS.map((f) => `${f.label}: ${f.value}`),
  "",
  ...EXPERIENCE.map((role) => `${role.title}, ${role.company} (${role.periods[0].start} – ${role.periods[0].end}): ${ROLE_WINS[role.id].wins.map((w) => `${w.value} ${w.label}`).join("; ")}`),
  "",
  ...SKILL_GROUPS.map((g) => `${g.title}: ${g.skills.map((s) => SKILLS[s].label).join(", ")}`),
  "",
  `Email: ${config.email}`,
  `LinkedIn: ${config.social.linkedin}`,
  `GitHub: ${config.social.github}`,
].join("\n");

const Heading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-4 border-b border-white/10 pb-2 text-lg font-bold text-[#9fd8ff]">{children}</h2>
);

/** Everything a recruiter needs on one light page: no 3D and no loading screen. */
export default function ProfilePage() {
  return (
    <main className="mx-auto max-w-6xl px-5 pb-16 pt-24 md:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
        <Portrait className="mt-6 w-36 md:w-48" />
        <div>
          <h1 className="font-display text-3xl font-bold leading-tight md:text-5xl">{config.author}</h1>
          <p className="mt-2 max-w-2xl text-lg text-zinc-300">
            {config.tagline}. I build web platforms end to end, and the AI agents and document assistants that run inside them.
          </p>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={RESUME} download className="inline-flex min-h-10 items-center gap-2 rounded-md bg-[#ffb86b] px-4 text-sm font-semibold text-[#1a0f05] transition-colors hover:bg-[#ffc98d]">
          <Download size={16} /> Download resume
        </a>
        <a href={`mailto:${config.email}`} className="inline-flex min-h-10 items-center gap-2 rounded-md border border-white/20 px-4 text-sm font-semibold transition-colors hover:bg-white/5">
          <Mail size={16} /> Email me
        </a>
        <CopySummary text={summary} />
        {[["LinkedIn", config.social.linkedin], ["GitHub", config.social.github]].map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1 px-2 text-sm font-semibold underline-offset-4 hover:underline">
            {label} <ArrowUpRight size={14} />
          </a>
        ))}
      </div>

      <dl className="mt-8 grid gap-x-8 gap-y-4 border-y border-white/10 py-5 sm:grid-cols-2 lg:grid-cols-4">
        {FACTS.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm text-muted-foreground">{fact.label}</dt>
            <dd className="mt-0.5 text-sm font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <section>
          <Heading>Experience</Heading>
          <ol className="space-y-6">
            {EXPERIENCE.map((role) => (
              <li key={role.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">{role.title}, {ROLE_WINS[role.id].short}</h3>
                  <span className="text-sm text-muted-foreground">{role.periods[0].start} – {role.periods[0].end}</span>
                </div>
                <p className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                  {ROLE_WINS[role.id].wins.map((win) => (
                    <span key={win.label}><strong className="text-[#ffb86b]">{win.value}</strong> {win.label}</span>
                  ))}
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-zinc-300">
                  {role.description.slice(0, 4).map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <Heading>Tech stack</Heading>
          <dl className="space-y-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title}>
                <dt className="text-sm text-muted-foreground">{group.title}</dt>
                <dd className="mt-0.5 text-sm font-medium leading-relaxed">{group.skills.map((s) => SKILLS[s].label).join(", ")}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10">
            <Heading>Awards and proof</Heading>
            <ul className="space-y-3 text-sm">
              {ACHIEVEMENTS.map((item) => (
                <li key={item.id} className="flex justify-between gap-4">
                  <span><strong className="font-semibold">{item.name}</strong><span className="block text-muted-foreground">{item.kind}</span></span>
                  {item.link && (
                    <a href={item.link.href} target="_blank" rel="noopener noreferrer" aria-label={`${item.name}: ${item.link.label}`} className="shrink-0 text-[#ffb86b] underline-offset-4 hover:underline">See it</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section className="mt-12">
        <Heading>Projects</Heading>
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.id}>
              <h3 className="font-semibold">{project.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-300">{PROJECT_PLANETS[project.id].line}</p>
              <p className="mt-2 flex gap-4 text-sm font-semibold text-[#ffb86b]">
                {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} source code`} className="underline-offset-4 hover:underline">Code</a>}
                {project.live !== "#" && <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.title} live demo`} className="underline-offset-4 hover:underline">Live demo</a>}
              </p>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-12 text-sm text-muted-foreground">
        Want the full tour? <Link href="/" className="font-semibold text-foreground underline underline-offset-4">Explore the 3D site</Link>
      </p>
    </main>
  );
}
