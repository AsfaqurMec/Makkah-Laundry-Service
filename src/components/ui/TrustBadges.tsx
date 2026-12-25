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
      className={`flex flex-wrap items-center gap-x-8 gap-y-4 ${className}`}
      aria-label="Customer review ratings"
    >
      {/* Trustpilot Badge */}
      <div className="flex flex-col gap-1">
        <span
          className={`text-[11px] font-medium ${
            isDark ? "text-white/75" : "text-ink-600"
          }`}
        >
          Review On
        </span>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={i}
                className="flex h-4 w-4 items-center justify-center bg-[#00b67a] text-white"
              >
                <Star className="h-2.5 w-2.5 fill-current" />
              </span>
            ))}
          </div>
          <span
            className={`text-xs font-bold ${
              isDark ? "text-white" : "text-ink-900"
            }`}
          >
            Trustpilot
          </span>
        </div>
        <span
          className={`text-[11px] ${
            isDark ? "text-white/70" : "text-ink-600"
          }`}
        >
          <strong className={isDark ? "text-white" : "text-ink-900"}>
            9K+
          </strong>{" "}
          Reviews
        </span>
      </div>

      {/* Subtle Divider */}
      <span
        aria-hidden="true"
        className={`hidden h-10 w-px sm:block ${
          isDark ? "bg-white/20" : "bg-border-soft"
        }`}
      />

      {/* Google Review Badge */}
      <div className="flex items-center gap-2.5">
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            fill="#4285F4"
            d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
          />
          <path
            fill="#34A853"
            d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
          />
          <path
            fill="#EA4335"
            d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
          />
        </svg>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-0.5 text-[#fbbc05]" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
          <span
            className={`text-[11px] font-medium ${
              isDark ? "text-white/80" : "text-ink-600"
            }`}
          >
            Review{" "}
            <strong className={isDark ? "text-white" : "text-ink-900"}>
              4.9/5.0
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
}
