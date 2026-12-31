import Image from "next/image";
import { SPECIALITY_POINTS } from "@/data/siteData";
import {
  getContactWhatsAppUrl,
  getPickupWhatsAppUrl,
} from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionButton } from "@/components/ui/ActionButton";

export function SpecialitySection() {
  return (
    <section
      id="about"
      aria-labelledby="speciality-heading"
      className="below-fold-section relative border-t border-border-soft bg-surface-card py-16 sm:py-22 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left column — serene architectural washer portrait */}
        <div
          data-aos="fade-up"
          className="relative lg:sticky lg:top-28 lg:col-span-5"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-surface-sand">
            <Image
              src="/images/speciality-machine.webp"
              alt="Modern front-load washing machine surrounded by warm oak cabinetry and spotless white cotton towels"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="mt-5 flex items-baseline justify-between border-t border-border-strong pt-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[48px] font-semibold leading-none text-brand-800 tabular-nums">
                8+
              </span>
              <span className="text-[11px] font-semibold uppercase leading-[1.4] tracking-[0.18em] text-ink-600">
                Years Serving
                <br />
                Makkah Guests
              </span>
            </div>
            <span className="h-2 w-2 rotate-45 bg-accent-400" aria-hidden="true" />
          </div>
        </div>

        {/* Right column — numbered hygiene protocol ledger */}
        <div data-aos="fade-up" data-aos-delay={50} className="lg:col-span-7">
          <SectionHeading
            id="speciality-heading"
            eyebrow="Our Protocol"
            title="The Individual Load Standard"
            subtitle="Unlike high-volume laundromats that combine rooms together, our five-point separation protocol preserves purity, softness, and peace of mind."
            align="left"
          />

          <ol className="mt-10 divide-y divide-border-soft border-y border-border-soft">
            {SPECIALITY_POINTS.map((point, idx) => (
              <li
                key={point}
                className="grid grid-cols-[44px_1fr] items-baseline gap-4 py-5 sm:grid-cols-[56px_1fr] sm:py-6"
              >
                <span className="font-display text-[26px] italic text-accent-500 tabular-nums">
                  0{idx + 1}
                </span>
                <p className="text-[15px] leading-[1.68] text-ink-700">
                  {point}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <ActionButton
              variant="primary"
              href={getPickupWhatsAppUrl()}
              external
              className="w-full sm:w-auto"
            >
              Schedule a Pickup
            </ActionButton>
            <ActionButton
              variant="outline"
              href={getContactWhatsAppUrl()}
              external
              className="w-full sm:w-auto"
            >
              Ask a Care Specialist
            </ActionButton>
          </div>
        </div>
      </div>
    </section>
  );
}
