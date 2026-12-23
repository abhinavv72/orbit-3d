/** Business problems and how I would approach them. `proof` only states work already on this site. */
export const SERVICES: { id: string; problem: string; title: string; steps: string[]; proof: string; ask: string }[] = [
  {
    id: "documents", problem: "Paperwork takes too long", title: "Document automation",
    steps: ["Invoices, forms or PDFs arrive", "AI reads the fields you need", "Unclear items are flagged", "A person approves, your system updates"],
    proof: "At HighRadius I automated invoice workflows covering 1,000+ documents a week.",
    ask: "processing documents",
  },
  {
    id: "answers", problem: "People keep asking the same questions", title: "Assistant for your own documents",
    steps: ["Someone asks in plain language", "AI searches your approved documents", "It answers and links the source", "Unanswered questions go to a person"],
    proof: "At Osmosys I built Ask OQSHA, a chatbot that answers from approved safety procedures and links its sources.",
    ask: "answering repeated questions from our documents",
  },
  {
    id: "support", problem: "Support tickets pile up", title: "Support triage",
    steps: ["A ticket, email or chat comes in", "AI asks for missing details", "It investigates and cites evidence", "Your team approves the reply"],
    proof: "My project ResolveDesk does this end to end, on sample data.",
    ask: "handling support tickets",
  },
  {
    id: "reports", problem: "Reports take too long to write", title: "Report drafting",
    steps: ["Someone adds a photo or short notes", "AI fills in the report fields", "It asks for anything missing", "A person reviews and submits"],
    proof: "At Osmosys I built an assistant that turns a photo into a draft incident report for a person to review.",
    ask: "drafting reports",
  },
  {
    id: "data", problem: "Data is stuck in an old system", title: "Data migration and pipelines",
    steps: ["We map the old data to the new", "Agents and scripts convert it", "Every run is checked for gaps", "You switch over once it matches"],
    proof: "At Osmosys I built AI agents and reusable pipelines that move legacy data into a new platform.",
    ask: "moving data out of an old system",
  },
  {
    id: "workflow", problem: "Approvals and reminders get missed", title: "Workflow automation",
    steps: ["A request is raised", "Rules send it to the right person", "Reminders go out on time", "Everyone can see its status"],
    proof: "At Osmosys I designed a workflow and scheduling engine that 15+ modules run on.",
    ask: "automating approvals and reminders",
  },
];

export const APPROACH = [
  { title: "Show me the task", detail: "We walk through how it is done today and where the time goes." },
  { title: "Try a small sample", detail: "I build a narrow version on a few real examples, so you can judge it early." },
  { title: "Keep people in charge", detail: "AI drafts and suggests. Your team approves the steps that matter." },
  { title: "Connect and measure", detail: "Then it joins your tools, and we compare the time spent before and after." },
];
