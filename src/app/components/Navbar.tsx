import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { ThemeToggle } from "./ThemeToggle";

function useClock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now.toLocaleTimeString("en-US", { hour12: false });
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const { navLinks, brand } = portfolioData;
  const clock = useClock();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace("#", "")).filter(Boolean);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [navLinks]);

  return (
    <motion.nav
      initial={{ y: -120 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "border-border bg-background/92 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
      data-editor-path="root.navLinks"
    >
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-between gap-4 px-5">
        {/* Brand prompt */}
        <a href="#" className="flex items-center gap-2 shrink-0" data-editor-path="root.brand">
          <span className="blink text-primary">▮</span>
          <span style={{ fontSize: "0.875rem", fontWeight: 600, letterSpacing: "-0.01em" }}>
            <span className="text-primary">aaron</span>
            <span className="text-muted-foreground">@</span>
            <span className="text-foreground">gao</span>
            <span className="text-muted-foreground">:~$</span>
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link, index) => {
            const id = link.href.replace("#", "");
            const isActive = activeId === id;
            const num = String(index + 1).padStart(2, "0");
            return (
              <a
                key={link.href}
                href={link.href}
                className={`group flex items-center gap-1.5 border px-2.5 py-1 transition-colors ${
                  isActive
                    ? "border-primary/60 bg-primary/10 text-primary"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
                }`}
                style={{ fontSize: "0.75rem", letterSpacing: "0.03em" }}
                data-editor-path={`root.navLinks[${index}]`}
                data-nav-contact={link.href === "#contact" ? "true" : undefined}
              >
                <span className={isActive ? "text-primary" : "text-muted-foreground/60"}>{num}</span>
                <span className="uppercase">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Right: clock + status + toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden text-muted-foreground lg:inline" style={{ fontSize: "0.75rem" }}>
            {clock}
          </span>
          <span className="hidden items-center gap-1.5 text-up sm:flex" style={{ fontSize: "0.6875rem", letterSpacing: "0.03em" }}>
            <span className="h-1.5 w-1.5 bg-up blink" />
            LIVE
          </span>
          <ThemeToggle />
          <button
            className="flex h-7 w-7 items-center justify-center border border-border text-foreground md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-background/95 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col px-5 py-3">
              {navLinks.map((link, index) => {
                const num = String(index + 1).padStart(2, "0");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-2 py-2 text-muted-foreground transition-colors hover:text-primary"
                    style={{ fontSize: "0.8125rem", letterSpacing: "0.03em" }}
                    onClick={() => setMobileOpen(false)}
                    data-editor-path={`root.navLinks[${index}]`}
                  >
                    <span className="text-primary/60">{num}</span>
                    <span className="uppercase">{link.label}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
