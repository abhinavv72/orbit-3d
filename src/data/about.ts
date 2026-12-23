export const HERO_INTRO =
  "I build full-stack products and the AI agents and RAG assistants inside them, from database to interface. I also help businesses automate repetitive work with AI.";

export const MISSION_STATS: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}[] = [
  { value: 14000, suffix: "+", label: "Users supported", detail: "On a Training Management platform" },
  { value: 15, suffix: "+", label: "Modules on one engine", detail: "A reusable .NET 8 workflow and scheduling engine" },
  { value: 60, prefix: "~", suffix: "%", label: "Less maintenance effort", detail: "From that shared workflow engine" },
  { value: 1000, suffix: "+", label: "Documents a week", detail: "Automated invoice processing at HighRadius" },
  { value: 800, suffix: "+", label: "DSA problems solved", detail: "On LeetCode" },
];

export const ID_CARD = {
  role: "Full Stack & AI Engineer",
  fields: [
    { label: "Base", value: "Hyderabad, India" },
    { label: "Crew", value: "Osmosys, since Jan 2024" },
    { label: "Training", value: "B.Tech, Computer Science" },
    { label: "Academy", value: "KIIT, 2020 to 2024" },
    { label: "CGPA", value: "9.09" },
  ],
};

export const ABOUT = {
  lead: "I like building the whole product, and taking its AI past the demo to people who rely on it.",
  body: "At Osmosys I work on OQSHA, a workplace safety platform. I have built a workflow engine that 15+ modules run on, a training platform for 14,000+ users, a chatbot that answers from approved safety procedures and an assistant that drafts incident reports. People stay in the loop at each step that matters.",
  strengths: [
    { title: "Full-stack engineering", detail: ".NET 8, FastAPI, Spring Boot, Angular and React" },
    { title: "Generative AI and agents", detail: "Claude, Gemini, Google ADK, RAG, guardrails and evaluation" },
    { title: "Data engineering", detail: "ETL pipelines, legacy migration, schema design and query tuning" },
    { title: "What draws me in", detail: "Enterprise applications, document intelligence, archival systems and very large datasets" },
    { title: "Outside work", detail: "Building agents of my own, contributing fixes to open source and solving algorithm problems" },
  ],
};
