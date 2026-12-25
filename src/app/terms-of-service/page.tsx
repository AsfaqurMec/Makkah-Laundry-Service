import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageBanner } from "@/components/ui/PageBanner";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_INFO } from "@/data/siteData";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service for Makkah Laundry Service covering digital weighing, transparent per-kg SAR pricing, turnaround times, and garment care standards.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            type: "WebPage",
            title: `Terms of Service | ${SITE_INFO.brandName}`,
            description:
              "Terms of Service for Makkah Laundry Service covering weighing, pricing, turnaround times, and garment handling.",
            path: "/terms-of-service",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Terms of Service", path: "/terms-of-service" },
          ]),
        ]}
      />
      <TopBar />
      <Navbar />
      <main>
        <PageBanner title="Terms of Service" breadcrumb="Terms of Service" />

        <section className="bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-ink-600 sm:px-6 sm:text-[15px] lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Last Updated: December 2026
            </p>
            <h2 className="text-2xl font-extrabold text-ink-900">
              1. Digital Weighing &amp; Pricing
            </h2>
            <p>
              All orders are weighed on a calibrated digital scale upon pickup.
              Before washing begins, our team sends a clear WhatsApp
              confirmation stating the exact weight and SAR total based on your
              selected plan (Standard Press SAR 15/kg, Standard Wash SAR 18/kg,
              or Urgent 4-Hour Plan SAR 25/kg + SAR 5 pickup/delivery).
            </p>

            <h2 className="text-2xl font-extrabold text-ink-900">
              2. Individual Loads &amp; Ihram Care
            </h2>
            <p>
              Every customer order is processed in its own individual machine
              load. Ihram garments are cleaned separately using 100%
              fragrance-free detergents. Customers are advised to check pockets
              for valuables, currency, or electronics before handing over
              laundry bags.
            </p>

            <h2 className="text-2xl font-extrabold text-ink-900">
              3. Delivery &amp; Support
            </h2>
            <p>
              Standard plans deliver within 12 hours and Urgent plans within 4
              hours around central Makkah. For questions, order modifications,
              or special fabric requests, contact us anytime via{" "}
              <Link
                href="/contact"
                className="font-bold text-brand-700 underline underline-offset-2"
              >
                our contact page
              </Link>{" "}
              or{" "}
              <a
                href={SITE_INFO.phoneHref}
                className="font-bold text-brand-700 underline underline-offset-2"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
