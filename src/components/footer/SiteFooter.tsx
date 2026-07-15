import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";
import { useLenisContext } from "@/components/providers/SmoothScrollProvider";

const marqueeWords = [
  "Design",
  "Systems",
  "Performance",
  "Craft",
  "Type-safety",
  "Latency",
  "Delight",
  "Details",
  "Ship",
];

export function SiteFooter() {
  const { scrollTo } = useLenisContext();
  return (
    <footer className="relative isolate overflow-hidden pt-24">
      {/* Gradient divider */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[color:var(--electric)]/60 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[80%] -translate-x-1/2 rounded-full bg-[color:var(--electric)]/10 blur-3xl"
      />

      {/* Marquee */}
      <div className="relative mb-16 overflow-hidden py-6">
        <div className="flex w-max animate-marquee gap-16">
          {[...marqueeWords, ...marqueeWords, ...marqueeWords].map((w, i) => (
            <span
              key={i}
              className="font-display text-5xl font-bold uppercase tracking-tight text-foreground/10 md:text-7xl"
            >
              {w} <span className="text-[color:var(--electric)]/30">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="font-display text-3xl font-bold tracking-tight md:text-4xl">
              Tavish <span className="text-gradient">Singh</span>
            </div>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Software Engineer • Full Stack Developer • AI Engineer.
              Building scalable software and AI-powered experiences from VIT Chennai.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {[
              { icon: Github, label: "GitHub", href: "https://github.com/TavishSingh1" },
              { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/tavishsingh" },
              { icon: Mail, label: "Email", href: "mailto:tavishsingh144@gmail.com" },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/10"
              >
                <Icon className="h-4 w-4 transition group-hover:text-[color:var(--cyan)]" />
              </a>
            ))}
            <Magnetic strength={0.3} onClick={() => scrollTo(0)}>
              <span
                aria-label="Back to top"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm transition hover:border-white/25 hover:bg-white/10"
              >
                <ArrowUp className="h-4 w-4" /> Top
              </span>
            </Magnetic>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/8 pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Tavish Singh · Crafted with care.</span>
          <span className="font-mono">Built with TanStack Start · Framer Motion · GSAP</span>
        </div>
      </div>
    </footer>
  );
}
