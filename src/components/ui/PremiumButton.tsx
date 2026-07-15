import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-tight transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 overflow-hidden",
  {
    variants: {
      variant: {
        primary:
          "bg-white text-black hover:bg-white/90 shadow-elevated hover:shadow-premium",
        gradient:
          "text-white shadow-glow hover:shadow-glow-purple [background:var(--gradient-primary)] hover:brightness-110",
        aurora:
          "text-white shadow-glow-cyan [background:var(--gradient-aurora)] bg-[length:200%_200%] animate-aurora hover:brightness-110",
        glass:
          "glass text-foreground hover:bg-white/10 hover:border-white/20",
        outline:
          "border border-white/15 bg-transparent text-foreground hover:bg-white/5 hover:border-white/30",
        ghost:
          "bg-transparent text-foreground hover:bg-white/5",
        link:
          "bg-transparent text-foreground underline-offset-4 hover:underline px-0",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-base",
        xl: "h-14 px-9 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface PremiumButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const PremiumButton = forwardRef<HTMLButtonElement, PremiumButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  ),
);
PremiumButton.displayName = "PremiumButton";

export { buttonVariants };
