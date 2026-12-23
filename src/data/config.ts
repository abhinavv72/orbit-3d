const config = {
  title: "Abhinav Srivastava | Full Stack & AI Engineer",
  description: {
    long: "Abhinav Srivastava, a Full Stack & AI Engineer building web platforms, AI agents and RAG assistants with .NET, Python, Java, Angular and React.",
    short:
      "Portfolio of Abhinav Srivastava, a Full Stack & AI Engineer building web platforms, AI agents and RAG assistants.",
  },
  keywords: [
    "Abhinav Srivastava",
    "portfolio",
    "Full Stack Engineer",
    "Full Stack Developer",
    "AI Engineer",
    "Generative AI",
    "AI agents",
    "RAG",
    "LLM",
    "Claude",
    "Gemini",
    "Google ADK",
    "Python",
    "FastAPI",
    ".NET",
    "Java",
    "Spring Boot",
    "React",
    "Angular",
  ],
  author: "Abhinav Srivastava",
  // hero line; reused as Person.description + llms.txt summary
  tagline: "Full Stack & AI Engineer",
  email: "abhinav.srivastava.tech@gmail.com",
  site: "https://abhinavsrivastava.pages.dev",

  // GitHub stars button in the header; set githubRepo to show it
  githubUsername: "abhinavv72",
  githubRepo: "",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    github: "https://github.com/abhinavv72",
    linkedin: "https://www.linkedin.com/in/abhinav-srivastava-023619205/",
    leetcode: "https://leetcode.com/2005212/",
    geeksforgeeks: "https://auth.geeksforgeeks.org/user/2005212/",
  },
};
export { config };
