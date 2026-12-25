import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageBanner } from "@/components/ui/PageBanner";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PreFooterCta } from "@/components/sections/PreFooterCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { FULL_FAQS, SITE_INFO } from "@/data/siteData";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getFaqSchema,
  getWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "FAQs | Ihram Cleaning, Pricing & Delivery in Makkah",
  description:
    "Answers to frequently asked questions about fragrance-free Ihram cleaning, individual wash loads, digital per-kg weighing, and 4-hour hotel pickup times in Makkah.",
  path: "/faqs",
  keywords: [
    "Makkah laundry FAQs",
    "Ihram wash without perfume",
    "laundry weight pricing Makkah",
    "separate wash loads Makkah",
  ],
  ogImage: "/images/og/og-faqs.jpg",
  ogImageAlt:
    "Frequently Asked Questions — Makkah Laundry Service & Ihram Care",
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            type: "WebPage",
            title: `Our FAQs | ${SITE_INFO.brandName}`,
            description:
              "Answers to frequently asked questions about Ihram care, detergents, individual loads, pricing, and delivery times in Makkah.",
            path: "/faqs",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our FAQs", path: "/faqs" },
          ]),
          getFaqSchema(FULL_FAQS),
        ]}
      />
      <TopBar />
      <Navbar />
      <main>
        <PageBanner
          title="Our FAQs"
          breadcrumb="Our FAQs"
          image="/images/service-ironing.webp"
        />
        <FaqSection
          items={FULL_FAQS}
          title="Frequently Asked Questions"
          subtitle="Find clear answers to everything about our Ihram care, detergents, individual wash cycles, and fast pickup service in Makkah."
          watermark="FAQs"
          defaultOpenIndex={4}
        />
        <ContactSection backgroundImage="/images/contact-bg.webp" />
        <PreFooterCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
