import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { PROJECTS, type Project } from "./data";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function ProjectsShowcase() {
  const [active, setActive] = useState<Project | null>(null);

  return (
    <section id="work" className="relative py-32 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full bg-purple/10 blur-[140px]" />
        <div className="absolute left-0 bottom-1/4 h-[500px] w-[500px] rounded-full bg-electric/10 blur-[140px]" />
      </div>

      <Container size="xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="text-eyebrow">01 / Work</span>
            <h2 className="mt-3 text-display-xl text-gradient">Selected work.</h2>
          </div>
          <p className="max-w-md text-lead">
            A curated set of things I've designed, built and shipped — from realtime infra to
            agentic AI. Click any card for the story.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 md:gap-10">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              onOpen={setActive}
            />
          ))}
        </div>
      </Container>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
