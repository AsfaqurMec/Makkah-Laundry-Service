import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ActionButton } from "@/components/ui/ActionButton";
import { SERVICES } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you requested could not be found. Browse Makkah Laundry Service pages and book fast hotel pickup near Masjid Al-Haram.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="bg-surface py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-700">
            Error 404
          </p>
          <h1 className="mt-3 font-display text-[48px] font-semibold leading-none text-ink-900 sm:text-[64px]">
            Page Not Found
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-600">
            We couldn&apos;t locate that page. Explore our garment care menu or
            return to the homepage.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <ActionButton variant="primary" href="/">
              Return Home
            </ActionButton>
            <ActionButton variant="outline" href="/services">
              View Care Menu
            </ActionButton>
          </div>

          <div className="mt-14 border border-border-strong bg-surface-sand p-7 text-left sm:p-9">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-700">
              Care Lines in Makkah
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="block border-b border-border-strong/60 py-2.5 font-display text-[21px] font-semibold text-ink-900 transition hover:border-brand-800 hover:text-brand-700"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
