import { useRef, type MouseEventHandler, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  "aria-label"?: string;
  type?: "button" | "submit" | "reset";
}

/**
 * Wraps children with a magnetic hover effect — the element gently follows the cursor.
 */
export function Magnetic({
  children,
  className,
  strength = 0.35,
  onClick,
  type = "button",
  ...rest
}: MagneticProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  const handleMove: MouseEventHandler<HTMLButtonElement> = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    x.set(relX * strength);
    y.set(relY * strength);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: sx, y: sy }}
      className={cn("inline-flex", className)}
      aria-label={rest["aria-label"]}
    >
      {children}
    </motion.button>
  );
}
