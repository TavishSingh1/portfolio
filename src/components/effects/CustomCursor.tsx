import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const TRAIL_LENGTH = 12;

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const points = useRef<{ x: number; y: number }[]>(
    Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0 })),
  );

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const gx = useSpring(mx, { stiffness: 250, damping: 30, mass: 0.5 });
  const gy = useSpring(my, { stiffness: 250, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.style.cursor = "none";

    const move = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      setHovering(Boolean(t?.closest("a, button, [role='button'], [data-cursor='hover']")));
    };

    let raf = 0;
    const tick = () => {
      const next = { x: mx.get(), y: my.get() };
      points.current.unshift(next);
      points.current.length = TRAIL_LENGTH;
      trailRefs.current.forEach((el, i) => {
        const p = points.current[i];
        if (el && p) el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.style.cursor = "";
    };
  }, [mx, my]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden>
      {/* Particle trail */}
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="absolute left-0 top-0 rounded-full bg-electric/60 will-change-transform"
          style={{
            width: `${Math.max(2, 8 - i * 0.5)}px`,
            height: `${Math.max(2, 8 - i * 0.5)}px`,
            opacity: 1 - i / TRAIL_LENGTH,
            filter: "blur(1px)",
          }}
        />
      ))}

      {/* Glow */}
      <motion.div
        style={{ x: gx, y: gy }}
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen"
      >
        <motion.div
          animate={{ scale: hovering ? 1.6 : 1, opacity: hovering ? 0.9 : 0.6 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.68_0.22_258/25%)_0%,transparent_60%)]"
        />
      </motion.div>

      {/* Dot / ring */}
      <motion.div
        style={{ x: mx, y: my }}
        className="absolute left-0 top-0 -translate-x-1/2 -translate-y-1/2"
      >
        <motion.div
          animate={{
            width: hovering ? 44 : 10,
            height: hovering ? 44 : 10,
            borderWidth: hovering ? 1 : 0,
            backgroundColor: hovering ? "transparent" : "oklch(1 0 0 / 90%)",
          }}
          transition={{ type: "spring", stiffness: 350, damping: 26 }}
          className="rounded-full border border-white/70 -translate-x-1/2 -translate-y-1/2"
        />
      </motion.div>
    </div>
  );
}
