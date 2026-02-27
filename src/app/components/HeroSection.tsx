import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { PixelGreeter } from "./PixelGreeter";

export function HeroSection() {
  const { hero } = portfolioData;
  const [greeterPosition, setGreeterPosition] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const updateGreeterPosition = () => {
      const heroElement = document.querySelector<HTMLElement>("[data-hero-root='true']");
      const contactNavLink = document.querySelector<HTMLElement>("[data-nav-contact='true']");
      const linkedinIcon = document.querySelector<HTMLElement>("[data-hero-linkedin='true']");

      if (!heroElement) {
        return;
      }

      const heroRect = heroElement.getBoundingClientRect();
      const contactRect = contactNavLink?.getBoundingClientRect();
      const linkedinRect = linkedinIcon?.getBoundingClientRect();

      // Fallback keeps the greeter visible even if anchors are temporarily missing.
      const fallbackX = heroRect.width * 0.82;
      const fallbackY = heroRect.height * 0.72;
      const targetX = contactRect
        ? contactRect.left + contactRect.width / 2 - heroRect.left
        : fallbackX;
      const targetY = linkedinRect
        ? linkedinRect.top + linkedinRect.height / 2 - heroRect.top
        : fallbackY;
      const paddingX = 72;
      const paddingY = 88;

      const clampedX = Math.min(Math.max(targetX, paddingX), heroRect.width - paddingX);
      const clampedY = Math.min(Math.max(targetY, paddingY), heroRect.height - paddingY);
      setGreeterPosition({ x: clampedX, y: clampedY });
    };

    updateGreeterPosition();
    window.addEventListener("resize", updateGreeterPosition);
    window.addEventListener("scroll", updateGreeterPosition, { passive: true });
    return () => {
      window.removeEventListener("resize", updateGreeterPosition);
      window.removeEventListener("scroll", updateGreeterPosition);
    };
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      data-editor-path="root.hero"
      data-hero-root="true"
    >
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-20" aria-hidden="true">
        {greeterPosition && (
          <div
            className="absolute"
            style={{
              left: `${greeterPosition.x}px`,
              top: `${greeterPosition.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <PixelGreeter />
          </div>
        )}
      </div>

      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 -left-40 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-40 w-[500px] h-[500px] bg-indigo-200/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-50/40 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle, #4f46e5 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary mb-8"
            style={{ fontSize: "0.875rem" }}
            data-editor-path="root.hero.availabilityText"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/75 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            {hero.availabilityText}
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-foreground mb-6 tracking-tight"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.1, fontWeight: 700 }}
          data-editor-path="root.hero.name"
        >
          {hero.headingPrefix}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-violet-500">
            {hero.name}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-muted-foreground max-w-2xl mx-auto mb-10"
          style={{ fontSize: "1.25rem", lineHeight: 1.7 }}
          data-editor-path="root.hero.intro"
        >
          {hero.intro}{" "}
          {hero.focusAreas.map((area, idx) => (
            <span
              key={`${area}-${idx}`}
              className="text-foreground"
              style={{ fontWeight: 500 }}
              data-editor-path={`root.hero.focusAreas[${idx}]`}
            >
              {area}
              {idx < hero.focusAreas.length - 1 && (idx === hero.focusAreas.length - 2 ? ", and " : ", ")}
            </span>
          ))}
          .
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={hero.primaryCta.href}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20"
            style={{ fontSize: "0.9375rem", fontWeight: 500 }}
            data-editor-path="root.hero.primaryCta"
          >
            {hero.primaryCta.label}
          </a>
          <a
            href={hero.secondaryCta.href}
            className="inline-flex items-center gap-2 px-6 py-3 border border-border bg-white text-foreground rounded-lg hover:border-primary/30 hover:bg-secondary transition-all"
            style={{ fontSize: "0.9375rem", fontWeight: 500 }}
            data-editor-path="root.hero.secondaryCta"
          >
            {hero.secondaryCta.label}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center justify-center gap-5 mt-12"
        >
          {hero.socialLinks.map(({ icon: Icon, href, label }, index) => (
            <a
              key={label}
              href={href}
              className="p-2.5 text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              aria-label={label}
              data-editor-path={`root.hero.socialLinks[${index}]`}
              data-hero-linkedin={label.toLowerCase().includes("linkedin") ? "true" : undefined}
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="w-5 h-5" />
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
