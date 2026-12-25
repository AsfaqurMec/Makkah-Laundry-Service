import { Sparkle } from "lucide-react";
import { MARQUEE_ITEMS } from "@/data/siteData";

export function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-container relative overflow-hidden bg-blue-100/80 py-3.5 text-white select-none sm:py-4"
      aria-label="Our laundry services highlights"
    >
      <div className="marquee-track items-center gap-6 sm:gap-8">
        {repeated.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            aria-hidden={idx >= MARQUEE_ITEMS.length}
            className="flex shrink-0 items-center gap-6 sm:gap-8"
          >
            <span className="text-xl italic font-bold tracking-tight text-blue-400 sm:text-xl lg:text-[24px]">
              {label}
            </span>
            <Sparkle
              className="h-6 w-6 shrink-0 fill-accent-400/75 text-accent-400/75 sm:h-6 sm:w-6"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
