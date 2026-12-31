import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { SITE_INFO } from "@/data/siteData";
import { ActionButton } from "@/components/ui/ActionButton";

export function PreFooterCta() {
  return (
    <section
      aria-label="Schedule your laundry pickup today"
      className="relative overflow-hidden bg-[#091812] text-white"
    >
      <Image
        src="/images/cta-van-bg.webp"
        alt="Makkah Laundry Service delivery van parked outside an illuminated Makkah hotel entrance at dusk"
        fill
        loading="lazy"
        sizes="100vw"
        className="object-cover opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#091812]/94 via-[#091812]/74 to-[#091812]/38"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-18 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#d9ab4e]">
            <span aria-hidden="true" className="h-[2px] w-6 bg-[#d9ab4e]" />
            Doorstep Dispatch
          </p>

          <h2 className="mt-4 font-display text-[40px] font-semibold leading-[1.05] text-white sm:text-[52px]">
            Fresh garments, waiting when you return from{" "}
            <em className="font-normal italic text-[#f2cc7b]">Al-Haram.</em>
          </h2>

          <p className="mt-4 text-[15.5px] leading-[1.7] text-white/85">
            Book a courier to your hotel lobby or room across Jabal Omar, Clock
            Tower, and Ajyad — 3-hour Urgent Express or free 10-hour delivery.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <ActionButton
              variant="brass"
              href={getPickupWhatsAppUrl()}
              external
              className="w-full px-7 py-3.5 text-[14px] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Schedule a Pickup
            </ActionButton>
            <ActionButton
              variant="white"
              href={SITE_INFO.phoneHref}
              className="w-full px-7 py-3.5 text-[14px] sm:w-auto"
            >
              Call {SITE_INFO.phoneDisplay}
            </ActionButton>
          </div>
        </div>
      </div>
    </section>
  );
}
