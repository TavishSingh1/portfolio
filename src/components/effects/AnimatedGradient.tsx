import { cn } from "@/lib/utils";

interface AnimatedGradientProps {
  className?: string;
  variant?: "aurora" | "orbs" | "grid";
}

/**
 * Full-bleed decorative background. Place inside a relatively-positioned parent.
 */
export function AnimatedGradient({ className, variant = "orbs" }: AnimatedGradientProps) {
  if (variant === "aurora") {
    return (
      <div
        aria-hidden
        className={cn("pointer-events-none absolute inset-0 -z-10 opacity-40 bg-aurora blur-3xl", className)}
      />
    );
  }
  if (variant === "grid") {
    return (
      <div
        aria-hidden
        className={cn("pointer-events-none absolute inset-0 -z-10 bg-grid", className)}
      />
    );
  }
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-electric/25 blur-[120px] animate-float" />
      <div
        className="absolute top-1/3 -right-32 h-[500px] w-[500px] rounded-full bg-purple/25 blur-[120px] animate-float"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute -bottom-40 left-1/3 h-[400px] w-[400px] rounded-full bg-cyan/20 blur-[120px] animate-float"
        style={{ animationDelay: "3s" }}
      />
    </div>
  );
}
