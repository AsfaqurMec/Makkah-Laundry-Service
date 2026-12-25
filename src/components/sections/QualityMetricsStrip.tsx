import Image from "next/image";
import { QUALITY_METRICS } from "@/data/siteData";

function ProgressRing({
  percentage,
  displayValue,
}: {
  percentage: number;
  displayValue: string;
}) {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex h-[74px] w-[74px] shrink-0 items-center justify-center">
      <svg
        width="74"
        height="74"
        viewBox="0 0 74 74"
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="37"
          cy="37"
          r={radius}
          fill="none"
          stroke="#d9e4f2"
          strokeWidth="5"
        />
        <circle
          cx="37"
          cy="37"
          r={radius}
          fill="none"
          stroke="#1d5ec4"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span className="absolute text-sm font-extrabold tracking-tight text-ink-900">
        {displayValue}
      </span>
    </div>
  );
}

export function QualityMetricsStrip() {
  return (
    <section
      aria-label="Cleaning quality metrics"
      className="below-fold-section border-y border-border-soft bg-surface-cool py-10 sm:py-12"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {QUALITY_METRICS.map((metric, idx) => (
          <div
            key={metric.id}
            data-aos="fade-up"
            data-aos-delay={idx * 45}
            className="flex items-center gap-4 lg:col-span-4"
          >
            <ProgressRing
              percentage={metric.percentage}
              displayValue={metric.displayValue}
            />
            <div>
              <h3 className="text-[15px] font-extrabold text-ink-900">
                {metric.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-600">
                {metric.description}
              </p>
            </div>
          </div>
        ))}

        <div
          data-aos="fade-up"
          data-aos-delay={70}
          className="relative aspect-[16/7] w-full overflow-hidden rounded-2xl bg-white shadow-sm md:col-span-2 lg:col-span-4"
        >
          <Image
            src="/images/quality-towels.webp"
            alt="Colorful freshly folded plush towels alongside clean eco detergent bottles"
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
