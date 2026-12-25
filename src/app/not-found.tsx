import type { Metadata } from "next";
import Link from "next/link";
import { TopBar } from "@/components/layout/TopBar";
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
      <TopBar />
      <Navbar />
      <main className="bg-surface-cool py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
            Error 404
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-600">
            Sorry, we couldn&apos;t find the page you were looking for. Explore
            our laundry services in Makkah or return to the homepage.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ActionButton variant="primary" href="/">
              Back to Home
            </ActionButton>
            <ActionButton variant="yellow" href="/services">
              View All Services
            </ActionButton>
          </div>

          <div className="mt-12 rounded-3xl border border-border-soft bg-white p-6 text-left shadow-sm sm:p-8">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink-900">
              Popular Services in Makkah
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="block rounded-xl border border-border-soft/70 px-4 py-3 text-sm font-semibold text-brand-800 transition hover:border-brand-600 hover:bg-surface-mint"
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
