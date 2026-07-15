import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Github, Play, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "./data";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "features", label: "Features" },
  { id: "tech", label: "Tech stack" },
  { id: "screens", label: "Screenshots" },
  { id: "lessons", label: "Lessons" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [tab, setTab] = useState<TabId>("overview");

  useEffect(() => {
    if (project) setTab("overview");
  }, [project]);

  return (
    <Dialog.Root open={Boolean(project)} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {project && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-[100] bg-background/70 backdrop-blur-xl"
              />
            </Dialog.Overlay>

            <Dialog.Content asChild>
              <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="fixed inset-4 z-[110] flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-background shadow-premium md:inset-8 lg:inset-12"
              >
                <Dialog.Title className="sr-only">{project.title}</Dialog.Title>
                <Dialog.Description className="sr-only">{project.tagline}</Dialog.Description>

                {/* Hero */}
                <div className="relative h-56 shrink-0 overflow-hidden md:h-72">
                  <img
                    src={project.cover}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                  <button
                    onClick={onClose}
                    className="glass absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full hover:bg-white/10"
                    aria-label="Close"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-eyebrow text-cyan">
                        {project.year} · {project.role}
                      </div>
                      <h3 className="mt-2 font-display text-3xl font-semibold text-gradient md:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 max-w-xl text-sm text-muted-foreground">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium text-white shadow-glow [background:var(--gradient-primary)] hover:brightness-110"
                        >
                          <Play className="h-3.5 w-3.5" /> Live demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm font-medium text-foreground/90 hover:bg-white/10"
                        >
                          <Github className="h-3.5 w-3.5" /> GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div className="border-b border-white/10 px-4 md:px-8">
                  <div className="flex gap-1 overflow-x-auto py-3">
                    {tabs.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTab(t.id)}
                        className={cn(
                          "relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                          tab === t.id
                            ? "text-foreground"
                            : "text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {tab === t.id && (
                          <motion.span
                            layoutId="modal-tab"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                            className="absolute inset-0 -z-10 rounded-full bg-white/10"
                          />
                        )}
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto px-4 py-8 md:px-10 md:py-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={tab}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="mx-auto max-w-3xl"
                    >
                      {tab === "overview" && (
                        <p className="text-lead">{project.overview}</p>
                      )}

                      {tab === "architecture" && (
                        <div className="space-y-4">
                          <p className="text-lead">{project.architecture}</p>
                        </div>
                      )}

                      {tab === "features" && (
                        <ul className="space-y-3">
                          {project.features.map((f, i) => (
                            <motion.li
                              key={f}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                            >
                              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-electric shadow-glow" />
                              <span className="text-foreground/90">{f}</span>
                            </motion.li>
                          ))}
                        </ul>
                      )}

                      {tab === "tech" && (
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((t, i) => (
                            <motion.span
                              key={t}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.03 }}
                              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-foreground/90 hover:border-white/25 hover:bg-white/10 transition-colors"
                            >
                              {t}
                            </motion.span>
                          ))}
                        </div>
                      )}

                      {tab === "screens" && (
                        <div className="grid gap-4 sm:grid-cols-2">
                          {project.gallery.map((src, i) => (
                            <motion.div
                              key={src + i}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.08 }}
                              className="group overflow-hidden rounded-2xl border border-white/10"
                            >
                              <img
                                src={src}
                                alt={`${project.title} screenshot ${i + 1}`}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {tab === "lessons" && (
                        <ul className="space-y-3">
                          {project.lessons.map((l, i) => (
                            <motion.li
                              key={l}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                            >
                              <div className="font-mono text-xs text-cyan">
                                Lesson {String(i + 1).padStart(2, "0")}
                              </div>
                              <div className="mt-1 text-foreground/90">{l}</div>
                            </motion.li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
