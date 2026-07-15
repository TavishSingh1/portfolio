import { motion } from "framer-motion";
import { Star, GitFork, GitCommit, Github, ExternalLink } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { easeOutExpo, staggerContainer, staggerItem } from "@/components/motion/FadeIn";

const GITHUB_USERNAME = "TavishSingh1";
const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

/**
 * Stats and repos are placeholders — numbers deliberately left as em-dashes.
 * Connect the GitHub REST API later to hydrate these live.
 */
const stats = [
  { icon: GitCommit, label: "Total commits" },
  { icon: Star, label: "Stars earned" },
  { icon: GitFork, label: "Forks" },
];

const langs = [
  { name: "TypeScript", color: "#3178c6" },
  { name: "JavaScript", color: "#f7df1e" },
  { name: "Python", color: "#ffd43b" },
  { name: "Java", color: "#f89820" },
  { name: "C / C++", color: "#659ad2" },
];

const repos = [
  {
    name: "forgeflow",
    desc: "AI multi-agent Spec-Driven Development platform with six coordinated engineering agents.",
    lang: "TypeScript",
  },
  {
    name: "ai-research-assistant",
    desc: "RAG-powered research assistant with document ingestion, semantic search, and Q&A.",
    lang: "Python",
  },
  {
    name: "fitness-tracker",
    desc: "Full-stack fitness tracking platform with JWT auth, REST APIs, and analytics dashboards.",
    lang: "JavaScript",
  },
  {
    name: "portfolio",
    desc: "This portfolio — TanStack Start, Framer Motion, GSAP, custom design system.",
    lang: "TypeScript",
  },
];

// Deterministic pseudo-random contribution grid — will be replaced by live GitHub data
function activity(x: number, y: number) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  const v = n - Math.floor(n);
  return Math.floor(v * 5);
}

const cellColors = [
  "bg-white/[0.04]",
  "bg-[color:var(--electric)]/20",
  "bg-[color:var(--electric)]/40",
  "bg-[color:var(--electric)]/70",
  "bg-[color:var(--cyan)]",
];

export function GithubShowcase() {
  return (
    <section id="github" className="relative">
      <Section
        spacing="xl"
        eyebrow="07 / Open Source"
        title="Consistency, in commits"
        description="An engineering-first showcase — designed to plug into live GitHub data."
        align="center"
      >
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[1.4fr_1fr]">
          <GlassCard className="overflow-hidden !p-6">
            <div className="mb-5 flex items-center justify-between">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
              >
                <Github className="h-4 w-4" />
                <span className="font-mono">@{GITHUB_USERNAME}</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <div className="hidden items-center gap-2 text-xs text-muted-foreground md:flex">
                <span>less</span>
                {cellColors.map((c, i) => (
                  <span key={i} className={`h-3 w-3 rounded-[3px] ${c}`} />
                ))}
                <span>more</span>
              </div>
            </div>
            <ContributionGrid />
            <p className="mt-4 text-xs text-muted-foreground">
              Contribution graph shown as a live-ready placeholder. Connect to the GitHub API to
              stream real activity.
            </p>
          </GlassCard>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid grid-cols-3 gap-3 lg:grid-cols-1"
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={staggerItem}>
                <StatCard {...s} />
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mx-auto mt-6 grid max-w-6xl gap-4 lg:grid-cols-[1fr_1.4fr]">
          <GlassCard className="!p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Programming languages
            </h3>
            <ul className="mt-5 space-y-4">
              {langs.map((l, i) => (
                <LangBar key={l.name} name={l.name} color={l.color} delay={i * 0.05} />
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted-foreground">
              Ratios will populate from GitHub's language stats once wired up.
            </p>
          </GlassCard>

          <div className="grid gap-3 md:grid-cols-2">
            {repos.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: easeOutExpo }}
              >
                <RepoCard {...r} />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </section>
  );
}

function ContributionGrid() {
  const weeks = 52;
  const days = 7;
  return (
    <div className="overflow-x-auto">
      <div
        className="grid gap-[3px]"
        style={{
          gridTemplateColumns: `repeat(${weeks}, minmax(10px, 1fr))`,
          gridAutoRows: "10px",
          gridAutoFlow: "column",
        }}
      >
        {Array.from({ length: weeks * days }).map((_, i) => {
          const w = Math.floor(i / days);
          const d = i % days;
          const lvl = activity(w, d);
          return (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.4 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: w * 0.008 + d * 0.005, ease: "easeOut" }}
              className={`rounded-[3px] ${cellColors[lvl]}`}
            />
          );
        })}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label }: { icon: typeof Star; label: string }) {
  return (
    <GlassCard interactive className="!p-5">
      <Icon className="h-5 w-5 text-[color:var(--electric)]" />
      <div className="mt-3 font-display text-3xl font-bold tracking-tight text-muted-foreground/60">
        —
      </div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
    </GlassCard>
  );
}

function LangBar({ name, color, delay }: { name: string; color: string; delay: number }) {
  return (
    <li>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="flex items-center gap-2 text-foreground">
          <span className="h-2 w-2 rounded-full" style={{ background: color }} />
          {name}
        </span>
        <span className="font-mono text-muted-foreground">—</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "60%" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.1, delay, ease: easeOutExpo }}
          className="h-full rounded-full opacity-40"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }}
        />
      </div>
    </li>
  );
}

function RepoCard({ name, desc, lang }: { name: string; desc: string; lang: string }) {
  return (
    <a
      href={`${GITHUB_URL}/${name}`}
      target="_blank"
      rel="noreferrer"
      className="block h-full"
    >
      <GlassCard interactive className="group flex h-full flex-col !p-5">
        <div className="flex items-center gap-2 text-sm">
          <Github className="h-4 w-4 text-muted-foreground" />
          <span className="font-mono font-medium text-foreground transition-colors group-hover:text-[color:var(--cyan)]">
            {name}
          </span>
          <ExternalLink className="ml-auto h-3.5 w-3.5 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{desc}</p>
        <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[color:var(--electric)]" />
            {lang}
          </span>
        </div>
      </GlassCard>
    </a>
  );
}
