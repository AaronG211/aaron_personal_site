import { useTheme } from "./ThemeProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to Morning Edition" : "Switch to Evening Edition"}
      className={`group inline-flex items-center gap-1.5 border border-border bg-card px-2 py-1 text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary ${className}`}
      style={{ fontSize: "0.6875rem", letterSpacing: "0.04em" }}
    >
      <span className={isDark ? "text-muted-foreground" : "text-primary"}>SUN</span>
      <span className="text-border-strong">/</span>
      <span className={isDark ? "text-primary" : "text-muted-foreground"}>MOON</span>
    </button>
  );
}
