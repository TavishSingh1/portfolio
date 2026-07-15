import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import profileImg from "@/assets/profile.jpg";

/**
 * Portrait with glass frame, 3D tilt on hover, glow, and floating animation.
 */
export function ProfileCard() {
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 18,
  });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), {
    stiffness: 180,
    damping: 18,
  });
  const glowX = useTransform(mx, [-0.5, 0.5], ["20%", "80%"]);
  const glowY = useTransform(my, [-0.5, 0.5], ["20%", "80%"]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      className="relative mx-auto w-full max-w-[380px]"
      animate={{ y: [0, -14, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      style={{ perspective: 1200 }}
    >
      {/* soft outer glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-8 -z-10 rounded-[2rem] opacity-70 blur-3xl"
        style={{ background: "var(--gradient-aurora)" }}
      />

      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-2 backdrop-blur-xl shadow-premium"
      >
        {/* frame */}
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src={profileImg}
            alt="Portrait"
            className="h-[460px] w-full object-cover"
            style={{ transform: "translateZ(40px)" } as React.CSSProperties}
          />
          {/* mouse-tracked highlight */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 mix-blend-overlay"
            style={{
              background: useTransform(
                [glowX, glowY],
                ([x, y]) =>
                  `radial-gradient(400px circle at ${x} ${y}, oklch(1 0 0 / 25%), transparent 60%)`,
              ),
            }}
          />
          {/* gradient sheen */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/80 to-transparent" />
        </div>

        {/* corner meta */}
        <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between text-xs text-white/80">
          <div className="flex items-center gap-2 rounded-full bg-black/40 px-3 py-1 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
            <span className="tracking-widest uppercase">Online</span>
          </div>
          <span className="rounded-full bg-black/40 px-3 py-1 font-mono backdrop-blur">
            IN · UTC+5:30
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
