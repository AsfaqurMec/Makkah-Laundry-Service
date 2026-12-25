import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { TopBar } from "@/components/layout/TopBar";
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
      <TopBar />
      <Navbar />
      <main>
        <PageBanner
          title={service.title}
          breadcrumb={service.shortTitle}
          parentBreadcrumb={{ label: "Our Services", href: "/services" }}
          image={service.image}
        />

        {/* Primary Service Overview Section */}
        <section
          aria-labelledby="service-overview-heading"
          className="bg-white py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-600/20 bg-surface-mint px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{service.heroEyebrow}</span>
              </div>

              <h2
                id="service-overview-heading"
                className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-ink-900 sm:text-4xl"
              >
                {service.title} in Makkah
              </h2>

              <p className="mt-4 text-[15px] leading-relaxed text-ink-600">
                {service.overview}
              </p>

              {/* Key price & turnaround facts */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-border-soft bg-surface-cool p-4">
                  <Clock
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-600">
                      Turnaround Time
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold text-ink-900">
                      {service.turnaround}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-border-soft bg-surface-cool p-4">
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-700"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-600">
                      Transparent Rate
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold text-ink-900">
                      From SAR {service.priceFrom} / {service.priceUnit}
                    </p>
                  </div>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5">
                {service.serviceHighlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-ink-900"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-600"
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
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-[6px] border-surface-mint shadow-[0_24px_60px_-20px_rgba(13,50,112,0.28)]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-border-soft bg-surface-mint/70 px-5 py-3.5 text-xs font-medium text-ink-700">
                <MapPin
                  className="h-4.5 w-4.5 shrink-0 text-brand-700"
                  aria-hidden="true"
                />
                <span>
                  Hotel collection across{" "}
                  <strong className="text-ink-900">
                    Clock Tower (B1), Masjid Al-Haram, Jabal Omar, Ajyad
                  </strong>{" "}
                  &amp; central Makkah.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works & Garments Handled */}
        <section
          aria-labelledby="service-process-heading"
          className="bg-surface-mint py-12 sm:py-16 lg:py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">
                Our Process
              </p>
              <h2
                id="service-process-heading"
                className="mt-2 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl"
              >
                How {service.shortTitle} Works
              </h2>
            </div>

            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {service.processSteps.map((step, index) => (
                <article
                  key={step.title}
                  className="rounded-2xl border border-border-soft/80 bg-white p-6 shadow-sm"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-sm font-extrabold text-white">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-ink-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-border-soft bg-white p-6 sm:p-7">
                <h3 className="text-lg font-extrabold text-ink-900">
                  Ideal For
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-600">
                  {service.idealFor.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border-soft bg-white p-6 sm:p-7">
                <h3 className="text-lg font-extrabold text-ink-900">
                  Garments &amp; Items Handled
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-600">
                  {service.garmentsHandled.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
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
            className="bg-white py-12 sm:py-16"
          >
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <h2
                id="service-faq-heading"
                className="text-center text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl"
              >
                {service.shortTitle} FAQs
              </h2>
              <div className="faq-accordion mt-8 space-y-3.5">
                {service.faqs.map((faq, idx) => (
                  <details key={faq.id} open={idx === 0}>
                    <summary className="flex min-h-[54px] items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-bold text-ink-900 sm:px-6">
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="faq-icon-plus flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-mint text-brand-700"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </summary>
                    <div className="px-5 pb-5 pt-0 text-sm leading-relaxed text-ink-600 sm:px-6">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Explore Other Makkah Laundry Services */}
        <section
          aria-labelledby="other-services-heading"
          className="border-t border-border-soft bg-surface-cool py-12 sm:py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">
                  More Services
                </p>
                <h2
                  id="other-services-heading"
                  className="mt-1 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl"
                >
                  Other Laundry Services in Makkah
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 transition hover:text-brand-800"
              >
                <span>View All Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((item) => (
                <Link
                  key={item.id}
                  href={`/services/${item.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-border-soft bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-600/40 hover:shadow-md"
                >
                  <div>
                    <h3 className="text-base font-extrabold text-ink-900 group-hover:text-brand-700">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-700">
                    <span>From SAR {item.priceFrom}/{item.priceUnit}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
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
