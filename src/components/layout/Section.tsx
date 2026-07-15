import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

type Spacing = "sm" | "md" | "lg" | "xl";
type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";

interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  spacing?: Spacing;
  container?: ContainerSize | false;
  eyebrow?: string;
  title?: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}

const spacingMap: Record<Spacing, string> = {
  sm: "py-16 md:py-20",
  md: "py-20 md:py-28",
  lg: "py-28 md:py-36",
  xl: "py-36 md:py-48",
};

export const Section = forwardRef<HTMLElement, SectionProps>(
  (
    {
      className,
      spacing = "lg",
      container = "xl",
      eyebrow,
      title,
      description,
      align = "left",
      children,
      ...props
    },
    ref,
  ) => {
    const header = (eyebrow || title || description) && (
      <header
        className={cn(
          "mb-14 flex flex-col gap-4",
          align === "center" && "mx-auto max-w-2xl items-center text-center",
        )}
      >
        {eyebrow && <span className="text-eyebrow">{eyebrow}</span>}
        {title && <h2 className="text-display-lg text-gradient">{title}</h2>}
        {description && <p className="text-lead">{description}</p>}
      </header>
    );

    const content = (
      <>
        {header}
        {children}
      </>
    );

    return (
      <section ref={ref} className={cn("relative", spacingMap[spacing], className)} {...props}>
        {container === false ? content : <Container size={container}>{content}</Container>}
      </section>
    );
  },
);
Section.displayName = "Section";
