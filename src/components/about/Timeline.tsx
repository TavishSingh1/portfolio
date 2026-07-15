import { motion } from "framer-motion";
import { GraduationCap, Rocket, Sparkles, Code2, Brain, Briefcase } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface TimelineItem {
  year: string;
  title: string;
  place: string;
  description: string;
  icon: LucideIcon;
}

const items: TimelineItem[] = [
  {
    year: "Early",
    title: "First lines of code",
    place: "School — self-taught",
    description: "Wrote my first programs in C and Python. Fell in love with building things from nothing.",
    icon: Code2,
  },
  {
    year: "2023",
    title: "B.Tech, Computer Science",
    place: "VIT Chennai",
    description: "Started my undergraduate journey in CSE. Focused on data structures, systems, and web development.",
    icon: GraduationCap,
  },
  {
    year: "2025",
    title: "Frontend Developer Intern",
    place: "Vitadata",
    description: "Built responsive React interfaces, reduced UI code duplication with modular Hooks, and integrated REST APIs.",
    icon: Briefcase,
  },
  {
    year: "2025",
    title: "AI + Full Stack builds",
    place: "Independent projects",
    description: "Shipped ForgeFlow — a multi-agent Spec-Driven Development platform — and an AI research assistant.",
    icon: Brain,
  },
  {
    year: "Now",
    title: "Building for scale",
    place: "VIT Chennai · Final years",
    description: "Deepening into product engineering, backend systems, and modern AI workflows.",
    icon: Rocket,
  },
  {
    year: "Next",
    title: "Software Engineer roles",
    place: "Open to opportunities",
    description: "Looking to contribute to teams that value engineering craft, product thinking, and shipping quality.",
    icon: Sparkles,
  },
];

export function Timeline() {
  return (
    <div className="relative">
      <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent md:left-1/2" />

      <ul className="space-y-8">
        {items.map((item, i) => {
          const Icon = item.icon;
          const isRight = i % 2 === 1;
          return (
            <motion.li
              key={item.year + item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0"
            >
              <div className="absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-background shadow-glow md:left-1/2 md:-translate-x-1/2">
                <Icon className="h-3.5 w-3.5 text-electric" />
              </div>

              <div
                className={
                  isRight
                    ? "md:col-start-2 md:pl-10"
                    : "md:col-start-1 md:pr-10 md:text-right"
                }
              >
                <div className="text-eyebrow text-cyan">{item.year}</div>
                <h4 className="mt-1 font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h4>
                <div className="mt-0.5 text-sm text-muted-foreground">{item.place}</div>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
