import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { CATEGORIES, SKILLS, type CategoryId, type Skill } from "./data";

type Filter = CategoryId | "all";

/**
 * Interactive skill galaxy: three orbital rings continuously rotate around
 * a live info core. Hover a skill to focus it, click a category to filter.
 */
export function TechGalaxy() {
  const [filter, setFilter] = useState<Filter>("all");
  const [hovered, setHovered] = useState<Skill | null>(null);
  const [paused, setPaused] = useState(false);

  const rings = useMemo(() => distributeSkills(SKILLS), []);
  const activeCategory =
    hovered ? CATEGORIES.find((c) => c.id === hovered.category) : null;

  return (
    <section id="stack" className="relative py-32 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/10 blur-[160px]" />
      </div>

      <Container size="xl">
        <div className="flex flex-col items-center text-center">
          <span className="text-eyebrow">03 / Stack</span>
          <h2 className="mt-4 text-display-xl text-gradient">
            A galaxy of things I build with.
          </h2>
          <p className="mt-6 max-w-xl text-lead">
            Every orbit is a discipline. Hover a skill to focus it — filter by category to see
            constellations align.
          </p>
        </div>

        {/* category filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          <CategoryChip
            active={filter === "all"}
            onClick={() => setFilter("all")}
            label="All"
          />
          {CATEGORIES.map((c) => (
            <CategoryChip
              key={c.id}
              active={filter === c.id}
              onClick={() => setFilter(c.id)}
              label={c.label}
              color={c.color}
            />
          ))}
        </div>

        {/* galaxy */}
        <div
          className="relative mx-auto mt-16 aspect-square w-full max-w-[720px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false);
            setHovered(null);
          }}
          style={
            {
              "--play-state": paused ? "paused" : "running",
            } as React.CSSProperties
          }
        >
          {/* rings visualisation */}
          {rings.map((ring, ringIndex) => (
            <OrbitRing
              key={ringIndex}
              skills={ring}
              radiusPct={30 + ringIndex * 15}
              duration={45 + ringIndex * 15}
              reverse={ringIndex % 2 === 1}
              filter={filter}
              hovered={hovered}
              setHovered={setHovered}
            />
          ))}

          {/* concentric ring guides */}
          {[30, 45, 60].map((r) => (
            <div
              key={r}
              aria-hidden
              className="absolute left-1/2 top-1/2 rounded-full border border-white/5"
              style={{
                width: `${r * 2}%`,
                height: `${r * 2}%`,
                transform: "translate(-50%, -50%)",
              }}
            />
          ))}

          {/* center core */}
          <div className="absolute left-1/2 top-1/2 flex aspect-square w-[36%] max-w-[240px] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full opacity-70 blur-2xl"
              style={{ background: "var(--gradient-aurora)" }}
            />
            <div className="relative z-10 flex h-full w-full flex-col items-center justify-center rounded-full border border-white/15 bg-background/70 p-6 text-center backdrop-blur-xl shadow-premium">
              <AnimatePresence mode="wait">
                {hovered ? (
                  <motion.div
                    key={hovered.name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center"
                  >
                    <div
                      className="text-eyebrow"
                      style={{ color: activeCategory?.color }}
                    >
                      {activeCategory?.label}
                    </div>
                    <div className="mt-2 font-display text-xl font-semibold text-foreground">
                      {hovered.name}
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      {hovered.years} yrs · {hovered.level}% fluency
                    </div>
                    <div className="mt-3 h-1 w-24 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        key={hovered.level}
                        initial={{ width: 0 }}
                        animate={{ width: `${hovered.level}%` }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full"
                        style={{ background: activeCategory?.color }}
                      />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center"
                  >
                    <Sparkles className="h-5 w-5 text-electric" />
                    <div className="mt-2 font-display text-lg font-semibold text-gradient">
                      My stack
                    </div>
                    <div className="mt-1 text-[11px] text-muted-foreground">
                      Hover an orbit
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* info footer */}
        <div className="mx-auto mt-10 flex min-h-[64px] max-w-xl items-center justify-center text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={hovered ? hovered.name : "idle-footer"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="text-sm text-muted-foreground"
            >
              {hovered
                ? hovered.note
                : "The rings pause when you visit. Pick a category to filter."}
            </motion.p>
          </AnimatePresence>
        </div>
      </Container>

      {/* Keyframes local to this component */}
      <style>{`
        @keyframes galaxy-spin { to { transform: rotate(360deg); } }
        @keyframes galaxy-counter { to { transform: rotate(-360deg); } }
      `}</style>
    </section>
  );
}

/* ---------- Sub-components ---------- */

function CategoryChip({
  active,
  onClick,
  label,
  color,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "group relative rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-300",
        active
          ? "border-white/25 bg-white/10 text-foreground"
          : "border-white/10 bg-white/[0.03] text-muted-foreground hover:text-foreground hover:border-white/20",
      )}
    >
      {color && (
        <span
          aria-hidden
          className="mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle"
          style={{ background: color, boxShadow: `0 0 10px ${color}` }}
        />
      )}
      {label}
    </button>
  );
}

