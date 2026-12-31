import { Star } from "lucide-react";

interface TrustBadgesProps {
  theme?: "light" | "dark";
  className?: string;
}

export function TrustBadges({
  theme = "light",
  className = "",
}: TrustBadgesProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-wrap items-center gap-x-7 gap-y-3 ${className}`}
      aria-label="Customer review ratings"
    >
      <div className="flex items-center gap-3">
        <div
          className={`flex items-center gap-0.5 ${
            isDark ? "text-accent-300" : "text-accent-500"
          }`}
          aria-hidden="true"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-current" />
          ))}
        </div>
        <span
          className={`text-[12px] tracking-wide ${
            isDark ? "text-surface/80" : "text-ink-600"
          }`}
        >
          <strong
            className={`font-semibold tabular-nums ${
              isDark ? "text-surface" : "text-ink-900"
            }`}
          >
            4.9 / 5.0
          </strong>{" "}
          Google Rating
        </span>
      </div>

      <span
        aria-hidden="true"
        className={`hidden h-4 w-px sm:block ${
          isDark ? "bg-surface/20" : "bg-border-strong"
        }`}
      />

      <div
        className={`text-[12px] tracking-wide ${
          isDark ? "text-surface/80" : "text-ink-600"
        }`}
      >
        <strong
          className={`font-semibold tabular-nums ${
            isDark ? "text-surface" : "text-ink-900"
          }`}
        >
          9,000+
        </strong>{" "}
        Pilgrim Orders ·{" "}
        <span className={isDark ? "text-accent-300" : "text-brand-700"}>
          Trustpilot Verified
        </span>
      </div>
    </div>
  );
}
