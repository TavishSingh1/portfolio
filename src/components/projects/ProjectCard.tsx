import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Project } from "./data";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

const accentGlow: Record<Project["accent"], string> = {
  blue: "oklch(0.68 0.22 258 / 45%)",
  purple: "oklch(0.62 0.26 300 / 45%)",
  cyan: "oklch(0.82 0.16 200 / 40%)",
  aurora: "oklch(0.72 0.2 320 / 45%)",
};

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  // 3D tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 200, damping: 20 });

  // Parallax on media
  const px = useTransform(mx, [-0.5, 0.5], [-14, 14]);
  const py = useTransform(my, [-0.5, 0.5], [-14, 14]);

  // Animated border spotlight
  const bx = useMotionValue(50);
  const by = useMotionValue(50);
  const border = useMotionTemplate`radial-gradient(200px circle at ${bx}% ${by}%, ${accentGlow[project.accent]}, transparent 65%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mx.set(nx - 0.5);
    my.set(ny - 0.5);
    bx.set(nx * 100);
    by.set(ny * 100);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
    bx.set(50);
    by.set(50);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
      style={{ perspective: 1400 }}
    >
      {/* Floating idle motion */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
          className="relative overflow-hidden rounded-3xl"
        >
          {/* Animated gradient border */}
          <motion.div
            aria-hidden
            style={{ background: border }}
            className="pointer-events-none absolute -inset-px rounded-3xl opacity-70"
          />
          <div className="absolute inset-0 rounded-3xl border border-white/10" />

          {/* Glass surface */}
          <div className="relative rounded-3xl bg-background/60 backdrop-blur-xl">
            {/* Cover with zoom + parallax */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-t-3xl">
              <motion.img
                src={project.cover}
                alt={`${project.title} cover`}
                loading="lazy"
                width={1600}
                height={1000}
                style={{ x: px, y: py }}
                className="h-full w-full scale-110 object-cover transition-transform duration-[900ms] ease-out group-hover:scale-125"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

              {/* accent glow */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-8 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-70"
                style={{ background: accentGlow[project.accent] }}
              />

              {/* top meta */}
              <div className="absolute left-4 right-4 top-4 flex items-start justify-between text-xs">
                <div className="glass rounded-full px-3 py-1 text-foreground/85">
                  <span className="font-mono">{project.year}</span>
                  <span className="mx-2 text-muted-foreground">·</span>
                  <span>{project.role}</span>
                </div>
                <button
                  onClick={() => onOpen(project)}
                  className="glass grid h-9 w-9 place-items-center rounded-full text-foreground hover:bg-white/10"
                  aria-label="Open details"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="relative flex flex-col gap-4 p-6 md:p-7">
              <div>
                <h3 className="font-display text-2xl font-semibold text-gradient">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{project.tagline}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.slice(0, 6).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-foreground/80"
                  >
                    {t}
                  </span>
                ))}
                {project.tech.length > 6 && (
                  <span className="rounded-full px-2.5 py-1 text-[11px] text-muted-foreground">
                    +{project.tech.length - 6}
                  </span>
                )}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => onOpen(project)}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-full px-5 text-sm font-medium text-white shadow-glow [background:var(--gradient-primary)] hover:brightness-110 transition",
                  )}
                >
                  Details <ArrowUpRight className="h-4 w-4" />
                </button>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-foreground/90 hover:bg-white/10 transition"
                  >
                    <Play className="h-3.5 w-3.5" /> Live
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm font-medium text-foreground/90 hover:bg-white/10 transition"
                  >
                    <Github className="h-3.5 w-3.5" /> Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}
