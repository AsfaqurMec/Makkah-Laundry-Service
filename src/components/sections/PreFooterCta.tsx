import Image from "next/image";
import { Sparkles } from "lucide-react";
import { getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { ActionButton } from "@/components/ui/ActionButton";

export function PreFooterCta() {

  return (
    <section
      aria-label="Schedule your laundry pickup today"
      className="relative bg-white pt-6 sm:pt-10"
    >
      {/* Split dark blue bottom background to create the sleek overlapping card look */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-brand-950"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          data-aos="fade-up"
          className="relative overflow-hidden rounded-3xl border-[6px] border-white bg-brand-950 px-6 py-10 shadow-[0_24px_60px_-24px_rgba(6,21,48,0.55)] sm:border-[8px] sm:px-12 sm:py-14 lg:py-16"
        >
          <Image
            src="/images/cta-van-bg.webp"
            alt="Makkah Laundry Service delivery van prepared for fast hotel pickup across Makkah"
            fill
            loading="lazy"
            sizes="(max-width: 1280px) 100vw, 1152px"
            className="object-cover opacity-50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-brand-950/92 via-brand-900/75 to-brand-900/35"
          />

          <div className="relative z-10 max-w-lg">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Get Your Services</span>
            </div>
            <h2 className="mt-2.5 text-2xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl">
              Book Reliable Laundry Today
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/80">
              Fast, hygienic, fragrance-free Ihram care and hotel pickup across
              Makkah — ready when you need it.
            </p>
            <div className="mt-6 sm:mt-7">
              <ActionButton
                variant="yellow"
                href={getPickupWhatsAppUrl()}
                external
                className="w-full sm:w-auto"
              >
                Schedule A Pickup
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
