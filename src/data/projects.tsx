import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const PROJECT_SKILLS = {
  python: brand("Python", "python-mono.svg"),
  cpp: brand("C++20", "cplusplus-mono.svg"),
  fastapi: brand("FastAPI", "fastapi-mono.svg"),
  django: brand("Django", "django-mono.svg"),
  streamlit: brand("Streamlit", "streamlit-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  gemini: brand("Gemini / Google ADK", "gemini-mono.svg"),
  gcp: brand("Google Cloud", "gcp-mono.svg"),
  playwright: brand("Playwright", "playwright-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  claude: brand("Claude", "anthropic-mono.svg"),
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "resolvedesk",
    category: "AI support agent",
    title: "ResolveDesk",
    src: `${BASE_PATH}/resolvedesk/case.webp`,
    screenshots: ["case.webp", "queue.webp", "runs.webp"],
    skills: {
      frontend: [PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.fastapi, PROJECT_SKILLS.sqlite, PROJECT_SKILLS.claude, PROJECT_SKILLS.gemini],
    },
    live: "#",
    github: "https://github.com/abhinavv72/resolvedesk-support-agent",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An AI customer support agent that shows its evidence.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <SlideShow images={["case", "queue", "runs"].map((name) => `${BASE_PATH}/resolvedesk/${name}.webp`)} />
          <TypographyH3 className="my-4 mt-8">What it does</TypographyH3>
          <p className="font-mono mb-2">
            Takes a client&apos;s issue report, asks for what is missing, then searches code, runbooks, past cases and product data. It returns a diagnosis with a confidence level and a drafted reply.
          </p>
          <TypographyH3 className="my-4 mt-8">A person decides</TypographyH3>
          <p className="font-mono mb-2">
            Replies wait for a support team member. The fix loop writes a test, patches and re-tests, then opens a draft merge request only after approval. It never merges.
          </p>
          <TypographyH3 className="my-4 mt-8">Private by default</TypographyH3>
          <p className="font-mono mb-2">
            Emails, phone numbers, IDs and names are masked before text reaches a model. It can use Claude, Gemini or OpenAI, or run locally on a built-in rules engine. The demo uses made-up data.
          </p>
        </div>
      );
    },
  },
  {
    id: "nse-hft-lab",
    category: "AI trading simulator",
    title: "NSE HFT Lab",
    src: `${BASE_PATH}/nse-hft-lab/landing.jpg`,
    screenshots: ["landing.jpg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.ts],
      backend: [
        PROJECT_SKILLS.cpp,
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.fastapi,
        PROJECT_SKILLS.sqlite,
      ],
    },
    live: "https://nse-hft-lab.onrender.com/",
    github: "https://github.com/abhinavv72/nse-hft-lab",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An AI-powered trading simulator for the NSE stock market.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">What it does</TypographyH3>
          <p className="font-mono mb-2">
            A full-stack simulator with order matching in C++20, live
            market-data streaming over WebSockets, portfolio profit and loss,
            and AI-driven stock recommendations.
          </p>
          <TypographyH3 className="my-4 mt-8">Under the hood</TypographyH3>
          <p className="font-mono mb-2">
            The engine keeps an order book per symbol with price-time priority and partial fills. Every strategy order passes risk checks first, and recorded sessions can be replayed. It is an educational simulation and places no real orders.
          </p>
          <SlideShow images={[`${BASE_PATH}/nse-hft-lab/landing.jpg`]} />
        </div>
      );
    },
  },
  {
    id: "switchpilot",
    category: "AI agent",
    title: "SwitchPilot",
    src: `${BASE_PATH}/switchpilot/landing.jpg`,
    screenshots: ["landing.jpg"],
    skills: {
      frontend: [],
      backend: [PROJECT_SKILLS.gemini, PROJECT_SKILLS.python, PROJECT_SKILLS.fastapi, PROJECT_SKILLS.gcp],
    },
    live: "#",
    github: "https://github.com/abhinavv72/buildwithgemini-switchpilot",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            An AI job search copilot built with Google ADK and Gemini.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">What it does</TypographyH3>
          <p className="font-mono mb-2">
            Finds openings through public job APIs, compares them with a candidate&apos;s confirmed skills, and points out gaps instead of inventing experience.
          </p>
          <TypographyH3 className="my-4 mt-8">How it works</TypographyH3>
          <p className="font-mono mb-2">
            A FastAPI service connects the chat interface to an ADK agent on Vertex AI, with Memory Bank for long-term memory and Firestore for saved jobs.
          </p>
          <TypographyH3 className="my-4 mt-8">Human in the loop</TypographyH3>
          <p className="font-mono mb-2">
            Skills count as verified only after the user confirms them, and applications go through review with daily limits and duplicate checks.
          </p>
          <SlideShow images={[`${BASE_PATH}/switchpilot/landing.jpg`]} />
        </div>
      );
    },
  },
  {
    id: "mediassist",
    category: "Machine learning",
    title: "MediAssist",
    src: `${BASE_PATH}/mediassist/cover.svg`,
    screenshots: ["cover.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.streamlit],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.django],
    },
    // hosted Streamlit demo currently fails to start; restore its URL here once fixed
    live: "#",
    github: "https://github.com/abhinavv72/MediAssistML",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A machine-learning app that predicts multiple diseases.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Results</TypographyH3>
          <p className="font-mono mb-2">
            Reached 97.98% accuracy for breast cancer, 92.62% for heart disease
            and 92.55% for diabetes and Parkinson&apos;s.
          </p>
          <TypographyH3 className="my-4 mt-8">Publication</TypographyH3>
          <p className="font-mono mb-2">
            Published as the IEEE paper &ldquo;MediAssist – A Decision
            Tree-Based Chronic Disease Detection Model&rdquo; at ICIEM 2023.
          </p>
        </div>
      );
    },
  },
  {
    id: "careeros",
    category: "Workflow automation",
    title: "CareerOS",
    src: `${BASE_PATH}/careeros/cover.svg`,
    screenshots: ["cover.svg"],
    skills: {
      frontend: [],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.fastapi, PROJECT_SKILLS.sqlite, PROJECT_SKILLS.playwright, PROJECT_SKILLS.node],
    },
    live: "#",
    github: "https://github.com/abhinavv72/careeros-agent",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A local-first platform for organising a job search.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">What it does</TypographyH3>
          <p className="font-mono mb-2">
            Collects public job listings, removes duplicates, scores each role against a profile with an explainable breakdown, and tracks everything in a local dashboard.
          </p>
          <TypographyH3 className="my-4 mt-8">Grounded by design</TypographyH3>
          <p className="font-mono mb-2">
            Matching is rule-based and does not use an LLM. Answers come only from saved facts, and unknown answers are left for a person to resolve.
          </p>
          <TypographyH3 className="my-4 mt-8">Private and careful</TypographyH3>
          <p className="font-mono mb-2">
            Data stays on the user&apos;s own computer. Unattended submission is off by default, and CAPTCHAs and logins are never bypassed.
          </p>
        </div>
      );
    },
  },
];
export default projects;
