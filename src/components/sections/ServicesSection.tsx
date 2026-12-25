import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/data/siteData";
import { getServiceWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SparkleDecor } from "@/components/ui/SparkleDecor";

interface ServicesSectionProps {
  title?: string;
  watermark?: string;
  subtitle?: string;
  id?: string;
}

export function ServicesSection({
  title = "Trusted Laundry Services",
  watermark = "Trusted",
  subtitle = "We provide dependable laundry and dry cleaning solutions for all types of garments, ensuring cleanliness, careful handling, and comfort to make your stay in Makkah smooth and worry-free.",
  id = "services",
}: ServicesSectionProps) {

  return (
    <section
      id={id}
      aria-labelledby="services-heading"
      className="below-fold-section relative overflow-hidden bg-surface-mint py-14 sm:py-20 lg:py-24"
    >
      <SparkleDecor className="absolute left-8 top-12 hidden h-8 w-8 text-brand-700 md:block" />
      <SparkleDecor className="absolute right-10 top-20 hidden h-6 w-6 text-brand-700 md:block" />
      <SparkleDecor className="absolute bottom-12 right-14 hidden h-8 w-8 text-brand-600 md:block" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            id="services-heading"
            eyebrow="Our Services"
            watermark={watermark}
            title={title}
            subtitle={subtitle}
          />
        </div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 40}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border-soft/80 bg-white p-3.5 shadow-[0_12px_32px_-16px_rgba(13,50,112,0.14)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-[0_20px_42px_-16px_rgba(13,50,112,0.22)]"
            >
              <Link
                href={`/services/${service.slug}`}
                aria-label={`Learn more about ${service.title}`}
                className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface-cool"
              >
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </Link>

              <div className="flex flex-1 flex-col px-2 pt-4 pb-2 text-center">
                <h3 className="text-lg font-extrabold tracking-tight text-ink-900">
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition hover:text-brand-700"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-ink-600">
                  {service.description}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={getServiceWhatsAppUrl(
                      service.title,
                      service.planSuggestion
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] min-w-[126px] items-center justify-center rounded-lg bg-brand-700 px-4 py-2.5 text-[13px] font-bold text-white transition hover:bg-brand-800 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                  >
                    Book Now
                  </a>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-lg border border-border-soft bg-surface-cool px-4 py-2.5 text-[13px] font-bold text-brand-800 transition hover:border-brand-600/40 hover:bg-surface-mint"
                  >
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
