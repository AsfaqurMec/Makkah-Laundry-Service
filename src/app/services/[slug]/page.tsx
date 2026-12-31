import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, MapPin, Plus, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageBanner } from "@/components/ui/PageBanner";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { PreFooterCta } from "@/components/sections/PreFooterCta";
import { ServiceBookingButtons } from "@/components/services/ServiceBookingButtons";
import { JsonLd } from "@/components/seo/JsonLd";
import { getServiceBySlug, SERVICES, SITE_INFO } from "@/data/siteData";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
  getServiceSchema,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: true },
    };
  }

  return createPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
    ogImage: service.ogImage,
    ogImageAlt: `${service.title} — ${SITE_INFO.brandName}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);

  return (
    <>
      <JsonLd
        data={[
          getServiceSchema(service),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          ...(service.faqs.length > 0 ? [getFaqSchema(service.faqs)] : []),
        ]}
      />
      <Navbar />
      <main>
        <PageBanner
          title={service.title}
          breadcrumb={service.shortTitle}
          parentBreadcrumb={{ label: "Our Services", href: "/services" }}
          image={service.image}
        />

        {/* Service overview spread */}
        <section
          aria-labelledby="service-overview-heading"
          className="bg-surface py-14 sm:py-20 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-700">
                <span aria-hidden="true" className="h-px w-7 bg-accent-500" />
                <span>{service.heroEyebrow}</span>
              </div>

              <h2
                id="service-overview-heading"
                className="mt-3.5 font-display text-[36px] font-semibold leading-[1.08] text-ink-900 sm:text-[44px]"
              >
                {service.title} in Makkah
              </h2>

              <p className="mt-4 text-[15px] leading-[1.75] text-ink-600">
                {service.overview}
              </p>

              {/* Spec ledger strip */}
              <div className="mt-7 grid divide-y divide-border-soft border-y border-border-soft sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
                <div className="flex items-start gap-3.5 py-5 sm:pr-6">
                  <Clock
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-500"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-400">
                      Turnaround Time
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink-900">
                      {service.turnaround}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5 py-5 sm:pl-6">
                  <ShieldCheck
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-500"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-400">
                      Transparent Rate
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink-900 tabular-nums">
                      From SAR {service.priceFrom} / {service.priceUnit}
                    </p>
                  </div>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {service.serviceHighlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[14.5px] text-ink-700"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <ServiceBookingButtons
                  serviceTitle={service.title}
                  planSuggestion={service.planSuggestion}
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-surface-sand">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-4 flex items-center gap-3 border-t border-border-strong pt-3.5 text-xs text-ink-600">
                <MapPin
                  className="h-4 w-4 shrink-0 text-brand-700"
                  aria-hidden="true"
                />
                <span>
                  Hotel collection across{" "}
                  <strong className="font-medium text-ink-900">
                    Jabal Omar, Masjid Al-Haram, Clock Tower, Ajyad
                  </strong>{" "}
                  &amp; central Makkah.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Process & garments ledger */}
        <section
          aria-labelledby="service-process-heading"
          className="border-t border-border-soft bg-surface-sand py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-700">
                <span aria-hidden="true" className="h-px w-7 bg-accent-500" />
                <span>Protocol</span>
              </div>
              <h2
                id="service-process-heading"
                className="mt-3 font-display text-[34px] font-semibold leading-tight text-ink-900 sm:text-[42px]"
              >
                How {service.shortTitle} Works
              </h2>
            </div>

            <div className="mt-10 grid divide-y divide-border-strong border-y border-border-strong md:grid-cols-3 md:divide-y-0 md:divide-x">
              {service.processSteps.map((step, index) => (
                <article
                  key={step.title}
                  className="py-7 md:px-7 md:first:pl-0 md:last:pr-0"
                >
                  <span className="font-display text-[28px] italic text-accent-500 tabular-nums">
                    0{index + 1}
                  </span>
                  <h3 className="mt-3 font-display text-[24px] font-semibold leading-snug text-ink-900">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              <div className="border border-border-strong bg-surface p-7 sm:p-8">
                <h3 className="font-display text-[26px] font-semibold text-ink-900">
                  Ideal For
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-600">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-border-strong bg-surface p-7 sm:p-8">
                <h3 className="font-display text-[26px] font-semibold text-ink-900">
                  Garments &amp; Items Handled
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink-600">
                  {service.garmentsHandled.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Service FAQs */}
        {service.faqs.length > 0 && (
          <section
            aria-labelledby="service-faq-heading"
            className="border-t border-border-soft bg-surface py-14 sm:py-20"
          >
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <h2
                id="service-faq-heading"
                className="text-center font-display text-[34px] font-semibold text-ink-900 sm:text-[40px]"
              >
                {service.shortTitle} Questions
              </h2>
              <div className="faq-accordion mt-9">
                {service.faqs.map((faq, idx) => (
                  <details key={faq.id} open={idx === 0}>
                    <summary className="flex min-h-[60px] items-center justify-between gap-4 px-4 py-4.5 text-left text-[15px] font-medium text-ink-900 sm:px-6">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="faq-icon-plus flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-border-strong text-ink-600"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </summary>
                    <div className="px-4 pb-5 pt-0 text-sm leading-relaxed text-ink-600 sm:px-6">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Explore other services */}
        <section
          aria-labelledby="other-services-heading"
          className="border-t border-border-soft bg-surface-card py-14 sm:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 border-b border-border-soft pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-700">
                  More Care Lines
                </p>
                <h2
                  id="other-services-heading"
                  className="mt-2 font-display text-[32px] font-semibold text-ink-900 sm:text-[38px]"
                >
                  Other Services in Makkah
                </h2>
              </div>
              <Link
                href="/services"
                className="editorial-link inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-800"
              >
                <span>View Full Menu</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  href={`/services/${item.slug}`}
                  className="group flex flex-col justify-between border-b border-border-soft pb-6 transition hover:border-brand-800"
                >
                  <div>
                    <h3 className="font-display text-[24px] font-semibold text-ink-900 group-hover:text-brand-700">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-800 tabular-nums">
                    <span>
                      From SAR {item.priceFrom}/{item.priceUnit}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}

              <Link
                href="/contact"
                className="group flex flex-col justify-between rounded-sm border border-brand-800 bg-brand-950 p-6 text-surface transition hover:bg-brand-900"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-300">
                    Custom Care
                  </p>
                  <h3 className="mt-2 font-display text-[24px] font-semibold text-surface">
                    Special Fabric or Group Order?
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-surface/72">
                    Message our concierge for tailored family, hotel, or
                    delicate garment arrangements.
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-300">
                  <span>Contact Concierge</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <PreFooterCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
