import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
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
      className="below-fold-section relative overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left column — portrait image + responsive 8+ badge */}
        <div
          data-aos="fade-right"
          className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-[0_24px_60px_-24px_rgba(13,50,112,0.28)]">
            <Image
              src="/images/speciality-machine.webp"
              alt="Modern stainless-steel washing machine filled with spotless white cotton towels"
              fill
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-5 left-3 flex items-center gap-3 rounded-2xl border border-border-soft bg-white/95 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(13,50,112,0.28)] backdrop-blur-sm sm:bottom-10 sm:left-4 sm:px-5 sm:py-4 lg:-left-5">
            <span className="text-3xl font-extrabold leading-none tracking-tight text-brand-700 sm:text-5xl">
              8+
            </span>
            <span className="flex flex-col text-[10px] font-bold uppercase leading-[1.25] tracking-[0.14em] text-ink-600">
              <span>Years Of</span>
              <span>Experience</span>
            </span>
          </div>
        </div>

        {/* Right column — hygiene checklist */}
        <div data-aos="fade-left" className="lg:col-span-7">
          <SectionHeading
            id="speciality-heading"
            eyebrow="Our Speciality"
            watermark="Pure"
            title="Pure & Hygienic Laundry Care"
            align="left"
          />

          <p className="mt-5 text-[15px] font-extrabold text-ink-900">
            Why Our Makkah Laundry Service Stands Apart
          </p>

          <ul className="mt-4 space-y-3.5">
            {SPECIALITY_POINTS.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink-600"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <ActionButton
              variant="yellow"
              href={getContactWhatsAppUrl()}
              external
              className="w-full sm:w-auto"
            >
              Contact Us
            </ActionButton>
            <ActionButton
              variant="primary"
              href={getPickupWhatsAppUrl()}
              external
              className="w-full sm:w-auto"
            >
              Schedule a Pickup
            </ActionButton>
          </div>
        </div>
      </div>
    </section>
  );
}
