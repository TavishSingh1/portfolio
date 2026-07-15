import cover1 from "@/assets/project-1.jpg";
import cover2 from "@/assets/project-2.jpg";
import cover3 from "@/assets/project-3.jpg";
import cover4 from "@/assets/project-4.jpg";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  cover: string;
  gallery: string[];
  tech: string[];
  github?: string;
  demo?: string;
  overview: string;
  architecture: string;
  features: string[];
  lessons: string[];
  accent: "blue" | "purple" | "cyan" | "aurora";
}

export const PROJECTS: Project[] = [
  {
    slug: "forgeflow",
    title: "ForgeFlow",
    tagline: "AI Multi-Agent Spec-Driven Development Platform.",
    year: "2025",
    role: "Solo build · Flagship project",
    cover: cover1,
    gallery: [cover1, cover2, cover4],
    tech: ["React", "Node.js", "Express.js", "PostgreSQL", "Docker", "Claude Code", "Kiro"],
    github: "https://github.com/TavishSingh1/forgeflow",
    demo: "https://forgeflow.dev",
    accent: "purple",
    overview:
      "ForgeFlow is a full-stack AI-powered Spec-Driven Development platform where software evolves through three living specifications: Requirements, Design, and Tasks. Every artifact is generated, refined, and implemented by a coordinated team of AI agents — with the human in the loop at every checkpoint.",
    architecture:
      "A React frontend talks to a Node.js + Express API, backed by PostgreSQL for spec versioning and Docker for isolated agent runners. An orchestrator dispatches work across specialized agents — Product Manager, System Architect, Backend Engineer, Frontend Engineer, QA Engineer, and Code Reviewer — using Claude Code and Kiro under the hood. Each agent has scoped tools and returns structured, reviewable output.",
    features: [
      "Multi-agent workflow: PM · Architect · Backend · Frontend · QA · Reviewer",
      "Automated specification generation (Requirements → Design → Tasks)",
      "AI-assisted implementation with human checkpoints",
      "Auto-generated documentation kept in sync with code",
      "Production-ready architecture with typed APIs and versioned specs",
      "Modern engineering workflow: PR-first, review-first, spec-first",
    ],
    lessons: [
      "Specifications are the real product — code is a downstream artifact.",
      "Agents work best when their tools and outputs are strictly typed.",
      "Human review checkpoints turn autonomy into trust.",
    ],
  },
  {
    slug: "ai-research-assistant",
    title: "AI Research Assistant",
    tagline: "RAG-powered assistant for document search and Q&A.",
    year: "2025",
    role: "Solo build",
    cover: cover2,
    gallery: [cover2, cover1, cover4],
    tech: ["React", "FastAPI", "LangChain", "FAISS", "Python"],
    github: "https://github.com/TavishSingh1/ai-research-assistant",
    accent: "blue",
    overview:
      "An AI-powered research assistant that ingests documents, performs semantic search, and answers questions with retrieval-augmented generation. Built to explore how far a clean RAG pipeline can go when every layer is tuned deliberately.",
    architecture:
      "A React frontend streams responses from a FastAPI backend. LangChain orchestrates the retrieval and generation pipeline; FAISS handles vector similarity over embedded document chunks. Ingestion, chunking, and retrieval are decoupled so each stage can be swapped or benchmarked independently.",
    features: [
      "Document ingestion and chunking pipeline",
      "Vector search with FAISS over dense embeddings",
      "Retrieval-augmented generation (RAG) with source citations",
      "Streaming answers with a responsive React UI",
      "Modular FastAPI backend ready for model swaps",
    ],
    lessons: [
      "Retrieval quality matters more than model size for most tasks.",
      "Chunking strategy is where RAG pipelines quietly succeed or fail.",
      "Streaming responses transforms perceived latency.",
    ],
  },
  {
    slug: "fitness-tracker",
    title: "Fitness Tracker",
    tagline: "Full-stack workout logging with analytics dashboards.",
    year: "2024",
    role: "Full stack · Solo build",
    cover: cover3,
    gallery: [cover3, cover1, cover2],
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Chart.js"],
    github: "https://github.com/TavishSingh1/fitness-tracker",
    accent: "cyan",
    overview:
      "A complete fitness tracking platform where users can log workouts, monitor progress over time, and visualize their journey through interactive dashboards. Built end-to-end — from schema design to responsive UI.",
    architecture:
      "React on the frontend, Node.js and Express on the API, MongoDB for flexible workout data, and JWT-based authentication for secure sessions. Chart.js powers the analytics dashboards with interactive progress views.",
    features: [
      "Secure authentication with JWT",
      "Workout logging with sets, reps, and personal records",
      "REST APIs for all data operations",
      "Interactive charts for progress analytics",
      "Fully responsive UI across devices",
    ],
    lessons: [
      "Auth is a feature — get JWT flows right on day one.",
      "Small, focused REST endpoints are easier to evolve than clever ones.",
      "Users trust charts more when they can drill in and out.",
    ],
  },
];

// Kept for future project addition
export const _reserved = cover4;
