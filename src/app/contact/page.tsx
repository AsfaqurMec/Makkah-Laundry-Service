import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageBanner } from "@/components/ui/PageBanner";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { ContactInfoStrip } from "@/components/sections/ContactInfoStrip";
import { ContactSection } from "@/components/sections/ContactSection";
import { PreFooterCta } from "@/components/sections/PreFooterCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_INFO } from "@/data/siteData";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us | Book Hotel Laundry Pickup in Makkah",
  description:
    "Book instant laundry pickup from your hotel in Makkah. Call +966 50 446 0595, email, or message us on WhatsApp for fast collection around Jabal Omar - Makkah & Masjid Al-Haram.",
  path: "/contact",
  keywords: [
    "contact Makkah Laundry Service",
    "book laundry pickup Makkah",
    "Jabal Omar Makkah laundry phone number",
    "WhatsApp laundry Makkah",
  ],
  ogImage: "/images/og/og-contact.jpg",
  ogImageAlt:
    "Contact Makkah Laundry Service — Jabal Omar - Makkah, +966 50 446 0595",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            type: "ContactPage",
            title: `Contact Us | ${SITE_INFO.brandName}`,
            description:
              "Book instant laundry pickup from your hotel in Makkah around Jabal Omar - Makkah and Masjid Al-Haram.",
            path: "/contact",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ]),
        ]}
      />
      <Navbar />
      <main>
        <PageBanner
          title="Contact Us"
          breadcrumb="Contact Us"
          image="/images/service-pickup-delivery.webp"
        />
        <ContactInfoStrip />
        <ContactSection
          backgroundImage="/images/service-pickup-delivery.webp"
          overlapMap
        />

        {/* Full-width map below overlapping contact form */}
        <section
          aria-label="Map location of Makkah Laundry Service at Jabal Omar - Makkah"
          className="relative h-[360px] w-full border-t border-border-soft bg-surface-sand sm:h-[440px] lg:h-[480px]"
        >
          <iframe
            title="Makkah Laundry Service full map view"
            src={SITE_INFO.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0 grayscale-[25%]"
          />
          <a
            href={SITE_INFO.mapExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 right-5 rounded-sm border border-accent-400/60 bg-brand-950 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-surface shadow-lg transition hover:bg-brand-800"
          >
            Get Directions
          </a>
        </section>

        <PreFooterCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
