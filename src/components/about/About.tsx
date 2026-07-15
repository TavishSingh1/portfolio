import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ProfileCard } from "./ProfileCard";
import { StatsGrid } from "./StatsGrid";
import { Timeline } from "./Timeline";
import { CurrentFocus } from "./CurrentFocus";
import { GlassCard } from "@/components/ui/GlassCard";

export function About() {
  return (
    <section id="about" className="relative py-32 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-purple/15 blur-[140px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-electric/15 blur-[140px]" />
      </div>

      <Container size="xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <ProfileCard />
          </motion.div>

          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-eyebrow"
            >
              02 / About
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 text-display-xl text-gradient"
            >
              Engineer, builder, lifelong learner.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 space-y-4 text-lead"
            >
              <p>
                I'm a Computer Science undergraduate at{" "}
                <span className="text-foreground">VIT Chennai</span> with a deep interest in{" "}
                <span className="text-foreground">Software Engineering</span>,{" "}
                <span className="text-foreground">Full Stack Development</span>, and{" "}
                <span className="text-foreground">Artificial Intelligence</span>. I love turning
                ideas into production-quality software — from database schema to deployed UI.
              </p>
              <p className="text-base text-muted-foreground/90">
                I work comfortably across the stack: frontend, backend, databases, APIs, and AI
                workflows. What drives me is solving real problems through technology and constantly
                improving my engineering practice.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-8"
            >
              <GlassCard variant="strong" className="flex items-start gap-4 !p-5">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/5 text-electric">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-eyebrow text-cyan">Education</div>
                  <div className="mt-1 font-display text-xl font-semibold text-foreground">
                    Vellore Institute of Technology, Chennai
                  </div>
                  <div className="mt-0.5 text-sm text-muted-foreground">
                    B.Tech · Computer Science and Engineering
                  </div>
                  <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-mono text-foreground/85">
                    CGPA <span className="text-gradient font-semibold">8.38</span> / 10
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <div className="mt-10">
              <StatsGrid />
            </div>
          </div>
        </div>

        <div className="mt-28 grid gap-12">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-eyebrow"
            >
              Journey
            </motion.span>
            <motion.h3
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mt-3 text-display-lg text-gradient"
            >
              From first line of code to shipping AI products.
            </motion.h3>
            <div className="mt-10">
              <Timeline />
            </div>
          </div>

          <div className="mt-8">
            <CurrentFocus />
          </div>
        </div>
      </Container>
    </section>
  );
}
