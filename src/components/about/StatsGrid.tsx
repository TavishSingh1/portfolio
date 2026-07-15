import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface CountUpProps {
  to: number;
  duration?: number;
  suffix?: string;
}

function CountUp({ to, duration = 1.6, suffix = "" }: CountUpProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / (duration * 1000));
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

interface Stat {
  value: number;
  suffix?: string;
  label: string;
  hint?: string;
}

const stats: Stat[] = [
  { value: 15, suffix: "+", label: "Projects built", hint: "Full-stack, AI & side quests" },
  { value: 25, suffix: "+", label: "Technologies", hint: "Languages, frameworks, tools" },
  { value: 838, label: "CGPA · out of 1000", hint: "VIT Chennai · CSE" },
  { value: 1, label: "Internship", hint: "Frontend @ Vitadata" },
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="glass group relative overflow-hidden rounded-2xl p-5 hover:border-white/20"
        >
          <div className="text-display-md text-gradient-brand font-display font-semibold">
            <CountUp to={s.value} suffix={s.suffix} />
          </div>
          <div className="mt-2 text-sm font-medium text-foreground">{s.label}</div>
          {s.hint && <div className="mt-1 text-xs text-muted-foreground">{s.hint}</div>}
          <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-electric/20 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </motion.div>
      ))}
    </div>
  );
}
