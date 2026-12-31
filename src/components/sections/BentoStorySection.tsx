import Image from "next/image";
import { Check, Droplets, ShieldCheck } from "lucide-react";
import { QUALITY_METRICS, SPECIALITY_POINTS } from "@/data/siteData";
import { getContactWhatsAppUrl, getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { ActionButton } from "@/components/ui/ActionButton";

export function BentoStorySection() {
  return (
    <section
      id="about"
      aria-labelledby="bento-story-heading"
      className="below-fold-section border-t border-[#dfd8ca] bg-[#f1ece1] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#1a4a37]">
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#d9ab4e]" />
              Why Pilgrims Trust Us
            </p>
            <h2
              id="bento-story-heading"
              className="mt-3 font-display text-[38px] font-semibold leading-[1.06] text-[#141713] sm:text-[48px] lg:text-[54px]"
            >
              Built for Taharah, never mixed loads.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <ActionButton
              variant="primary"
              href={getPickupWhatsAppUrl()}
              external
            >
              Schedule Pickup
            </ActionButton>
            <ActionButton
              variant="outline"
              href={getContactWhatsAppUrl()}
              external
            >
              Ask a Specialist
            </ActionButton>
          </div>
        </div>

        {/* 12-column asymmetric architectural bento grid */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {/* Tall portrait washer room */}
          <div className="relative min-h-[380px] overflow-hidden rounded-lg bg-[#e2dcd0] lg:col-span-4 lg:row-span-2">
            <Image
              src="/images/speciality-machine.webp"
              alt="Clean front-load washing machine surrounded by oak cabinetry and crisp white towels"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091812]/90 via-[#091812]/45 to-transparent p-6 text-white">
              <p className="font-display text-[48px] font-semibold leading-none text-[#d9ab4e] tabular-nums">
                8+
              </p>
              <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/90">
                Years Serving Makkah Guests
              </p>
            </div>
          </div>

          {/* Dark cypress metrics card */}
          <div className="flex flex-col justify-between rounded-lg bg-[#123526] p-7 text-white sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#d9ab4e]">
              <Droplets className="h-4 w-4" aria-hidden="true" />
              Verified Clean Standards
            </div>

            <div className="mt-6 grid grid-cols-2 gap-6">
              {QUALITY_METRICS.map((metric) => (
                <div key={metric.id}>
                  <p className="font-display text-[46px] font-semibold leading-none text-white tabular-nums sm:text-[52px]">
                    {metric.displayValue}
                  </p>
                  <p className="mt-2 text-[13px] font-bold text-[#d9ab4e]">
                    {metric.title}
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-white/75">
                    {metric.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Compact portrait pilgrim photo */}
          <div className="relative min-h-[240px] overflow-hidden rounded-lg bg-[#e2dcd0] lg:col-span-3">
            <Image
              src="/images/about-pilgrim.webp"
              alt="Saudi gentleman holding freshly laundered white towels in a Makkah hotel suite"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 25vw"
              className="object-cover object-top"
            />
          </div>

          {/* Five-point Individual Load Promise card */}
          <div className="rounded-lg border border-[#d4ccb8] bg-white p-7 sm:p-8 lg:col-span-8">
            <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#1a4a37]">
              <ShieldCheck className="h-4 w-4 text-[#a87f34]" aria-hidden="true" />
              The 5-Point Separation Protocol
            </div>
            <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {SPECIALITY_POINTS.map((point, idx) => (
                <div
                  key={point}
                  className={`flex items-start gap-3 text-[14px] leading-[1.6] text-[#363a33] ${
                    idx === SPECIALITY_POINTS.length - 1
                      ? "sm:col-span-2"
                      : ""
                  }`}
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6efe9] text-[#123526]">
                    <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
                  </span>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
