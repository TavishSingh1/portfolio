import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface MeshGradientProps {
  className?: string;
}

/**
 * Animated mesh gradient with a mouse-reactive spotlight. Renders large
 * blurred blobs behind content; place inside a relatively-positioned parent.
 */
export function MeshGradient({ className }: MeshGradientProps) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  const bgX = useTransform(sx, (v) => `${v * 100}%`);
  const bgY = useTransform(sy, (v) => `${v * 100}%`);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mx.set((e.clientX - rect.left) / rect.width);
      my.set((e.clientY - rect.top) / rect.height);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}
    >
      {/* base mesh — three drifting blobs */}
      <motion.div
        className="absolute -top-1/4 -left-1/4 h-[70vw] w-[70vw] rounded-full opacity-60 blur-[120px]"
        style={{
          background: "radial-gradient(circle at 30% 30%, oklch(0.68 0.22 258 / 55%), transparent 60%)",
        }}
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/4 -right-1/4 h-[70vw] w-[70vw] rounded-full opacity-55 blur-[120px]"
        style={{
          background: "radial-gradient(circle at 60% 40%, oklch(0.62 0.26 300 / 55%), transparent 60%)",
        }}
        animate={{ x: [0, -50, 30, 0], y: [0, 40, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 h-[55vw] w-[55vw] rounded-full opacity-40 blur-[120px]"
        style={{
          background: "radial-gradient(circle at 50% 50%, oklch(0.82 0.16 200 / 50%), transparent 60%)",
        }}
        animate={{ x: [0, 30, -30, 0], y: [0, -20, 20, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* mouse-reactive spotlight */}
      <motion.div
        style={{
          background: useTransform(
            [bgX, bgY],
            ([x, y]) =>
              `radial-gradient(600px circle at ${x} ${y}, oklch(1 0 0 / 10%), transparent 60%)`,
          ),
        }}
        className="absolute inset-0"
      />

      {/* film grain + vignette */}
      <div className="absolute inset-0 bg-noise opacity-[0.06] mix-blend-overlay" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,oklch(0.145_0.005_260)_100%)]" />
    </div>
  );
}
