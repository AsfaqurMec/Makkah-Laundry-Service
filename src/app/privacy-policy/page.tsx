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
  title: "Privacy Policy",
  description:
    "Privacy Policy for Makkah Laundry Service. Learn how we protect your hotel pickup details, phone number, and order preferences.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={[
          getWebPageSchema({
            type: "WebPage",
            title: `Privacy Policy | ${SITE_INFO.brandName}`,
            description:
              "Privacy Policy for Makkah Laundry Service covering hotel collection details and customer privacy.",
            path: "/privacy-policy",
          }),
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy-policy" },
          ]),
        ]}
      />
      <TopBar />
      <Navbar />
      <main>
        <PageBanner title="Privacy Policy" breadcrumb="Privacy Policy" />

        <section className="bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-3xl space-y-6 px-4 text-sm leading-relaxed text-ink-600 sm:px-6 sm:text-[15px] lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Last Updated: December 2026
            </p>
            <h2 className="text-2xl font-extrabold text-ink-900">
              1. Information We Collect
            </h2>
            <p>
              When you schedule a laundry pickup with {SITE_INFO.brandName}, we
              collect only the information needed to collect and deliver your
              garments accurately in Makkah: your name, phone or WhatsApp
              number, hotel or residence name, room number, and special garment
              instructions (such as fragrance-free Ihram care).
            </p>

            <h2 className="text-2xl font-extrabold text-ink-900">
              2. How We Use Your Information
            </h2>
            <p>
              Your contact details are used solely to coordinate pickup, send
              digital bag-weight confirmations and SAR pricing quotes, provide
              order status updates, and deliver your clean laundry back to you.
              We never sell or rent customer information to third parties.
            </p>

            <h2 className="text-2xl font-extrabold text-ink-900">
              3. Data Retention &amp; Contact
            </h2>
            <p>
              If you would like your pickup record removed or have privacy
              questions, please email{" "}
              <a
                href={SITE_INFO.emailHref}
                className="font-bold text-brand-700 underline underline-offset-2"
              >
                {SITE_INFO.email}
              </a>{" "}
              or call{" "}
              <a
                href={SITE_INFO.phoneHref}
                className="font-bold text-brand-700 underline underline-offset-2"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              . You may also review our{" "}
              <Link
                href="/terms-of-service"
                className="font-bold text-brand-700 underline underline-offset-2"
              >
                Terms of Service
              </Link>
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
