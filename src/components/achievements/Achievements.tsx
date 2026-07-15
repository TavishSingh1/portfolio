import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Award, Code2, GraduationCap, GitBranch, Sparkles } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { easeOutExpo, staggerContainer, staggerItem } from "@/components/motion/FadeIn";

const stats = [
  { icon: Trophy, label: "Flagship projects", value: 3, suffix: "" },
  { icon: Code2, label: "Projects built", value: 15, suffix: "+" },
  { icon: GraduationCap, label: "CGPA · out of 10", value: 8.38, suffix: "", decimals: 2 },
  { icon: Award, label: "Internship", value: 1, suffix: "" },
  { icon: Sparkles, label: "Technologies", value: 25, suffix: "+" },
  { icon: GitBranch, label: "Years shipping", value: 3, suffix: "+" },
];

const highlights = [
  {
    icon: Award,
    tint: "from-sky-400/30 to-sky-600/5",
    title: "Frontend Developer Intern · Vitadata",
    body: "First professional engineering role — shipped responsive React interfaces and reusable UI components on a real product.",
    year: "2024",
  },
  {
    icon: GraduationCap,
    tint: "from-violet-400/30 to-violet-600/5",
    title: "Academic Excellence · VIT Chennai",
    body: "Maintaining a strong 8.38 CGPA in Computer Science and Engineering while shipping side projects on the side.",
    year: "2023 — 2027",
  },
  {
    icon: Trophy,
    tint: "from-amber-400/30 to-amber-600/5",
    title: "ForgeFlow · Multi-Agent Dev Platform",
    body: "Designed and built an AI-powered Spec-Driven Development platform with six coordinated engineering agents.",
    year: "2025",
  },
  {
    icon: GitBranch,
    tint: "from-emerald-400/30 to-emerald-600/5",
    title: "Continuous Learning & Open Source",
    body: "Consistently exploring AI, backend systems, and modern tooling. Actively contributing to and learning from open source.",
    year: "Ongoing",
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="relative">
      <Section
        spacing="xl"
        eyebrow="06 / Milestones"
        title="Proof, not promises"
        description="Selected highlights from my academic and engineering journey so far."
        align="center"
      >
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-3 md:gap-4"
        >
          {stats.map((s) => (
            <motion.li key={s.label} variants={staggerItem}>
              <StatTile {...s} />
            </motion.li>
          ))}
        </motion.ul>

        <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-2">
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: easeOutExpo }}
            >
              <HighlightCard {...h} />
            </motion.div>
          ))}
        </div>
      </Section>
    </section>
  );
}

function StatTile({
  icon: Icon,
  label,
  value,
  suffix,
  decimals = 0,
}: {
  icon: typeof Trophy;
  label: string;
  value: number;
  suffix: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  const display = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();

  return (
    <GlassCard
      ref={ref}
      interactive
      className="group relative flex flex-col gap-3 overflow-hidden !p-5"
    >
      <div
        aria-hidden
        className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-[color:var(--electric)]/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[color:var(--electric)] transition group-hover:scale-110 group-hover:text-[color:var(--cyan)]">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          {display}
          <span className="text-[color:var(--electric)]">{suffix}</span>
        </div>
        <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      </div>
    </GlassCard>
  );
}

function HighlightCard({
  icon: Icon,
  tint,
  title,
  body,
  year,
}: {
  icon: typeof Trophy;
  tint: string;
  title: string;
  body: string;
  year: string;
}) {
  return (
    <GlassCard interactive className="group relative flex gap-4 overflow-hidden !p-5">
      <div
        aria-hidden
        className={`pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${tint} blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
      />
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-foreground transition group-hover:-translate-y-1 group-hover:text-[color:var(--cyan)]">
        <Icon className="h-6 w-6" />
      </div>
      <div className="relative min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="truncate text-base font-semibold text-foreground">{title}</h3>
          <span className="shrink-0 text-xs text-muted-foreground">{year}</span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
      </div>
    </GlassCard>
  );
}
