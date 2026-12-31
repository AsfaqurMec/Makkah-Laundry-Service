"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Zap } from "lucide-react";
import { PRICING_PLANS } from "@/data/siteData";
import { getPlanWhatsAppUrl } from "@/lib/whatsapp";

const WEIGHT_PRESETS = [
  { label: "Solo · 3 kg", value: 3 },
  { label: "Standard · 5 kg", value: 5 },
  { label: "Family · 10 kg", value: 10 },
  { label: "Group · 15 kg", value: 15 },
];

export function PricingSection() {
  const [weightKg, setWeightKg] = useState(5);

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="below-fold-section border-t border-[#dfd8ca] bg-white py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + interactive bag estimator bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#1a4a37]">
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#d9ab4e]" />
              Transparent Tariff
            </p>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-[38px] font-semibold leading-[1.06] text-[#141713] sm:text-[48px] lg:text-[54px]"
            >
              Honest per-kilo rates. Estimate before pickup.
            </h2>
          </div>

          <div className="w-full rounded-lg border border-[#d4ccb8] bg-[#fbf9f4] p-5 lg:max-w-md">
            <div className="flex items-baseline justify-between gap-3">
              <label
                htmlFor="laundry-weight-slider"
                className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#123526]"
              >
                Estimated Bag Weight
              </label>
              <span className="font-display text-[32px] font-semibold leading-none text-[#123526] tabular-nums">
                {weightKg} kg
              </span>
            </div>

            <input
              id="laundry-weight-slider"
              type="range"
              min={1}
              max={20}
              step={1}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="atelier-slider mt-3"
            />

            <div className="mt-4 flex flex-wrap gap-2">
              {WEIGHT_PRESETS.map((preset) => {
                const active = weightKg === preset.value;
                return (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => setWeightKg(preset.value)}
                    className={`rounded-md border px-3 py-1.5 text-[12px] font-bold transition cursor-pointer ${
                      active
                        ? "border-[#123526] bg-[#123526] text-white"
                        : "border-[#c8bfad] bg-white text-[#123526] hover:border-[#123526]"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Full-width horizontal tariff rows (NOT 3 vertical SaaS cards!) */}
        <div className="mt-10 space-y-4">
          {PRICING_PLANS.map((plan) => {
            const isPopular = Boolean(plan.popular);
            const pickupFee = isPopular ? 5 : 0;
            const estimatedTotal = weightKg * plan.price + pickupFee;
            const planWhatsAppHref = getPlanWhatsAppUrl(
              plan.name,
              plan.subtitle,
              plan.price,
              plan.unit,
              weightKg,
              pickupFee
            );

            return (
              <div
                key={plan.id}
                className={`grid items-center gap-6 rounded-lg border-2 p-6 sm:p-7 lg:grid-cols-12 lg:gap-8 ${
                  isPopular
                    ? "border-[#123526] bg-[#123526] text-white shadow-[0_22px_50px_-26px_rgba(9,24,18,0.5)]"
                    : "border-[#d8d0c0] bg-[#fbf9f4] text-[#171a16]"
                }`}
              >
                {/* Plan title */}
                <div className="lg:col-span-3">
                  {isPopular && (
                    <span className="mb-2 inline-flex items-center gap-1 rounded-md bg-[#d9ab4e] px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#091812]">
                      <Zap className="h-3 w-3 fill-current" aria-hidden="true" />
                      Most Popular · 3-Hr
                    </span>
                  )}
                  <h3 className="font-display text-[30px] font-semibold leading-none">
                    {plan.name}
                  </h3>
                  <p
                    className={`mt-1.5 text-[13.5px] font-medium ${
                      isPopular ? "text-white/80" : "text-[#4f544b]"
                    }`}
                  >
                    {plan.subtitle}
                  </p>
                </div>

                {/* Horizontal feature pills */}
                <ul className="grid gap-x-6 gap-y-2 text-[13.5px] sm:grid-cols-2 lg:col-span-4">
                  {plan.features.slice(0, 4).map((feat) => (
                    <li
                      key={feat}
                      className={`flex items-start gap-2 ${
                        isPopular ? "text-white/90" : "text-[#363a33]"
                      }`}
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          isPopular ? "text-[#d9ab4e]" : "text-[#1a4a37]"
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Rate + live calculated total */}
                <div className="border-t border-current/15 pt-4 lg:col-span-2 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
                  <p className="font-display text-[36px] font-semibold leading-none tabular-nums">
                    SAR {plan.price}
                    <span
                      className={`ml-1 font-sans text-xs font-semibold ${
                        isPopular ? "text-white/75" : "text-[#555951]"
                      }`}
                    >
                      /{plan.unit}
                    </span>
                  </p>
                  <p
                    className={`mt-1.5 text-[12.5px] font-bold tabular-nums ${
                      isPopular ? "text-[#f2cc7b]" : "text-[#123526]"
                    }`}
                  >
                    {weightKg} kg ≈ SAR {estimatedTotal}
                  </p>
                </div>

                {/* High-contrast solid action button */}
                <div className="lg:col-span-3 lg:flex lg:justify-end">
                  <a
                    href={planWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book ${plan.name} for estimated ${weightKg} kg on WhatsApp`}
                    className={`group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md border-2 px-6 py-3 text-[13.5px] font-bold transition-colors lg:w-auto ${
                      isPopular
                        ? "border-[#d9ab4e] bg-[#d9ab4e] text-[#091812] hover:bg-[#e7be6b]"
                        : "border-[#123526] bg-[#123526] text-white hover:bg-[#0a2117]"
                    }`}
                  >
                    <span>Book This Plan</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
