import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RotatingTitlesProps {
  titles: string[];
  interval?: number;
  className?: string;
}

/**
 * Cycles through titles with a per-letter reveal.
 */
export function RotatingTitles({ titles, interval = 2400, className }: RotatingTitlesProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % titles.length), interval);
    return () => clearInterval(id);
  }, [interval, titles.length]);

  const current = titles[index];

  return (
    <span className={cn("relative inline-flex", className)}>
      <AnimatePresence mode="wait">
        <motion.span
          key={current}
          className="text-gradient-brand inline-flex overflow-hidden"
          initial="hidden"
          animate="show"
          exit="exit"
          transition={{ staggerChildren: 0.03 }}
        >
          {current.split("").map((ch, i) => (
            <motion.span
              key={`${current}-${i}`}
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: "110%", opacity: 0 },
                show: {
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.6, delay: i * 0.028, ease: [0.22, 1, 0.36, 1] },
                },
                exit: {
                  y: "-110%",
                  opacity: 0,
                  transition: { duration: 0.35, delay: i * 0.015, ease: [0.7, 0, 0.84, 0] },
                },
              }}
            >
              {ch === " " ? "\u00A0" : ch}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
