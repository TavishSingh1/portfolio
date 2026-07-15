import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Section } from "@/components/layout/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { cn } from "@/lib/utils";
import { easeOutExpo } from "@/components/motion/FadeIn";

interface ExperienceItem {
  id: string;
  role: string;
  org: string;
  duration: string;
  location?: string;
  achievements: string[];
  tech: string[];
  detail: string;
}

const items: ExperienceItem[] = [
  {
    id: "exp-vitadata",
    role: "Frontend Developer Intern",
    org: "Vitadata",
    duration: "May 2025 — Jul 2025",
    location: "Remote",
    achievements: [
      "Developed modular React components using Hooks, reducing UI code duplication by ~50%",
      "Built responsive interfaces using Tailwind CSS from design specifications",
      "Integrated REST APIs and asynchronous data rendering into React views",
      "Improved application responsiveness through component optimization",
      "Collaborated using Git workflows and Agile practices with the team",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Git"],
    detail:
      "My first professional engineering experience — an intense, hands-on internship where I shipped user-facing frontend features on a real product. I focused on component quality, visual precision, and staying unblocked by asking the right questions early.",
  },
  {
    id: "edu-vit",
    role: "B.Tech, Computer Science and Engineering",
    org: "Vellore Institute of Technology, Chennai",
    duration: "2023 — 2027",
    location: "Chennai, India",
    achievements: [
      "CGPA: 8.38 / 10",
      "Coursework: Data Structures, Operating Systems, DBMS, Computer Networks, AI",
      "Independent projects across full-stack, AI, and backend systems",
      "Continuous self-learning through hands-on building and shipping",
    ],
    tech: ["Java", "Python", "C++", "DSA", "Systems"],
    detail:
      "VIT Chennai gave me a strong systems and CS foundation. Alongside coursework, I've spent evenings and weekends shipping full-stack projects, exploring AI workflows, and learning modern engineering practices from open source and real production codebases.",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative">
      <Section
        spacing="xl"
        eyebrow="05 / Experience"
        title="Where I've built and learned"
        description="An early career shaped by shipping real interfaces, deep coursework, and constant side projects."
        align="center"
      >
        <Timeline items={items} />
      </Section>
    </section>
  );
}

function Timeline({ items }: { items: ExperienceItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 40%"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 });
  const lineHeight = useTransform(smooth, [0, 1], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative mx-auto mt-4 max-w-5xl">
      <div
        aria-hidden
        className="absolute left-4 top-0 h-full w-px bg-white/8 md:left-1/2 md:-translate-x-1/2"
      />
      <motion.div
        aria-hidden
        style={{ height: lineHeight }}
        className="absolute left-4 top-0 w-px origin-top bg-gradient-to-b from-[color:var(--electric)] via-[color:var(--purple)] to-[color:var(--cyan)] shadow-[0_0_16px_2px_rgba(120,120,255,0.35)] md:left-1/2 md:-translate-x-1/2"
      />

      <ul className="flex flex-col gap-14 md:gap-24">
        {items.map((item, i) => (
          <TimelineRow key={item.id} item={item} index={i} progress={smooth} total={items.length} />
        ))}
      </ul>
    </div>
  );
}

function TimelineRow({
  item,
  index,
  progress,
  total,
}: {
  item: ExperienceItem;
  index: number;
  progress: ReturnType<typeof useSpring>;
  total: number;
}) {
  const left = index % 2 === 0;
  const [open, setOpen] = useState(false);
  const start = index / total;
  const nodeScale = useTransform(progress, [start - 0.05, start + 0.02], [0.6, 1]);
  const nodeOpacity = useTransform(progress, [start - 0.05, start + 0.02], [0.35, 1]);

  return (
    <li className="relative grid grid-cols-[2rem_1fr] items-start gap-4 md:grid-cols-2 md:gap-16">
      <motion.div
        style={{ scale: nodeScale, opacity: nodeOpacity }}
        className="absolute left-4 top-6 z-10 -translate-x-1/2 md:left-1/2"
      >
        <span className="relative block h-4 w-4 rounded-full bg-[color:var(--electric)] shadow-[0_0_0_4px_rgba(120,120,255,0.15),0_0_20px_4px_rgba(120,120,255,0.5)]">
          <span className="absolute inset-0 animate-ping rounded-full bg-[color:var(--electric)] opacity-40" />
        </span>
      </motion.div>

      {left ? <div className="hidden md:block" /> : null}

      <motion.div
        initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-120px" }}
        transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.05 }}
        className={cn(
          "col-start-2 md:col-auto",
          left ? "md:col-start-1 md:pr-4 md:text-right" : "md:col-start-2 md:pl-4",
        )}
      >
        <GlassCard
          interactive
          className="group relative overflow-hidden"
          onMouseMove={(e) => {
            const el = e.currentTarget;
            const r = el.getBoundingClientRect();
            el.style.setProperty("--mx", `${e.clientX - r.left}px`);
            el.style.setProperty("--my", `${e.clientY - r.top}px`);
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(280px circle at var(--mx) var(--my), rgba(120,120,255,0.14), transparent 60%)",
            }}
          />
          <div className={cn("flex flex-col gap-1", left && "md:items-end")}>
            <span className="text-eyebrow">{item.duration}</span>
            <h3 className="text-2xl font-semibold tracking-tight text-foreground">{item.role}</h3>
            <p className="text-sm text-muted-foreground">
              {item.org}
              {item.location ? ` · ${item.location}` : ""}
            </p>
          </div>

          <ul className={cn("mt-5 space-y-2 text-sm text-muted-foreground", left && "md:text-right")}>
            {item.achievements.map((a) => (
              <li key={a} className="flex gap-2 md:justify-start">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[color:var(--electric)]" />
                <span>{a}</span>
              </li>
            ))}
          </ul>

          <div className={cn("mt-5 flex flex-wrap gap-1.5", left && "md:justify-end")}>
            {item.tech.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-muted-foreground"
              >
                {t}
              </span>
            ))}
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "mt-5 inline-flex items-center gap-1 text-xs font-medium text-foreground/80 transition hover:text-foreground",
              left && "md:ml-auto",
            )}
            aria-expanded={open}
          >
            {open ? "Hide details" : "Read more"}
            <span className={cn("transition-transform", open && "rotate-180")}>↓</span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.p
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: easeOutExpo }}
                className="overflow-hidden text-sm leading-relaxed text-muted-foreground"
              >
                <span className="mt-3 block">{item.detail}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </GlassCard>
      </motion.div>

      {!left ? <div className="hidden md:block" /> : null}
    </li>
  );
}
