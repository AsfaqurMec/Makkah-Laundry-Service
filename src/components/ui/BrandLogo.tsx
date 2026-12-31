interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({
  variant = "light",
  className = "",
}: BrandLogoProps) {
  const isDarkBg = variant === "dark";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Architectural sanctuary arch & folded linen monogram */}
      <svg
        width="38"
        height="38"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="46"
          height="46"
          rx="2"
          fill={isDarkBg ? "#122c22" : "#163629"}
          stroke={isDarkBg ? "#c79f52" : "#c79f52"}
          strokeWidth="1.2"
          strokeOpacity="0.65"
        />
        {/* Pointed Haram arch outline */}
        <path
          d="M12 37V22.5C12 16 24 9.5 24 9.5C24 9.5 36 16 36 22.5V37"
          stroke="#c79f52"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner crisp folded linen crest */}
        <path
          d="M16.5 34H31.5M18.5 29.5H29.5M21 25H27"
          stroke="#fbf9f4"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Center diamond star */}
        <path
          d="M24 16L25.8 18.8L24 21.6L22.2 18.8L24 16Z"
          fill="#c79f52"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[22px] font-semibold tracking-[0.09em] ${
            isDarkBg ? "text-surface" : "text-ink-900"
          }`}
        >
          MAKKAH
        </span>
        <span
          className={`mt-1 text-[9.5px] font-medium uppercase tracking-[0.26em] ${
            isDarkBg ? "text-accent-300" : "text-brand-700"
          }`}
        >
          Laundry Service
        </span>
      </span>
    </span>
  );
}
