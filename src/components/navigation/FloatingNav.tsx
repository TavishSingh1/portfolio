import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useScrollY } from "@/hooks/useScrollY";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLenisContext } from "@/components/providers/SmoothScrollProvider";
import { Magnetic } from "@/components/ui/Magnetic";

export interface NavItem {
  label: string;
  href: string; // "#section-id"
}

interface FloatingNavProps {
  items?: NavItem[];
  brand?: string;
  cta?: { label: string; href: string };
}

const defaultItems: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#tech" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function FloatingNav({
  items = defaultItems,
  brand = "◆ Portfolio",
  cta = { label: "Let's talk", href: "#contact" },
}: FloatingNavProps) {
  const scrolled = useScrollY(24);
  const [open, setOpen] = useState(false);
  const { scrollTo } = useLenisContext();
  const sectionIds = items.map((i) => i.href.replace("#", ""));
  const active = useActiveSection(sectionIds);

  const go = (href: string) => {
    setOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) scrollTo(el);
    else if (typeof window !== "undefined") window.location.hash = href;
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-4"
      >
        <motion.nav
          animate={{
            marginTop: scrolled ? 12 : 22,
            paddingLeft: scrolled ? 16 : 20,
            paddingRight: scrolled ? 8 : 12,
            paddingTop: scrolled ? 6 : 10,
            paddingBottom: scrolled ? 6 : 10,
          }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            "flex w-full max-w-4xl items-center justify-between rounded-full border border-white/10 transition-colors",
            scrolled
              ? "bg-background/60 backdrop-blur-xl shadow-elevated"
              : "bg-background/25 backdrop-blur-md",
          )}
        >
          <button
            onClick={() => scrollTo(0)}
            className="ml-1 shrink-0 font-display text-sm font-semibold tracking-tight text-foreground"
          >
            {brand}
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {items.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={item.href} className="relative">
                  <button
                    onClick={() => go(item.href)}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white/10"
                      />
                    )}
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Magnetic
              onClick={() => go(cta.href)}
              className="hidden md:inline-flex h-9 items-center rounded-full px-4 text-sm font-medium text-white shadow-glow [background:var(--gradient-primary)] hover:brightness-110"
            >
              {cta.label}
            </Magnetic>

            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 md:hidden"
            >
              <motion.span
                animate={open ? { rotate: 45, y: 3 } : { rotate: 0, y: -4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-px w-4 bg-foreground"
              />
              <motion.span
                animate={open ? { rotate: -45, y: -3 } : { rotate: 0, y: 4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute h-px w-4 bg-foreground"
              />
            </button>
          </div>
        </motion.nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 flex flex-col bg-background/95 backdrop-blur-2xl md:hidden"
          >
            <div className="mt-28 flex flex-1 flex-col items-center justify-center gap-2 px-6">
              {items.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => go(item.href)}
                  className="text-display-lg text-gradient"
                >
                  {item.label}
                </motion.button>
              ))}

              <motion.button
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.08 + items.length * 0.06, duration: 0.5 }}
                onClick={() => go(cta.href)}
                className="mt-8 inline-flex h-12 items-center rounded-full px-8 text-base font-medium text-white shadow-glow [background:var(--gradient-primary)]"
              >
                {cta.label}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
