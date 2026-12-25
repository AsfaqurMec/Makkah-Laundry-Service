import Image from "next/image";
import { Clock, Headphones, MessageCircle } from "lucide-react";
import { ABOUT_FEATURES, SITE_INFO } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutIntroSection() {
  return (
    <section
      aria-labelledby="about-intro-heading"
      className="bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left collage matching the uploaded About page design */}
        <div
          data-aos="fade-right"
          className="relative mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-none"
        >
          <div className="grid grid-cols-12 items-start gap-4 sm:gap-5">
            {/* Top-left 8+ Years stat */}
            <div className="col-span-5 flex flex-col justify-center pt-4 sm:pt-8">
              <span className="text-4xl font-extrabold leading-none tracking-tight text-brand-700 sm:text-5xl lg:text-6xl">
                8+
              </span>
              <span className="mt-2 text-xs font-semibold leading-snug text-ink-600 sm:text-sm">
                Years of Experience
              </span>
            </div>

            {/* Top-right collage photo */}
            <div className="col-span-7 overflow-hidden rounded-3xl shadow-[0_18px_40px_-18px_rgba(13,50,112,0.28)]">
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

            {/* Bottom-left wide collage photo with overlapping yellow WhatsApp badge */}
            <div className="relative col-span-10 -mt-3 sm:-mt-8">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-[6px] border-white shadow-[0_24px_54px_-20px_rgba(13,50,112,0.3)] sm:border-[8px]">
                <Image
                  src="/images/about-pilgrim.webp"
                  alt="Saudi gentleman holding fresh neatly folded white linens from Makkah Laundry Service"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 84vw, 38vw"
                  className="object-cover object-top"
                />
              </div>

              <a
                href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
                  SITE_INFO.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-accent-400 px-5 py-3.5 text-ink-900 shadow-[0_16px_36px_-12px_rgba(245,216,0,0.65)] transition hover:bg-accent-500 sm:absolute sm:-right-4 sm:bottom-6 sm:mt-0 sm:w-auto sm:justify-start"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-900/10">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-ink-900/75">
                    Need Your Help
                  </span>
                  <span className="block text-sm font-extrabold tracking-tight">
                    {SITE_INFO.phoneDisplay}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Right content column */}
        <div data-aos="fade-left" className="lg:col-span-6">
          <SectionHeading
            id="about-intro-heading"
            eyebrow="Who We Are"
            watermark="Makkah"
            title="Complete Garment Care & Convenience in Makkah"
            align="left"
          />

          <p className="mt-4 text-[14.5px] leading-relaxed text-ink-600 sm:text-[15px]">
            We provide efficient, customer-focused laundry solutions designed to
            save your time and maximize your comfort. Whether you are visiting
            for Hajj or Umrah or residing in Makkah, our services are tailored
            for speed, hygiene, and reliability.
          </p>

          <div className="mt-8 space-y-6">
            {ABOUT_FEATURES.map((feature, index) => {
              const Icon = index === 0 ? Clock : Headphones;
              return (
                <div key={feature.id} className="flex items-start gap-4">
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-border-soft bg-surface-mint text-brand-700 shadow-sm sm:h-14 sm:w-14">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[17px] font-extrabold text-ink-900">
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
