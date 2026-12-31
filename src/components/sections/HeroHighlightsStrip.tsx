import { ShieldCheck, Sparkles, UserCheck, Waves } from "lucide-react";
import { HERO_HIGHLIGHTS } from "@/data/siteData";
import type { HeroHighlightItem } from "@/types";

function HighlightIcon({ icon }: { icon: HeroHighlightItem["icon"] }) {
  const props = { className: "h-4.5 w-4.5 text-accent-300", "aria-hidden": true as const };
  switch (icon) {
    case "washer":
      return <Waves {...props} />;
    case "sanitary":
      return <Sparkles {...props} />;
    case "team":
      return <UserCheck {...props} />;
    case "finish":
      return <ShieldCheck {...props} />;
  }
}

export function HeroHighlightsStrip() {
  return (
    <section
      aria-label="Key service standards"
      className="bg-brand-950 text-surface"
    >
      <div className="mx-auto grid max-w-7xl divide-y divide-surface/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-surface/10">
        {HERO_HIGHLIGHTS.map((item, idx) => (
          <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={idx * 45}
            className="flex flex-col justify-start px-6 py-8 sm:px-7 lg:py-9"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-display text-[22px] italic text-accent-300 tabular-nums">
                0{idx + 1}
              </span>
              <HighlightIcon icon={item.icon} />
            </div>

            <div className="mt-5">
              <h2 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-surface">
                {item.title}
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-surface/68">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
