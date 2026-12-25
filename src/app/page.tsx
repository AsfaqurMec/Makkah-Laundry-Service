import type { Metadata } from "next";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { HeroSection } from "@/components/sections/HeroSection";
import { HeroHighlightsStrip } from "@/components/sections/HeroHighlightsStrip";
import { MarqueeStrip } from "@/components/sections/MarqueeStrip";
import { WhatWeOfferSection } from "@/components/sections/WhatWeOfferSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { QualityMetricsStrip } from "@/components/sections/QualityMetricsStrip";
import { SpecialitySection } from "@/components/sections/SpecialitySection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { PreFooterCta } from "@/components/sections/PreFooterCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { FAQS, SITE_INFO } from "@/data/siteData";
import { createPageMetadata, getFaqSchema, getWebPageSchema } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: `${SITE_INFO.brandName} | Fast Pickup, Dry Cleaning & Ihram Care`,
  description:
    "Professional laundry and dry cleaning with quick pickup and delivery around Masjid Al-Haram, Makkah. 100% fragrance-free Ihram care, steam pressing, and 4-hour urgent wash from SAR 15/kg.",
  path: "/",
  keywords: [
    "Makkah laundry",
    "Makkah Laundry Service",
    "laundry near Masjid Al-Haram",
    "Ihram cleaning Makkah",
    "dry cleaning Makkah Clock Tower",
    "urgent 4 hour laundry Makkah",
    "hotel laundry pickup Makkah",
  ],
  ogImage: "/images/og/og-home.jpg",
  ogImageAlt:
    "Makkah Laundry Service — Fast Hotel Pickup & Fragrance-Free Ihram Care Near Masjid Al-Haram",
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            type: "WebPage",
            title: `${SITE_INFO.brandName} | Fast Pickup, Dry Cleaning & Ihram Care`,
            description:
              "Fast pickup & delivery laundry near Masjid Al-Haram, Makkah with fragrance-free Ihram care, dry cleaning, and 4-hour urgent wash.",
            path: "/",
          }),
          getFaqSchema(FAQS),
        ]}
      />
      <TopBar />
      <Navbar />
      <main>
        <HeroSection />
        <HeroHighlightsStrip />
        <MarqueeStrip />
        <WhatWeOfferSection />
        <ServicesSection />
        <PricingSection />
        <QualityMetricsStrip />
        <SpecialitySection />
        <WhyChooseSection />
        <TestimonialsSection />
        <ContactSection />
        <FaqSection />
        <PreFooterCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
