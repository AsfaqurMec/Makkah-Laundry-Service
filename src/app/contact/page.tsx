import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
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
    "Book instant laundry pickup from your hotel in Makkah. Call +966 50 446 0595, email, or message us on WhatsApp for fast collection around Clock Tower, B1 & Masjid Al-Haram.",
  path: "/contact",
  keywords: [
    "contact Makkah Laundry Service",
    "book laundry pickup Makkah",
    "Clock Tower B1 laundry phone number",
    "WhatsApp laundry Makkah",
  ],
  ogImage: "/images/og/og-contact.jpg",
  ogImageAlt:
    "Contact Makkah Laundry Service — Clock Tower B1, +966 50 446 0595",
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
              "Book instant laundry pickup from your hotel in Makkah around Clock Tower, B1 and Masjid Al-Haram.",
            path: "/contact",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact Us", path: "/contact" },
          ]),
        ]}
      />
      <TopBar />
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

        {/* Full-width interactive Makkah map below overlapping contact form */}
        <section
          aria-label="Map location of Makkah Laundry Service at Clock Tower, B1, Makkah"
          className="relative h-[360px] w-full bg-surface-mint sm:h-[440px] lg:h-[480px]"
        >
          <iframe
            title="Makkah Laundry Service full map view"
            src={SITE_INFO.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
          <a
            href={SITE_INFO.mapExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-5 right-5 rounded-full bg-brand-700 px-5 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-brand-800"
          >
            Get Directions in Google Maps
          </a>
        </section>

        <PreFooterCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
