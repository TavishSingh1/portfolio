export type CategoryId =
  | "frontend"
  | "backend"
  | "database"
  | "cloud"
  | "ai"
  | "language"
  | "devops";

export interface Category {
  id: CategoryId;
  label: string;
  color: string;
  glow: string;
  description: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "language",
    label: "Languages",
    color: "oklch(0.72 0.22 350)",
    glow: "oklch(0.72 0.22 350 / 40%)",
    description: "The core alphabets I think in.",
  },
  {
    id: "frontend",
    label: "Frontend",
    color: "oklch(0.68 0.22 258)",
    glow: "oklch(0.68 0.22 258 / 40%)",
    description: "Interfaces with motion, taste and craft.",
  },
  {
    id: "backend",
    label: "Backend",
    color: "oklch(0.62 0.26 300)",
    glow: "oklch(0.62 0.26 300 / 40%)",
    description: "APIs, services and scalable systems.",
  },
  {
    id: "database",
    label: "Databases",
    color: "oklch(0.82 0.16 200)",
    glow: "oklch(0.82 0.16 200 / 40%)",
    description: "Structured, indexed, queried well.",
  },
  {
    id: "ai",
    label: "AI & Tools",
    color: "oklch(0.75 0.2 40)",
    glow: "oklch(0.75 0.2 40 / 40%)",
    description: "Models, retrieval, and developer AI.",
  },
  {
    id: "devops",
    label: "DevOps",
    color: "oklch(0.78 0.16 100)",
    glow: "oklch(0.78 0.16 100 / 40%)",
    description: "Shipping fast, safely, repeatably.",
  },
  {
    id: "cloud",
    label: "Cloud",
    color: "oklch(0.75 0.18 150)",
    glow: "oklch(0.75 0.18 150 / 40%)",
    description: "Serverless, containers, deployment.",
  },
];

export interface Skill {
  name: string;
  short: string;
  category: CategoryId;
  level: number; // 0-100
  years: number;
  note: string;
}

export const SKILLS: Skill[] = [
  // Languages
  { name: "Java", short: "Jv", category: "language", level: 88, years: 3, note: "OOP, Spring, backend systems." },
  { name: "Python", short: "Py", category: "language", level: 90, years: 3, note: "AI, scripting, FastAPI." },
  { name: "JavaScript", short: "Js", category: "language", level: 92, years: 3, note: "Everyday language of the web." },
  { name: "TypeScript", short: "Ts", category: "language", level: 88, years: 2, note: "Type-safe React & Node." },
  { name: "SQL", short: "Sq", category: "language", level: 85, years: 3, note: "Postgres, joins, indexing." },
  { name: "C", short: "C", category: "language", level: 80, years: 3, note: "Systems fundamentals." },
  { name: "C++", short: "C+", category: "language", level: 82, years: 3, note: "DSA, competitive practice." },

  // Frontend
  { name: "React", short: "Re", category: "frontend", level: 92, years: 2, note: "Hooks, patterns, ecosystem." },
  { name: "Tailwind CSS", short: "Tw", category: "frontend", level: 90, years: 2, note: "Design tokens as CSS." },
  { name: "HTML5", short: "Ht", category: "frontend", level: 94, years: 4, note: "Semantic, accessible markup." },
  { name: "CSS3", short: "Cs", category: "frontend", level: 90, years: 4, note: "Layout, animation, theming." },
  { name: "Vite", short: "Vi", category: "frontend", level: 86, years: 2, note: "Fast, modern build tool." },
  { name: "Framer Motion", short: "Fm", category: "frontend", level: 82, years: 1, note: "Physics-driven UI." },

  // Backend
  { name: "Node.js", short: "Nd", category: "backend", level: 88, years: 2, note: "REST APIs, async I/O." },
  { name: "Express.js", short: "Ex", category: "backend", level: 88, years: 2, note: "Server & middleware." },
  { name: "Spring Boot", short: "Sb", category: "backend", level: 78, years: 1, note: "Java enterprise backend." },
  { name: "REST APIs", short: "Ap", category: "backend", level: 90, years: 2, note: "Design & versioning." },

  // Databases
  { name: "PostgreSQL", short: "Pg", category: "database", level: 86, years: 2, note: "Relational workhorse." },
  { name: "MongoDB", short: "Mg", category: "database", level: 82, years: 2, note: "Document data model." },

  // AI & Dev Tools
  { name: "Claude Code", short: "Cc", category: "ai", level: 90, years: 1, note: "AI-assisted engineering." },
  { name: "Kiro", short: "Ki", category: "ai", level: 85, years: 1, note: "Spec-driven AI workflow." },
  { name: "LangChain", short: "Lc", category: "ai", level: 82, years: 1, note: "LLM orchestration." },
  { name: "FAISS", short: "Fa", category: "ai", level: 80, years: 1, note: "Vector similarity search." },
  { name: "FastAPI", short: "Ft", category: "ai", level: 84, years: 1, note: "Python AI backends." },
  { name: "Ollama", short: "Ol", category: "ai", level: 78, years: 1, note: "Local LLM runtime." },
  { name: "GitHub Copilot", short: "Cp", category: "ai", level: 88, years: 2, note: "Pair programmer." },

  // DevOps & Tools
  { name: "Git", short: "Gi", category: "devops", level: 92, years: 3, note: "Version control fluency." },
  { name: "GitHub", short: "Gh", category: "devops", level: 92, years: 3, note: "Collaboration & CI." },
  { name: "Docker", short: "Dk", category: "devops", level: 82, years: 2, note: "Reproducible environments." },
  { name: "Postman", short: "Pm", category: "devops", level: 88, years: 2, note: "API testing & docs." },
  { name: "Maven", short: "Mv", category: "devops", level: 78, years: 1, note: "Java build management." },
];
