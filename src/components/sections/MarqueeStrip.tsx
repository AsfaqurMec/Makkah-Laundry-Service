"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { MARQUEE_ITEMS } from "@/data/siteData";

export function MarqueeStrip() {
  const [paused, setPaused] = useState(false);
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-container relative flex items-center overflow-hidden border-y border-border-soft bg-surface-sand py-3.5 text-ink-900 select-none sm:py-4"
      data-paused={paused ? "true" : "false"}
      aria-label="Our laundry services highlights"
    >
      <div className="flex-1 overflow-hidden">
        <div className="marquee-track items-center gap-7 sm:gap-10">
          {repeated.map((label, idx) => (
            <div
              key={`${label}-${idx}`}
              aria-hidden={idx >= MARQUEE_ITEMS.length}
              className="flex shrink-0 items-center gap-7 sm:gap-10"
            >
              <span className="font-display text-[22px] italic font-medium tracking-[0.01em] text-brand-900 sm:text-[26px]">
                {label}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-accent-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right fade + WCAG 2.2.2 Pause/Play control */}
      <div className="relative z-10 flex shrink-0 items-center bg-surface-sand pl-3 pr-3 sm:pr-5">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 inset-y-0 w-12 bg-gradient-to-l from-surface-sand to-transparent"
        />
        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={paused ? "Play service ticker" : "Pause service ticker"}
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface text-brand-800 transition hover:border-brand-800 hover:bg-brand-800 hover:text-surface cursor-pointer"
        >
          {paused ? (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
