import { Sparkles } from "lucide-react";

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
  watermark,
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
      {watermark && (
        <span
          aria-hidden="true"
          className={`section-watermark pointer-events-none absolute -top-3 ${
            isCenter ? "left-1/2 -translate-x-1/2" : "left-0"
          } whitespace-nowrap ${
            isDark ? "!text-white/[0.06]" : ""
          }`}
        >
          {watermark}
        </span>
      )}
      <div
        className={`relative z-10 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] ${
          isDark ? "text-accent-400" : "text-brand-700"
        }`}
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        id={id}
        className={`relative z-10 mt-2 text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl ${
          isDark ? "text-white" : "text-ink-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`relative z-10 mt-3 text-[15px] leading-relaxed ${
            isDark ? "text-white/80" : "text-ink-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
