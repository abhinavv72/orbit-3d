import { SkillNames } from "./constants";

/** Stops on the scroll flight, in page order. Ids match the section ids. */
export const STOPS = [
  { id: "hero", label: "Launch" },
  { id: "mission", label: "Mission control" },
  { id: "about", label: "About me" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "AI for business" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const SKILL_GROUPS: { title: string; note: string; skills: SkillNames[] }[] = [
  {
    title: "AI and agents",
    note: "RAG, multi-agent systems with Google ADK, guardrails and evaluation",
    skills: [SkillNames.CLAUDE, SkillNames.GEMINI, SkillNames.PYTHON],
  },
  {
    title: "Backend",
    note: "APIs, workflow engines, scheduling and event-driven notifications",
    skills: [SkillNames.DOTNET, SkillNames.CSHARP, SkillNames.FASTAPI, SkillNames.SPRING, SkillNames.JAVA, SkillNames.DJANGO, SkillNames.NODEJS, SkillNames.CPP],
  },
  {
    title: "Frontend",
    note: "Enterprise dashboards and live data interfaces",
    skills: [SkillNames.ANGULAR, SkillNames.REACT, SkillNames.TS, SkillNames.JS],
  },
  {
    title: "Data",
    note: "Schema design, query tuning, ETL and legacy migration",
    skills: [SkillNames.MYSQL, SkillNames.MARIADB, SkillNames.POSTGRES, SkillNames.MONGODB],
  },
  {
    title: "Cloud and delivery",
    note: "Containers, pipelines and serverless services",
    skills: [SkillNames.AWS, SkillNames.GCP, SkillNames.DOCKER, SkillNames.GITLAB, SkillNames.GIT],
  },
];

/** Key wins per role, keyed by EXPERIENCE id. `size` is the planet's width in px. */
export const ROLE_WINS: Record<number, { short: string; planet: string; size: number; wins: { value: string; label: string }[] }> = {
  1: {
    short: "Osmosys", planet: "ember", size: 132,
    wins: [
      { value: "71 s → 30–40 ms", label: "critical API response time" },
      { value: "14,000+", label: "users on the training platform" },
      { value: "15+", label: "modules on one workflow engine" },
    ],
  },
  2: {
    short: "HighRadius", planet: "ice", size: 96,
    wins: [
      { value: "1,000+", label: "documents processed a week" },
      { value: "15%", label: "better automation efficiency" },
      { value: "3rd place", label: "in the capstone hackathon" },
    ],
  },
  3: {
    short: "Accenture", planet: "violet", size: 72,
    wins: [{ value: "15%", label: "better API response time" }],
  },
};

/** `x` and `y` are percentages of the star map. */
export const ACHIEVEMENTS: {
  id: string; name: string; kind: string; detail: string; x: number; y: number;
  link?: { href: string; label: string };
}[] = [
  {
    id: "garuda", name: "Garuda Annual Award", kind: "Osmosys, FY 2025–26",
    detail: "Annual award from Osmosys, where I build OQSHA's AI and platform features.",
    x: 50, y: 14,
    link: { href: "https://drive.google.com/file/d/1lYxYUZ623DpdffnCsmZ8JASLGW68dts-/view?usp=sharing", label: "View certificate" },
  },
  {
    id: "quarterly", name: "Quarterly Excellence Award", kind: "Osmosys",
    detail: "Quarterly recognition from Osmosys, alongside the annual award.",
    x: 82, y: 32,
  },
  {
    id: "ieee", name: "IEEE paper", kind: "ICIEM 2023",
    detail: "“MediAssist – A Decision Tree-Based Chronic Disease Detection Model”, on predicting chronic disease with machine learning.",
    x: 70, y: 68,
    link: { href: "https://github.com/abhinavv72/MediAssistML", label: "See the models" },
  },
  {
    id: "hackathon", name: "3rd place, capstone hackathon", kind: "HighRadius",
    detail: "Ranked third in the HighRadius Project Capstone Hackathon.",
    x: 38, y: 84,
  },
  {
    id: "opensource", name: "Merged open-source fix", kind: "RhinoTape, December 2026",
    detail: "Fixed two reported bugs in a Python toolkit for testing LLM calls: missed end-of-stream events and false repetition warnings. Shipped with offline tests.",
    x: 14, y: 60,
    link: { href: "https://github.com/Hoaiduc195/rhinotape/pull/193", label: "Read the pull request" },
  },
  {
    id: "leetcode", name: "800+ problems solved", kind: "LeetCode",
    detail: "Steady practice in data structures and algorithms, mostly in C++.",
    x: 20, y: 26,
    link: { href: "https://leetcode.com/2005212/", label: "LeetCode profile" },
  },
];

/** Planet look for each project, keyed by project id. */
export const PROJECT_PLANETS: Record<string, { planet: string; line: string }> = {
  resolvedesk: { planet: "ember", line: "Investigates support tickets, cites its evidence and drafts a reply for a person to approve." },
  "nse-hft-lab": { planet: "gold", line: "Trading simulator with a C++20 matching engine, live order books and news sentiment." },
  switchpilot: { planet: "ice", line: "Job search copilot on Google ADK and Gemini that never invents experience." },
  mediassist: { planet: "moss", line: "Disease prediction models behind my IEEE paper." },
  careeros: { planet: "violet", line: "Local-first job search workspace with explainable matching." },
};
