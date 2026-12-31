"use client";

import { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, ShieldCheck } from "lucide-react";
import { SERVICES } from "@/data/siteData";
import { getServiceWhatsAppUrl } from "@/lib/whatsapp";
import { ActionButton } from "@/components/ui/ActionButton";

interface ServicesSectionProps {
  title?: string;
  watermark?: string;
  subtitle?: string;
  id?: string;
}

export function ServicesSection({
  title = "Every garment, treated on its own dedicated line.",
  subtitle = "Select any care line below to preview turnaround, pricing, and what we handle — or open the complete care guide.",
  id = "services",
}: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabPrefix = useId();
  const active = SERVICES[activeIndex];
  const panelId = `${tabPrefix}-panel`;

  return (
    <section
      id={id}
      aria-labelledby="services-heading"
      className="below-fold-section overflow-x-clip bg-[#fbf9f4] py-14 sm:py-20 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#d4ccb8] pb-7 sm:gap-6 sm:pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#1a4a37]">
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#d9ab4e]" />
              Our Care Menu
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-display text-[34px] font-semibold leading-[1.06] text-[#141713] sm:text-[46px] lg:text-[54px]"
            >
              {title}
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#4f544b]">
            {subtitle}
          </p>
        </div>

        {/* Interactive Master-Detail Showcase
            - Mobile (< sm): compact 2x3 selector grid directly above detail card
            - Tablet (sm..lg): compact 3x2 selector grid directly above detail card
            - Desktop (lg+): side-by-side 5/7 vertical tablist + large detail panel */}
        <div className="mt-8 grid items-start gap-6 sm:mt-10 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Selector tabs */}
          <div
            role="tablist"
            aria-label="Laundry services menu"
            className="grid min-w-0 grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:col-span-5 lg:flex lg:flex-col lg:gap-0 lg:divide-y lg:divide-[#dfd8ca] lg:border-y lg:border-[#dfd8ca]"
          >
            {SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              const tabId = `${tabPrefix}-tab-${service.id}`;
              return (
                <button
                  key={service.id}
                  id={tabId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={panelId}
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex min-w-0 flex-col justify-between rounded-lg border p-3.5 text-left transition-colors cursor-pointer sm:p-4 lg:flex-row lg:items-center lg:gap-3 lg:rounded-none lg:border-0 lg:px-4 lg:py-4.5 xl:px-5 xl:py-5 ${
                    isSelected
                      ? "border-[#123526] bg-[#123526] text-white"
                      : "border-[#d8d0c0] bg-white text-[#171a16] hover:border-[#123526]/60 hover:bg-[#f1ece1] lg:bg-transparent"
                  }`}
                >
                  <div className="flex min-w-0 flex-1 items-start gap-2.5 lg:items-baseline lg:gap-3.5">
                    <span
                      className={`shrink-0 font-display text-[18px] italic tabular-nums lg:text-[21px] ${
                        isSelected ? "text-[#d9ab4e]" : "text-[#8e7438]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block font-display text-[19px] font-semibold leading-snug sm:text-[21px] xl:text-[23px]">
                        {service.shortTitle}
                      </span>
                      <span
                        className={`mt-1 hidden text-[12px] leading-snug lg:block ${
                          isSelected ? "text-white/75" : "text-[#555951]"
                        }`}
                      >
                        {service.turnaround}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2.5 flex shrink-0 items-center justify-between gap-2 lg:mt-0 lg:justify-end">
                    <span
                      className={`whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-bold tabular-nums sm:text-[11.5px] lg:px-2.5 lg:text-[12px] ${
                        isSelected
                          ? "bg-[#d9ab4e] text-[#091812]"
                          : "bg-[#ebe4d6] text-[#123526]"
                      }`}
                    >
                      SAR {service.priceFrom}/{service.priceUnit}
                    </span>
                    <ArrowRight
                      className={`hidden h-4 w-4 shrink-0 transition-transform xl:block ${
                        isSelected
                          ? "translate-x-0.5 text-[#d9ab4e]"
                          : "text-[#85887f] group-hover:translate-x-0.5"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dynamic detail showcase panel */}
          <div
            id={panelId}
            role="tabpanel"
            aria-labelledby={`${tabPrefix}-tab-${active.id}`}
            className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-[#d4ccb8] bg-white shadow-[0_20px_50px_-28px_rgba(9,24,18,0.22)] lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f1ece1] sm:aspect-[16/9]">
              <Image
                src={active.image}
                alt={active.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
              <div className="absolute left-3 top-3 rounded-md bg-[#123526]/92 px-3 py-1.5 text-[11.5px] font-bold text-[#f3d085] backdrop-blur-sm sm:left-4 sm:top-4 sm:px-3.5 sm:text-[12px]">
                From SAR {active.priceFrom} / {active.priceUnit}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5 sm:p-7 xl:p-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] font-semibold text-[#1a4a37] sm:text-[12.5px]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock
                      className="h-4 w-4 shrink-0 text-[#a87f34]"
                      aria-hidden="true"
                    />
                    <span>{active.turnaround}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-[#a87f34]"
                      aria-hidden="true"
                    />
                    <span>Individual Customer Load</span>
                  </span>
                </div>

                <h3 className="mt-3 font-display text-[28px] font-semibold leading-tight text-[#141713] sm:text-[34px] xl:text-[36px]">
                  {active.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#4f544b] sm:text-[15px]">
                  {active.overview}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {active.serviceHighlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-[13.5px] font-medium text-[#222620]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1a4a37]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[#e7e1d5] pt-5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:pt-6">
                <ActionButton
                  variant="primary"
                  href={getServiceWhatsAppUrl(
                    active.title,
                    active.planSuggestion
                  )}
                  external
                  className="w-full px-5 sm:w-auto"
                >
                  Book {active.shortTitle}
                </ActionButton>
                <ActionButton
                  variant="outline"
                  href={`/services/${active.slug}`}
                  className="w-full px-5 sm:w-auto"
                >
                  Read Care Guide
                </ActionButton>
              </div>
            </div>
          </div>
        </div>

        {/* SEO-friendly direct crawl links strip below panel */}
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#dfd8ca] pt-5 text-[13px] font-medium text-[#4f544b]">
          <span className="font-bold text-[#123526]">Quick Links:</span>
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="underline decoration-[#c8bfad] underline-offset-4 transition hover:text-[#123526] hover:decoration-[#123526]"
            >
              {service.shortTitle}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
