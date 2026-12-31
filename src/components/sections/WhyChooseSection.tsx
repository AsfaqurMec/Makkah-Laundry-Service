import Image from "next/image";
import { Headset } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import { getContactWhatsAppUrl, getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { ActionButton } from "@/components/ui/ActionButton";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Doorstep Pickup & Digital Weighing",
    description:
      "Courier arrives at your hotel lobby or room near Al-Haram, weighs your bag on a digital scale, and sends the exact SAR total on WhatsApp before washing starts.",
  },
  {
    step: "02",
    title: "Isolated Sanitized Cleaning",
    description:
      "Your garments are sorted between whites, colors, and Ihram — processed strictly in your own machine using 100% fragrance-free detergents for Ihram.",
  },
  {
    step: "03",
    title: "Crisp Finishing & Sealed Return",
    description:
      "Pressed neatly or folded to order, sealed in hygienic protective wrap, and returned within 3 hours (Urgent) or 10 hours (Free Standard).",
  },
];

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="process-heading"
      className="below-fold-section relative overflow-hidden bg-[#0a1d15] text-white"
    >
      <Image
        src="/images/why-choose-bg.webp"
        alt="Row of stainless-steel commercial front-load washing machines inside our Makkah facility"
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover opacity-35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#091812]/88 via-[#091812]/82 to-[#091812]/94"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-26">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-9 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#d9ab4e]">
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#d9ab4e]" />
              How It Works
            </p>
            <h2
              id="process-heading"
              className="mt-3 font-display text-[38px] font-semibold leading-[1.06] text-white sm:text-[48px] lg:text-[54px]"
            >
              From hotel door back to you in three calm steps.
            </h2>
          </div>

          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center gap-3.5 rounded-md border-2 border-white/30 bg-white/10 px-5 py-3 text-white backdrop-blur-sm transition hover:border-[#d9ab4e] hover:bg-white/15"
          >
            <Headset className="h-5 w-5 text-[#d9ab4e]" aria-hidden="true" />
            <span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-white/75">
                24/7 Dispatch Line
              </span>
              <span className="block text-[15px] font-bold tabular-nums">
                {SITE_INFO.phoneDisplay}
              </span>
            </span>
          </a>
        </div>

        {/* 3-Step Horizontal Timeline */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-lg border border-white/15 bg-white/[0.06] p-7 backdrop-blur-sm"
            >
              <span className="font-display text-[42px] font-semibold italic leading-none text-[#d9ab4e] tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-4 font-display text-[25px] font-semibold leading-snug text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.68] text-white/80">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
          <ActionButton
            variant="brass"
            href={getPickupWhatsAppUrl()}
            external
            className="w-full sm:w-auto"
          >
            Request Courier Pickup
          </ActionButton>
          <ActionButton
            variant="outline-white"
            href={getContactWhatsAppUrl()}
            external
            className="w-full sm:w-auto"
          >
            Message Our Team
          </ActionButton>
        </div>
      </div>
    </section>
  );
}
