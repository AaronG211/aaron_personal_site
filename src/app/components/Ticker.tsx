import { Fragment } from "react";

interface TickerItem {
  label: string;
  delta?: string;
  dir?: "up" | "down" | "flat";
}

/**
 * Stock-ticker-style marquee. Renders the item list twice back-to-back and
 * translates the track by -50% so the loop is seamless.
 */
export function Ticker({
  items,
  reverse = false,
  className = "",
}: {
  items: TickerItem[];
  reverse?: boolean;
  className?: string;
}) {
  const sequence = [...items, ...items];

  return (
    <div className={`ticker-mask relative overflow-hidden ${className}`} aria-hidden="true">
      <div className={`flex w-max ${reverse ? "ticker-track-rev" : "ticker-track"}`}>
        {sequence.map((item, i) => (
          <Fragment key={i}>
            <span className="flex items-center gap-2 px-5">
              <span
                className={
                  item.dir === "up"
                    ? "text-up"
                    : item.dir === "down"
                      ? "text-down"
                      : "text-muted-foreground"
                }
                style={{ fontSize: "0.75rem" }}
              >
                {item.dir === "up" ? "▲" : item.dir === "down" ? "▼" : "•"}
              </span>
              <span className="text-foreground" style={{ fontSize: "0.8125rem", letterSpacing: "0.02em" }}>
                {item.label}
              </span>
              {item.delta && (
                <span
                  className={item.dir === "down" ? "text-down" : "text-up"}
                  style={{ fontSize: "0.75rem" }}
                >
                  {item.delta}
                </span>
              )}
            </span>
            <span className="text-border-strong" style={{ fontSize: "0.75rem" }}>
              |
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
