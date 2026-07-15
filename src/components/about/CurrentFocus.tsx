import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui/GlassCard";

const stack = [
  "Java",
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Express.js",
  "Spring Boot",
  "FastAPI",
  "LangChain",
  "FAISS",
  "Ollama",
  "Claude Code",
  "PostgreSQL",
  "MongoDB",
  "Tailwind CSS",
  "Docker",
  "Git",
  "GitHub",
  "Vite",
];

const focusItems = [
  {
    title: "AI Engineering",
    body: "RAG pipelines, agentic workflows, and applied LLM systems that ship.",
  },
  {
    title: "Full Stack Development",
    body: "React, Node.js, and Spring Boot — end-to-end product engineering.",
  },
  {
    title: "Backend & Systems",
    body: "REST APIs, database design, and scalable service architecture.",
  },
  {
    title: "Product Thinking",
    body: "Clean architecture, developer tools, and cloud-native workflows.",
  },
];

export function CurrentFocus() {
  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <GlassCard className="h-full">
          <span className="text-eyebrow">What I focus on</span>
          <h4 className="mt-3 font-display text-2xl text-gradient">Building what matters.</h4>
          <ul className="mt-6 space-y-5">
            {focusItems.map((f, i) => (
              <motion.li
                key={f.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className="flex gap-4"
              >
                <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric shadow-glow" />
                <div>
                  <div className="text-sm font-semibold text-foreground">{f.title}</div>
                  <div className="text-sm text-muted-foreground">{f.body}</div>
                </div>
              </motion.li>
            ))}
          </ul>
        </GlassCard>
      </div>

      <div className="lg:col-span-3">
        <GlassCard variant="strong" className="h-full">
          <span className="text-eyebrow">Toolbox</span>
          <h4 className="mt-3 font-display text-2xl text-gradient">Tech I reach for.</h4>
          <div className="mt-6 flex flex-wrap gap-2">
            {stack.map((t, i) => (
              <motion.span
                key={t}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.02, duration: 0.4 }}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-foreground/85 hover:border-white/25 hover:bg-white/10 transition-colors"
              >
                {t}
              </motion.span>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
