import { forwardRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "strong" | "bordered";
  glow?: "none" | "blue" | "purple" | "cyan";
  interactive?: boolean;
}

const variantMap = {
  default: "glass",
  strong: "glass-strong",
  bordered: "border-gradient bg-card",
} as const;

const glowMap = {
  none: "",
  blue: "shadow-glow",
  purple: "shadow-glow-purple",
  cyan: "shadow-glow-cyan",
} as const;

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, variant = "default", glow = "none", interactive = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative rounded-2xl p-6 transition-all duration-500 ease-out",
        variantMap[variant],
        glowMap[glow],
        interactive && "hover:-translate-y-1 hover:border-white/15 hover:shadow-premium",
        className,
      )}
      {...props}
    />
  ),
);
GlassCard.displayName = "GlassCard";
