import { Terminal } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export function Footer() {
  const { brand } = portfolioData;

  return (
    <footer className="py-8 px-6 border-t border-border bg-background" data-editor-path="root.brand">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Terminal className="w-4 h-4" />
          <span style={{ fontSize: "0.8125rem", fontFamily: "'JetBrains Mono', monospace" }}>
            {brand.handle}
          </span>
        </div>
        <p className="text-muted-foreground" style={{ fontSize: "0.8125rem" }}>
          {brand.footerCaption}
        </p>
        <p className="text-muted-foreground" style={{ fontSize: "0.75rem" }}>
          &copy; {new Date().getFullYear()} {brand.ownerName}
        </p>
      </div>
    </footer>
  );
}
