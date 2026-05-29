import { portfolioData } from "../data/portfolioData";

export function Footer() {
  const { brand } = portfolioData;

  return (
    <footer className="border-t border-border px-5 py-8" data-editor-path="root.brand">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-muted-foreground" style={{ fontSize: "0.75rem" }}>
          <span className="text-primary">aaron@gao</span>:~$ echo "thanks for scrolling" <span className="cursor-blink" />
        </div>
        <div className="flex flex-col items-start justify-between gap-3 border-t border-border pt-4 sm:flex-row sm:items-center" style={{ fontSize: "0.75rem" }}>
          <span className="text-foreground">{brand.handle}</span>
          <span className="text-muted-foreground">{brand.footerCaption}</span>
          <div className="flex items-center gap-4 text-muted-foreground">
            <span>© {new Date().getFullYear()} {brand.ownerName.trim()}</span>
            <a href="#" className="border border-border px-2 py-0.5 transition-colors hover:border-primary/50 hover:text-primary">
              [↑ top]
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
