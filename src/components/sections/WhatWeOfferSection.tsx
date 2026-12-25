import Image from "next/image";
import { Droplets, ShieldCheck, Sparkles } from "lucide-react";
import { WHAT_WE_OFFER_FEATURES } from "@/data/siteData";
import { getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { ActionButton } from "@/components/ui/ActionButton";

export function WhatWeOfferSection() {
  const pickupWhatsAppHref = getPickupWhatsAppUrl();

  return (
    <section className="relative bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left combined showcase card */}
          <div
            data-aos="fade-up"
            className="relative grid overflow-hidden rounded-3xl bg-brand-800 shadow-[0_24px_60px_-24px_rgba(13,50,112,0.38)] md:grid-cols-12 lg:col-span-7"
          >
            <div className="relative min-h-[280px] sm:min-h-[340px] md:col-span-6">
              <Image
                src="/images/about-pilgrim.webp"
                alt="Smiling Saudi gentleman in white thobe and shemagh holding freshly folded laundry"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 30vw"
                className="object-cover object-top"
              />
            </div>

            <div className="relative flex flex-col justify-center overflow-hidden p-6 sm:p-9 md:col-span-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-brand-500/30 blur-2xl"
              />
              <div className="relative z-10 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-400">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>What We Offer</span>
              </div>
              <h2 className="relative z-10 mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                Professional Garment Care
              </h2>
              <p className="relative z-10 mt-3 text-sm leading-relaxed text-white/80">
                Dedicated cleaning lines for Ihram, everyday wear, and delicate
                formal garments across Makkah.
              </p>
              <div className="relative z-10 mt-6">
                <ActionButton
                  variant="yellow"
                  href={pickupWhatsAppHref}
                  external
                  className="w-full sm:w-auto px-5 py-2.5 text-[13px]"
                >
                  Schedule a Pickup
                </ActionButton>
              </div>
            </div>
          </div>

          {/* Right stacked highlights */}
          <div className="flex flex-col justify-center gap-6 sm:gap-7 lg:col-span-5 lg:pl-4">
            {WHAT_WE_OFFER_FEATURES.map((feature, index) => {
              const Icon = feature.icon === "droplets" ? Droplets : ShieldCheck;
              return (
                <div
                  key={feature.id}
                  data-aos="fade-up"
                  data-aos-delay={index * 50}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-border-soft bg-surface-mint text-brand-700 shadow-sm sm:h-16 sm:w-16">
                    <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[17px] font-extrabold leading-snug text-ink-900 sm:text-lg">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
