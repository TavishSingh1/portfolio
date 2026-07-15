import { motion } from "framer-motion";

export function ScrollIndicator({ target = "work" }: { target?: string }) {
  const scrollDown = () => {
    const el = document.getElementById(target);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.button
      onClick={scrollDown}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      className="group flex flex-col items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
      aria-label="Scroll to next section"
    >
      <span className="text-eyebrow group-hover:text-foreground/70">Scroll</span>
      <div className="relative h-10 w-6 rounded-full border border-white/20 p-1">
        <motion.span
          className="mx-auto block h-1.5 w-1.5 rounded-full bg-foreground"
          animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </motion.button>
  );
}
