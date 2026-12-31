import Image from "next/image";
import { QUALITY_METRICS } from "@/data/siteData";

export function QualityMetricsStrip() {
  return (
    <section
      aria-label="Cleaning quality metrics"
      className="below-fold-section border-t border-border-soft bg-surface py-14 sm:py-18"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
          {QUALITY_METRICS.map((metric, idx) => (
            <div
              key={metric.id}
              data-aos="fade-up"
              data-aos-delay={idx * 45}
              className="border-t border-border-strong pt-6"
            >
              <p className="font-display text-[56px] font-semibold leading-none tracking-[-0.02em] text-brand-800 tabular-nums sm:text-[64px]">
                {metric.displayValue}
              </p>

              {/* Hairline progress meter */}
              <div
                aria-hidden="true"
                className="mt-4 h-[2px] w-full bg-border-soft"
              >
                <div
                  className="h-full bg-accent-500"
                  style={{ width: `${metric.percentage}%` }}
                />
              </div>

              <h3 className="mt-4 text-[13px] font-semibold uppercase tracking-[0.16em] text-ink-900">
                {metric.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-600">
                {metric.description}
              </p>
            </div>
          ))}
        </div>

        <div
          data-aos="fade-up"
          data-aos-delay={80}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-sm bg-surface-sand lg:col-span-4 lg:aspect-[4/3]"
        >
          <Image
            src="/images/quality-towels.webp"
            alt="Freshly folded plush cotton towels alongside gentle unscented detergent bottles"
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
