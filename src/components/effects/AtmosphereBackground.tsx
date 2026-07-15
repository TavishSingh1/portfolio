/**
 * Site-wide subtle atmosphere: aurora blobs + noise overlay.
 * Fixed, pointer-events none, GPU-friendly, respects reduced motion.
 */
export function AtmosphereBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      {/* Slow aurora blobs */}
      <div className="absolute -left-1/4 top-[10%] h-[60vh] w-[60vh] rounded-full bg-[color:var(--electric)]/15 blur-[120px] motion-safe:animate-[float_18s_ease-in-out_infinite]" />
      <div className="absolute right-[-15%] top-[40%] h-[55vh] w-[55vh] rounded-full bg-[color:var(--purple)]/15 blur-[140px] motion-safe:animate-[float_22s_ease-in-out_infinite_reverse]" />
      <div className="absolute bottom-[-20%] left-[30%] h-[50vh] w-[50vh] rounded-full bg-[color:var(--cyan)]/10 blur-[130px] motion-safe:animate-[float_26s_ease-in-out_infinite]" />
      {/* Fine grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at 50% 30%, black 0%, transparent 75%)",
        }}
      />
      {/* Noise */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.5 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.5)_100%)]" />
    </div>
  );
}
