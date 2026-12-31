import Image from "next/image";
import { Droplets, ShieldCheck } from "lucide-react";
import { WHAT_WE_OFFER_FEATURES } from "@/data/siteData";
import { getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { ActionButton } from "@/components/ui/ActionButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhatWeOfferSection() {
  const pickupWhatsAppHref = getPickupWhatsAppUrl();

  return (
    <section className="relative bg-surface py-16 sm:py-22 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial portrait */}
          <div data-aos="fade-up" className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-sand sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src="/images/about-pilgrim.webp"
                  alt="Smiling Saudi gentleman in crisp white thobe holding a woven basket of freshly laundered white towels"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-top"
                />
              </div>

              {/* Quiet architectural caption plate */}
              <div className="mt-4 flex items-center justify-between border-t border-border-strong pt-3 text-[11px] uppercase tracking-[0.18em] text-ink-600">
                <span>Taharah Handling Standard</span>
                <span className="font-semibold text-brand-800">
                  Makkah Atelier
                </span>
              </div>
            </div>
          </div>

          {/* Right editorial narrative */}
          <div data-aos="fade-up" data-aos-delay={50} className="lg:col-span-6">
            <SectionHeading
              eyebrow="The House Promise"
              title="Thoughtful care for every fabric you bring to Makkah."
              subtitle="Whether preparing Ihram for Umrah or pressing a tailored thobe before Jumu'ah, our facility separates every garment category and every guest order."
              align="left"
            />

            <div className="mt-10 divide-y divide-border-soft border-y border-border-soft">
              {WHAT_WE_OFFER_FEATURES.map((feature) => {
                const Icon =
                  feature.icon === "droplets" ? Droplets : ShieldCheck;
                return (
                  <div key={feature.id} className="flex items-start gap-5 py-7">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface-sand text-brand-800">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[24px] font-semibold leading-snug text-ink-900">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.7] text-ink-600">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <ActionButton
                variant="brass"
                href={pickupWhatsAppHref}
                external
                className="w-full sm:w-auto"
              >
                Schedule a Hotel Pickup
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
