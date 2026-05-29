export function PixelGreeter() {
  return (
    <div className="pixel-greeter relative w-36 h-36 sm:w-40 sm:h-40">
      <div className="absolute inset-0 rounded-2xl bg-card/70 border border-primary/15 shadow-[0_12px_28px_var(--glow-primary)] backdrop-blur-sm" />
      <div
        className="absolute -top-5 left-2 px-2 py-1 rounded-sm border-2 border-border-strong bg-card text-foreground z-20"
        style={{ fontSize: "0.6875rem", fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}
      >
        beep bop
      </div>

      <svg
        viewBox="0 0 48 48"
        className="relative z-10 w-full h-full p-3 drop-shadow-[0_8px_18px_rgba(79,70,229,0.22)]"
        style={{ imageRendering: "pixelated" }}
        aria-hidden="true"
      >
        <rect x="14" y="40" width="20" height="2" fill="#111827" opacity="0.12" />

        <rect x="23" y="4" width="2" height="4" fill="#6b7280" />
        <rect x="22" y="2" width="4" height="2" fill="#22d3ee" />

        <rect x="14" y="10" width="20" height="16" fill="#d1d5db" />
        <rect x="14" y="10" width="20" height="2" fill="#374151" />
        <rect x="12" y="12" width="2" height="12" fill="#374151" />
        <rect x="34" y="12" width="2" height="12" fill="#374151" />
        <rect x="14" y="26" width="20" height="2" fill="#374151" />

        <rect x="18" y="16" width="4" height="4" fill="#22d3ee" />
        <rect x="26" y="16" width="4" height="4" fill="#22d3ee" />
        <rect x="22" y="20" width="4" height="2" fill="#4f46e5" />

        <rect x="16" y="28" width="16" height="10" fill="#4f46e5" />
        <rect x="20" y="30" width="8" height="2" fill="#a5b4fc" />
        <rect x="18" y="38" width="4" height="6" fill="#1f2937" />
        <rect x="26" y="38" width="4" height="6" fill="#1f2937" />

        <rect x="12" y="28" width="2" height="8" fill="#9ca3af" />
        <rect x="34" y="28" width="2" height="4" fill="#9ca3af" />

        <g className="pixel-greeter-arm">
          <rect x="34" y="24" width="2" height="4" fill="#9ca3af" />
          <rect x="36" y="20" width="2" height="6" fill="#9ca3af" />
          <rect x="38" y="18" width="2" height="2" fill="#e5e7eb" />
        </g>
      </svg>
    </div>
  );
}
