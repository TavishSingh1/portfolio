import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Sparkles } from "lucide-react";

import { Container } from "@/components/layout/Container";
import { MeshGradient } from "@/components/effects/MeshGradient";
import { ParticleField } from "@/components/effects/ParticleField";
import { Magnetic } from "@/components/ui/Magnetic";
import { RotatingTitles } from "./RotatingTitles";
import { ScrollIndicator } from "./ScrollIndicator";

const TITLES = [
  "Software Engineer.",
  "Full Stack Developer.",
  "AI Engineer.",
  "Backend Developer.",
  "Product Engineer.",
];

interface HeroProps {
  name?: string;
  greeting?: string;
  resumeHref?: string;
  githubHref?: string;
  linkedinHref?: string;
  emailHref?: string;
  projectsHref?: string;
}

export function Hero({
  name = "Tavish Singh.",
  greeting = "Hi, I'm",
  resumeHref = "/resume.pdf",
  githubHref = "https://github.com/TavishSingh1",
  linkedinHref = "https://www.linkedin.com/in/tavishsingh",
  emailHref = "mailto:tavishsingh144@gmail.com",
  projectsHref = "#work",
}: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  const renderChars = (text: string, baseDelay = 0) =>
    text.split("").map((c, i) => (
      <span key={i} className="inline-block overflow-hidden align-baseline">
        <motion.span
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: 1.1,
            delay: baseDelay + i * 0.03,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block will-change-transform"
        >
          {c === " " ? "\u00A0" : c}
        </motion.span>
      </span>
    ));

  const goTo = (href: string) => {
    if (href.startsWith("#")) {
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.open(href, href.startsWith("mailto:") ? "_self" : "_blank");
    }
  };

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-24"
    >
      <MeshGradient />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40" />
      <ParticleField className="pointer-events-none absolute inset-0 -z-10 h-full w-full" />

      <Container size="xl" className="relative">
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="flex items-center gap-3"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan/70 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            <span className="text-eyebrow">Open to internships & new grad roles</span>
          </motion.div>

          <h1 className="font-display font-semibold tracking-[-0.03em] leading-[0.95]">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="block text-display-lg text-muted-foreground"
            >
              {greeting}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 block text-display-2xl text-gradient"
            >
              {name}
            </motion.span>
            <span className="mt-6 block text-display-xl">
              <RotatingTitles titles={TITLES} />
            </span>
          </h1>

          <motion.p
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl text-lead"
          >
            Building scalable software, AI-powered applications, and exceptional
            digital experiences — from idea to production.
          </motion.p>

          <motion.p
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-electric" />
            <span>Full Stack Developer</span>
            <span className="text-muted-foreground/50">•</span>
            <span>AI Engineer</span>
            <span className="text-muted-foreground/50">•</span>
            <span>Product Builder</span>
          </motion.p>

          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <Magnetic
              onClick={() => goTo(projectsHref)}
              className="h-12 items-center gap-2 rounded-full px-6 text-sm font-medium text-white shadow-glow [background:var(--gradient-primary)] hover:brightness-110"
            >
              View Projects <ArrowUpRight className="h-4 w-4" />
            </Magnetic>

            <Magnetic
              onClick={() => goTo(resumeHref)}
              strength={0.25}
              className="glass h-12 items-center gap-2 rounded-full px-5 text-sm font-medium text-foreground hover:border-white/20 hover:bg-white/10"
            >
              <Download className="h-4 w-4" /> Download Resume
            </Magnetic>

            <IconLink href={githubHref} label="GitHub">
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </IconLink>
            <IconLink href={linkedinHref} label="LinkedIn">
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </IconLink>
            <IconLink href={emailHref} label="Email">
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </IconLink>
          </motion.div>
        </div>

        <div className="mt-20 flex justify-center">
          <ScrollIndicator target="work" />
        </div>
      </Container>
    </section>
  );
}

function IconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Magnetic
      strength={0.25}
      aria-label={label}
      onClick={() => {
        if (href.startsWith("#")) {
          document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
        } else if (href.startsWith("mailto:")) {
          window.location.href = href;
        } else {
          window.open(href, "_blank");
        }
      }}
      className="glass h-12 items-center gap-2 rounded-full px-5 text-sm font-medium text-foreground hover:border-white/20 hover:bg-white/10"
    >
      {children}
    </Magnetic>
  );
}