interface OrbitRingProps {
  skills: Skill[];
  radiusPct: number;
  duration: number;
  reverse: boolean;
  filter: Filter;
  hovered: Skill | null;
  setHovered: (s: Skill | null) => void;
}

function OrbitRing({
  skills,
  radiusPct,
  duration,
  reverse,
  filter,
  hovered,
  setHovered,
}: OrbitRingProps) {
  const dir = reverse ? "reverse" : "normal";
  return (
    <div
      className="absolute inset-0"
      style={{
        animation: `galaxy-spin ${duration}s linear infinite ${dir}`,
        animationPlayState: "var(--play-state)" as unknown as string,
        transformOrigin: "50% 50%",
      }}
    >
      {skills.map((skill, i) => {
        const angle = (i / skills.length) * 360;
        return (
          <div
            key={skill.name}
            className="absolute left-1/2 top-1/2"
            style={{
              transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-${radiusPct}%)`,
            }}
          >
            {/* Counter-rotator keeps chip upright */}
            <div
              style={{
                animation: `galaxy-counter ${duration}s linear infinite ${dir}`,
                animationPlayState: "var(--play-state)" as unknown as string,
              }}
            >
              <div style={{ transform: `rotate(${-angle}deg)` }}>
                <SkillChip
                  skill={skill}
                  filter={filter}
                  hovered={hovered}
                  setHovered={setHovered}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SkillChip({
  skill,
  filter,
  hovered,
  setHovered,
}: {
  skill: Skill;
  filter: Filter;
  hovered: Skill | null;
  setHovered: (s: Skill | null) => void;
}) {
  const cat = CATEGORIES.find((c) => c.id === skill.category)!;
  const isFocused = hovered?.name === skill.name;
  const dimmed =
    (filter !== "all" && filter !== skill.category) ||
    (hovered && !isFocused);

  return (
    <motion.button
      onMouseEnter={() => setHovered(skill)}
      onFocus={() => setHovered(skill)}
      aria-label={`${skill.name} — ${cat.label}`}
      animate={{
        scale: isFocused ? 1.35 : dimmed ? 0.75 : 1,
        opacity: dimmed ? 0.25 : 1,
      }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      className="group relative grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-background/60 backdrop-blur-md md:h-14 md:w-14"
      style={{
        boxShadow: isFocused
          ? `0 0 30px ${cat.glow}, inset 0 0 20px ${cat.glow}`
          : `0 0 12px oklch(0 0 0 / 40%)`,
      }}
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at center, ${cat.glow}, transparent 70%)`,
        }}
      />
      <span
        className="relative font-mono text-[11px] font-semibold tracking-tight md:text-xs"
        style={{ color: cat.color }}
      >
        {skill.short}
      </span>
    </motion.button>
  );
}

/* ---------- Utilities ---------- */

function distributeSkills(skills: Skill[]): Skill[][] {
  // Interleave categories across three rings so no ring is dominated.
  const rings: Skill[][] = [[], [], []];
  const shuffled = [...skills].sort((a, b) => a.name.localeCompare(b.name));
  shuffled.forEach((s, i) => rings[i % 3].push(s));
  return rings;
}
