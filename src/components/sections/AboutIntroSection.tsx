import Image from "next/image";
import { Clock, Headphones, MessageCircle } from "lucide-react";
import { ABOUT_FEATURES, SITE_INFO } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutIntroSection() {
  return (
    <section
      aria-labelledby="about-intro-heading"
      className="bg-surface py-16 sm:py-22 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left editorial collage */}
        <div data-aos="fade-up" className="lg:col-span-6">
          <div className="grid grid-cols-12 items-end gap-4 sm:gap-5">
            <div className="col-span-5 border-t border-border-strong pt-4 pb-2">
              <span className="font-display text-[56px] font-semibold leading-none text-brand-800 tabular-nums sm:text-[68px]">
                8+
              </span>
              <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-600">
                Years Serving
                <br />
                Makkah Guests
              </p>
            </div>

            <div className="col-span-7 overflow-hidden rounded-sm bg-surface-sand">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/images/service-wash-fold.webp"
                  alt="Neatly folded stacks of spotless towels and garments inside Makkah Laundry Service"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 58vw, 28vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="col-span-12">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-surface-sand">
                <Image
                  src="/images/about-pilgrim.webp"
                  alt="Saudi gentleman holding fresh neatly folded white linens from Makkah Laundry Service"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-top"
                />
                <a
                  href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
                    SITE_INFO.whatsappMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-3 rounded-sm border border-accent-400/60 bg-brand-950/92 px-4 py-3 text-surface backdrop-blur-sm transition hover:bg-brand-800"
                >
                  <MessageCircle
                    className="h-4 w-4 text-accent-400"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[9.5px] font-semibold uppercase tracking-[0.18em] text-accent-300">
                      Concierge Line
                    </span>
                    <span className="block text-xs font-medium tabular-nums">
                      {SITE_INFO.phoneDisplay}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right content column */}
        <div data-aos="fade-up" data-aos-delay={50} className="lg:col-span-6">
          <SectionHeading
            id="about-intro-heading"
            eyebrow="Our Story"
            title="Complete garment care & convenience in Makkah."
            subtitle="Built for the pace and reverence of Hajj, Umrah, and life around Masjid Al-Haram — combining isolated wash lines, fragrance-free purity, and reliable hotel dispatch."
            align="left"
          />

          <div className="mt-10 divide-y divide-border-soft border-y border-border-soft">
            {ABOUT_FEATURES.map((feature, index) => {
              const Icon = index === 0 ? Clock : Headphones;
              return (
                <div key={feature.id} className="flex items-start gap-5 py-7">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface-sand text-brand-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-[24px] font-semibold text-ink-900">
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
        </div>
      </div>
    </section>
  );
}
