interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  watermark?: string;
  subtitle?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  theme = "light",
  id,
  className = "",
}: SectionHeadingProps) {
  const isDark = theme === "dark";
  const isCenter = align === "center";

  return (
    <div
      className={`relative ${isCenter ? "mx-auto max-w-2xl text-center" : "text-left"} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] ${
          isDark ? "text-accent-300" : "text-brand-700"
        } ${isCenter ? "justify-center" : "justify-start"}`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-7 ${isDark ? "bg-accent-400/70" : "bg-accent-500"}`}
        />
        <span>{eyebrow}</span>
        {isCenter && (
          <span
            aria-hidden="true"
            className={`h-px w-7 ${isDark ? "bg-accent-400/70" : "bg-accent-500"}`}
          />
        )}
      </div>

      <h2
        id={id}
        className={`mt-3.5 font-display text-[36px] font-semibold leading-[1.06] tracking-[-0.015em] sm:text-[46px] lg:text-[52px] ${
          isDark ? "text-surface" : "text-ink-900"
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-[15px] leading-[1.7] ${
            isDark ? "text-surface/75" : "text-ink-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
