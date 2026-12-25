import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Headset } from "lucide-react";
import { SITE_INFO, WHY_CHOOSE_FEATURES } from "@/data/siteData";
import { getContactWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionButton } from "@/components/ui/ActionButton";

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="below-fold-section bg-white py-6 sm:py-10"
    >
      <div className="relative overflow-hidden bg-brand-950">
        <Image
          src="/images/why-choose-bg.webp"
          alt="Row of modern stainless-steel commercial front-load washing machines"
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-950/88 via-brand-950/60 to-brand-950/35"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div
            data-aos="fade-up"
            className="max-w-xl overflow-hidden rounded-3xl bg-white shadow-[0_28px_70px_-20px_rgba(0,0,0,0.45)]"
          >
            <div className="p-6 sm:p-9">
              <SectionHeading
                id="why-choose-heading"
                eyebrow="Why Choose Us"
                watermark="Trusted"
                title="Trusted Laundry Excellence"
                align="left"
              />

              <p className="mt-4 text-[14.5px] leading-relaxed text-ink-600">
                We provide dependable laundry services in Makkah with a focus on
                cleanliness, speed, and care. Each item is processed individually
                to maintain hygiene and quality, helping pilgrims and residents
                enjoy a smooth and worry-free experience wherever they are
                staying in the city.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {WHY_CHOOSE_FEATURES.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-[13.5px] font-semibold text-ink-900"
                  >
                    <CheckCircle2
                      className="h-4.5 w-4.5 shrink-0 text-brand-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 bg-brand-700 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-9">
              <ActionButton
                variant="yellow"
                href={getContactWhatsAppUrl()}
                external
                className="w-full sm:w-auto px-5 py-2.5 text-[13px]"
              >
                Contact Us
              </ActionButton>

              <a
                href={SITE_INFO.phoneHref}
                className="flex items-center gap-3 text-white group"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-accent-400 transition group-hover:bg-accent-400 group-hover:text-ink-900">
                  <Headset className="h-5 w-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-[11px] text-white/80">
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
      </div>

      <p className="mx-auto max-w-2xl px-4 py-5 text-center text-xs text-ink-600 sm:text-[13px]">
        If you require special care for Ihram or need to update your laundry
        request, please{" "}
        <Link
          href="/contact"
          className="font-bold text-brand-700 underline underline-offset-2 hover:text-brand-800"
        >
          Contact Us
        </Link>
        .
      </p>
    </section>
  );
}
