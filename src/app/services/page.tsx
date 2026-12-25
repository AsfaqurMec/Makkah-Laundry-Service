import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageBanner } from "@/components/ui/PageBanner";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PreFooterCta } from "@/components/sections/PreFooterCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { SERVICES } from "@/data/siteData";
import {
  createPageMetadata,
  getBreadcrumbSchema,
  getServicesCollectionSchema,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Our Laundry Services in Makkah | Ihram, Dry Cleaning & Express",
  description:
    "Explore dry cleaning, steam pressing, wash & fold, stain removal, fragrance-free Ihram care, and doorstep hotel pickup & delivery around Masjid Al-Haram, Makkah.",
  path: "/services",
  keywords: [
    "Makkah laundry services",
    "Ihram cleaning Makkah",
    "dry cleaning near Haram",
    "ironing and pressing Makkah",
    "wash and fold Makkah",
    "stain removal Makkah",
    "hotel laundry pickup delivery Makkah",
  ],
  ogImage: "/images/og/og-services.jpg",
  ogImageAlt:
    "Makkah Laundry Service — Complete Laundry, Dry Cleaning & Ihram Care Services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          getServicesCollectionSchema(SERVICES),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Our Services", path: "/services" },
          ]),
        ]}
      />
      <TopBar />
      <Navbar />
      <main>
        <PageBanner
          title="Our Services"
          breadcrumb="Our Services"
          image="/images/service-dry-cleaning.webp"
        />
        <ServicesSection
          title="Trusted Laundry Care Steps Away from the Holy Haram"
          watermark="Services"
          subtitle="We provide dependable laundry and dry cleaning solutions for all types of garments, ensuring cleanliness, careful handling, and comfort to make your stay in Makkah smooth and worry-free."
        />
        <WhyChooseSection />
        <TestimonialsSection
          initialIndex={1}
          title="What Our Customers Say About Us"
          watermark="Reviews"
        />
        <PreFooterCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
