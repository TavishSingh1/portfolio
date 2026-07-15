import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function LoadingScreen({ minDuration = 1400 }: { minDuration?: number }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const elapsed = t - start;
      const pct = Math.min(100, Math.round((elapsed / minDuration) * 100));
      setProgress(pct);
      if (pct < 100) raf = requestAnimationFrame(tick);
      else setTimeout(() => setDone(true), 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [minDuration]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-background"
        >
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-40">
            <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/30 blur-[120px] animate-pulse" />
          </div>

          <div className="flex flex-col items-center gap-8">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-eyebrow"
            >
              Loading experience
            </motion.div>

            <div className="flex items-baseline gap-3 font-display">
              <motion.span
                key={progress}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="text-display-xl text-gradient tabular-nums"
              >
                {String(progress).padStart(3, "0")}
              </motion.span>
              <span className="text-2xl text-muted-foreground">%</span>
            </div>

            <div className="relative h-px w-64 overflow-hidden bg-white/10">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.08 }}
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-electric via-purple to-cyan"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
