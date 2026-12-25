import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageBanner } from "@/components/ui/PageBanner";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { AboutIntroSection } from "@/components/sections/AboutIntroSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PreFooterCta } from "@/components/sections/PreFooterCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_INFO } from "@/data/siteData";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getWebPageSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "About Us | 8+ Years of Hygienic Laundry Care in Makkah",
  description:
    "Over 8 years of trusted, hygienic garment care for Hajj & Umrah pilgrims and residents in Makkah. Individual machine loads, fragrance-free Ihram care, and fast turnaround.",
  path: "/about",
  keywords: [
    "about Makkah Laundry Service",
    "hygienic laundry Makkah",
    "individual load laundry Makkah",
    "trusted pilgrim laundry Clock Tower",
  ],
  ogImage: "/images/og/og-about.jpg",
  ogImageAlt:
    "About Makkah Laundry Service — 8+ Years of Hygienic Garment Care Near Masjid Al-Haram",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            type: "AboutPage",
            title: `About Us | ${SITE_INFO.brandName}`,
            description:
              "Over 8 years of trusted, hygienic garment care for pilgrims and residents in Makkah.",
            path: "/about",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <TopBar />
      <Navbar />
      <main>
        <PageBanner
          title="About"
          breadcrumb="About"
          image="/images/service-ihram.webp"
        />
        <AboutIntroSection />
        <TestimonialsSection
          initialIndex={1}
          title="What Our Customers Say About Us"
          watermark="Trusted"
        />
        <PreFooterCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
