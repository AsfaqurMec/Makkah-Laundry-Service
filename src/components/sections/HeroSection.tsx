import Image from "next/image";
import { MessageCircle, Star } from "lucide-react";
import { getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { ActionButton } from "@/components/ui/ActionButton";

const HERO_STATS = [
  { value: "3 hr", label: "Urgent Hotel Return" },
  { value: "SAR 15", label: "Starting Price / KG" },
  { value: "100%", label: "Fragrance-Free Ihram" },
  { value: "9,000+", label: "Orders Completed" },
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#0a1d15] text-white"
    >
      {/* Full-bleed bespoke 16:9 architectural sanctuary photograph */}
      <Image
        src="/images/hero-atelier.webp"
        alt="Sunlit luxury Makkah hotel console displaying pure white folded Ihram cotton towels and pressed white thobes against deep emerald paneling and travertine stone"
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-right"
      />

      {/* Directional contrast veil preserving sunlit right side while ensuring crisp left typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#091812]/90 via-[#091812]/62 to-[#091812]/12"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#091812]/80 via-transparent to-[#091812]/25"
      />

      <div className="relative z-10 mx-auto flex min-h-[600px] max-w-7xl flex-col justify-between px-4 pt-16 pb-0 sm:min-h-[660px] sm:px-6 sm:pt-20 lg:min-h-[680px] lg:px-8">
        {/* Main headline & unmistakable solid CTA pair */}
        <div className="max-w-2xl pb-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d9ab4e]/60 bg-[#091812]/70 px-4 py-1.5 text-[12px] font-semibold tracking-[0.04em] text-[#f3d085] backdrop-blur-sm">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#d9ab4e]" />
            <span>Jabal Omar · Serving Masjid Al-Haram 24/7</span>
          </div>

          <h1 className="mt-6 font-display text-[48px] font-semibold leading-[0.98] tracking-[-0.02em] text-white drop-shadow-sm sm:text-[64px] lg:text-[76px]">
            Pure care for every{" "}
            <em className="font-normal italic text-[#f2cc7b]">
              sacred garment.
            </em>
          </h1>

          <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-white/90 sm:text-[17.5px]">
            Private individual-load laundry, dry cleaning, and 100%
            fragrance-free Ihram care — picked up from your Makkah hotel and
            returned fresh within 3 or 10 hours.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <ActionButton
              variant="brass"
              href={getPickupWhatsAppUrl()}
              external
              className="w-full px-7 py-4 text-[14px] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Book WhatsApp Pickup
            </ActionButton>
            <ActionButton
              variant="white"
              href="/#pricing"
              className="w-full px-7 py-4 text-[14px] sm:w-auto"
            >
              See Prices &amp; Calculator
            </ActionButton>
          </div>

          {/* Crisp inline rating proof */}
          <div className="mt-7 flex flex-wrap items-center gap-3 text-[13px] font-medium text-white/90">
            <div className="flex items-center gap-0.5 text-[#f2cc7b]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span>
              <strong className="font-bold text-white tabular-nums">4.9 / 5.0</strong>{" "}
              Google Rating · Verified by Hajj &amp; Umrah Guests
            </span>
          </div>
        </div>

        {/* Integrated bottom quick-facts dock */}
        <div className="grid grid-cols-2 divide-x divide-y divide-white/15 border-t border-white/20 bg-[#091812]/80 backdrop-blur-md sm:grid-cols-4 sm:divide-y-0">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="px-5 py-5 sm:px-6 sm:py-6">
              <p className="font-display text-[32px] font-semibold leading-none text-[#f2cc7b] tabular-nums sm:text-[38px]">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[12px] font-medium text-white/80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
