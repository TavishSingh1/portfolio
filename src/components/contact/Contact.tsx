import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { Github, Linkedin, Mail, FileDown, MapPin, Send, Check, Loader2 } from "lucide-react";
import { Section } from "@/components/layout/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { Magnetic } from "@/components/ui/Magnetic";
import { cn } from "@/lib/utils";
import { easeOutExpo } from "@/components/motion/FadeIn";

const schema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.string().trim().email("Enter a valid email").max(200),
  subject: z.string().trim().min(3, "Add a subject").max(120),
  message: z.string().trim().min(10, "A little more context please").max(2000),
});

type FormState = z.infer<typeof schema>;
type Status = "idle" | "submitting" | "sent";

export function Contact() {
  return (
    <section id="contact" className="relative">
      <Section
        spacing="xl"
        eyebrow="08 / Contact"
        title="Let's build something worth shipping"
        description="I'm always interested in discussing software engineering, AI, product development, internships, and exciting opportunities."
        align="center"
      >
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm />
          <SidePanel />
        </div>
      </Section>
    </section>
  );
}

function ContactForm() {
  const [values, setValues] = useState<FormState>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const setField = (k: keyof FormState) => (v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const errs: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState;
        if (!errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 1600));
    setStatus("sent");
    setTimeout(() => {
      setStatus("idle");
      setValues({ name: "", email: "", subject: "", message: "" });
    }, 3200);
  };

  return (
    <GlassCard className="relative overflow-hidden !p-7 md:!p-9">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-70"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 50%, transparent 0deg, rgba(120,120,255,0.25) 90deg, transparent 180deg, rgba(130,220,255,0.25) 270deg, transparent 360deg)",
          maskImage: "linear-gradient(#000, #000) content-box, linear-gradient(#000, #000)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          padding: 1,
          animation: "spin 12s linear infinite",
        }}
      />
      <form onSubmit={handleSubmit} className="relative grid gap-5">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Name" value={values.name} onChange={setField("name")} error={errors.name} />
          <Field label="Email" type="email" value={values.email} onChange={setField("email")} error={errors.email} />
        </div>
        <Field label="Subject" value={values.subject} onChange={setField("subject")} error={errors.subject} />
        <Field
          label="Message"
          value={values.message}
          onChange={setField("message")}
          error={errors.message}
          multiline
        />

        <div className="mt-2 flex items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            I read every message. Replies within 48 hours.
          </p>
          <SubmitButton status={status} />
        </div>
      </form>
    </GlassCard>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  multiline = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  multiline?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  const commonProps = {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    className: cn(
      "peer w-full resize-none border-0 bg-transparent px-4 pb-2 pt-6 text-sm text-foreground outline-none",
      multiline ? "min-h-[140px]" : "h-14",
    ),
  };
  return (
    <label className="relative block">
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border bg-white/[0.02] transition-all duration-300",
          error
            ? "border-destructive/60 shadow-[0_0_0_3px_rgba(239,68,68,0.12)]"
            : focused
              ? "border-[color:var(--electric)]/60 shadow-[0_0_0_3px_rgba(120,120,255,0.15)]"
              : "border-white/10",
        )}
      >
        <span
          className={cn(
            "pointer-events-none absolute left-4 origin-left text-muted-foreground transition-all duration-200",
            active ? "top-2 text-[11px] uppercase tracking-wider text-foreground/80" : "top-1/2 -translate-y-1/2 text-sm",
            multiline && active && "top-2",
            multiline && !active && "top-4 translate-y-0",
          )}
        >
          {label}
        </span>
        {multiline ? (
          <textarea {...(commonProps as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} />
        ) : (
          <input type={type} {...(commonProps as React.InputHTMLAttributes<HTMLInputElement>)} />
        )}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="mt-1.5 text-xs text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </label>
  );
}

function SubmitButton({ status }: { status: Status }) {
  const busy = status !== "idle";
  return (
    <Magnetic strength={0.25}>
      <span
        className={cn(
          "relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-7 text-sm font-medium text-white transition-all",
          "shadow-[0_10px_40px_-10px_rgba(120,120,255,0.6)]",
          "[background:var(--gradient-primary)]",
          busy && "pointer-events-none",
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === "idle" && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex items-center gap-2"
            >
              <button type="submit" className="flex items-center gap-2">
                Send message <Send className="h-4 w-4" />
              </button>
            </motion.span>
          )}
          {status === "submitting" && (
            <motion.span
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <Loader2 className="h-4 w-4 animate-spin" /> Sending…
            </motion.span>
          )}
          {status === "sent" && (
            <motion.span
              key="sent"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, ease: easeOutExpo }}
              className="flex items-center gap-2"
            >
              <Check className="h-4 w-4" /> Message sent
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </Magnetic>
  );
}

function SidePanel() {
  const socials = [
    { icon: Github, label: "GitHub", href: "https://github.com/TavishSingh1" },
    { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/tavishsingh" },
    { icon: Mail, label: "Email", href: "mailto:tavishsingh144@gmail.com" },
  ];
  return (
    <div className="flex flex-col gap-4">
      <GlassCard interactive className="!p-6">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">Reach me directly</div>
        <div className="mt-2 font-display text-xl font-semibold text-foreground">Tavish Singh</div>
        <div className="text-sm text-muted-foreground">Software Engineer</div>
      </GlassCard>

      <GlassCard interactive className="!p-6">
        <div className="flex items-center gap-3">
          <MapPin className="h-5 w-5 text-[color:var(--electric)]" />
          <div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Based in</div>
            <div className="text-base font-medium">Chennai, India · UTC+5:30</div>
          </div>
        </div>
      </GlassCard>

      <GlassCard interactive className="!p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Resume</div>
            <div className="truncate text-base font-medium">tavish-singh.pdf</div>
          </div>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-foreground transition hover:border-white/25 hover:bg-white/10"
          >
            <FileDown className="h-4 w-4" /> Download
          </a>
        </div>
      </GlassCard>

      <GlassCard className="!p-6">
        <div className="text-xs uppercase tracking-wider text-muted-foreground">Elsewhere</div>
        <div className="mt-4 flex gap-3">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? "_self" : "_blank"}
              rel="noreferrer noopener"
              aria-label={label}
              className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-white/25"
            >
              <span
                aria-hidden
                className="absolute inset-0 -translate-y-full bg-gradient-to-b from-[color:var(--electric)]/40 to-transparent transition-transform duration-500 group-hover:translate-y-0"
              />
              <Icon className="relative h-5 w-5 transition group-hover:scale-110 group-hover:text-[color:var(--cyan)]" />
            </a>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
