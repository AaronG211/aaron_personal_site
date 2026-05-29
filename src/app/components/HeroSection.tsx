import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { Ticker } from "./Ticker";

const fadeUp = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
};

export function HeroSection() {
  const { hero, about } = portfolioData;

  // Build the ticker from focus areas + skill tags.
  const tickerItems = [
    ...hero.focusAreas.map((a, i) => ({ label: a.toUpperCase(), dir: (i % 2 === 0 ? "up" : "flat") as const })),
    ...about.skills.flatMap((s) => s.tags.slice(0, 2).map((t) => ({ label: t.trim().toUpperCase(), dir: "flat" as const }))),
  ];

  return (
    <section
      className="relative flex min-h-screen items-center overflow-hidden pt-12"
      data-editor-path="root.hero"
      data-hero-root="true"
    >
      {/* Texture: terminal grid + scanlines, faded toward the bottom */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 18% 0%, color-mix(in oklab, var(--primary) 9%, transparent), transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-5 lg:grid-cols-[1.4fr_1fr] lg:items-center">
        {/* Left: whoami output */}
        <div>
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-2 text-muted-foreground"
            style={{ fontSize: "0.8125rem" }}
          >
            <span className="text-primary">aaron@gao</span>:<span className="text-foreground">~</span>$ whoami
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 text-foreground"
            data-editor-path="root.hero.name"
            style={{ fontSize: "clamp(2.75rem, 8vw, 5.5rem)", fontWeight: 700, lineHeight: 0.98, letterSpacing: "-0.04em" }}
          >
            <span className="cursor-blink">{hero.name}</span>
          </motion.h1>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-primary"
            style={{ fontSize: "clamp(0.95rem, 1.8vw, 1.25rem)", fontWeight: 500 }}
          >
            <span className="text-muted-foreground">{">"}</span>
            Software Engineer
            <span className="text-border-strong">//</span>
            Data Scientist
          </motion.div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="font-body mt-6 max-w-xl text-muted-foreground"
            style={{ fontSize: "1.0625rem", lineHeight: 1.7 }}
            data-editor-path="root.hero.intro"
          >
            {hero.intro}{" "}
            {hero.focusAreas.map((area, idx) => (
              <span key={`${area}-${idx}`} className="text-foreground" style={{ fontWeight: 600 }} data-editor-path={`root.hero.focusAreas[${idx}]`}>
                {area}
                {idx < hero.focusAreas.length - 1 && (idx === hero.focusAreas.length - 2 ? ", and " : ", ")}
              </span>
            ))}
            .
          </motion.p>

          {/* Status line */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 inline-flex items-center gap-2 border border-up/40 bg-up/10 px-3 py-1.5 text-up"
            style={{ fontSize: "0.75rem", letterSpacing: "0.05em" }}
            data-editor-path="root.hero.availabilityText"
          >
            <span className="h-1.5 w-1.5 bg-up blink" />
            STATUS: {hero.availabilityText.toUpperCase().replace(/\s+/g, "_")}
          </motion.div>

          {/* CTAs */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.58 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-2 border border-primary bg-primary px-5 py-2.5 text-primary-foreground transition-colors hover:bg-transparent hover:text-primary"
              style={{ fontSize: "0.875rem", fontWeight: 600 }}
              data-editor-path="root.hero.primaryCta"
            >
              <span className="opacity-60">$</span> ./view_work
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 border border-border-strong px-5 py-2.5 text-foreground transition-colors hover:border-primary hover:text-primary"
              style={{ fontSize: "0.875rem", fontWeight: 600 }}
              data-editor-path="root.hero.secondaryCta"
            >
              <span className="opacity-60">$</span> ./contact
            </a>
          </motion.div>

          {/* Socials */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.66 }}
            className="mt-7 flex items-center gap-2"
          >
            {hero.socialLinks.map(({ href, label }, index) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="border border-border px-2.5 py-1 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
                style={{ fontSize: "0.6875rem", letterSpacing: "0.04em" }}
                data-editor-path={`root.hero.socialLinks[${index}]`}
                data-hero-linkedin={label.toLowerCase().includes("linkedin") ? "true" : undefined}
              >
                [{label.toLowerCase()}]
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right: stats readout panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="panel hidden lg:block"
        >
          <div className="flex items-center justify-between border-b border-border px-3 py-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-down/70" />
              <span className="h-2 w-2 rounded-full bg-amber/70" />
              <span className="h-2 w-2 rounded-full bg-up/70" />
              <span className="ml-2">~/stats.json</span>
            </span>
            <span>READ-ONLY</span>
          </div>
          <div className="space-y-3 p-4">
            {about.stats.map((stat) => (
              <div key={stat.label} className="leader" style={{ fontSize: "0.8125rem" }}>
                <span className="text-muted-foreground">{stat.label.trim()}</span>
                <span className="leader-fill" />
                <span className="text-primary" style={{ fontWeight: 600 }}>{stat.value}</span>
              </div>
            ))}
            <div className="mt-3 border-t border-border pt-3">
              <div className="mb-2 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>// focus_areas</div>
              <div className="flex flex-wrap gap-1.5">
                {hero.focusAreas.map((a) => (
                  <span key={a} className="border border-border bg-muted/40 px-2 py-0.5 text-muted-foreground" style={{ fontSize: "0.6875rem" }}>
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Ticker tape pinned to the bottom of the hero */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="absolute inset-x-0 bottom-0 border-t border-border bg-card/60 py-2 backdrop-blur-sm"
      >
        <Ticker items={tickerItems} />
      </motion.div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute bottom-14 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary lg:block"
        aria-label="Scroll to about"
      >
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="block">
          <ArrowDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
