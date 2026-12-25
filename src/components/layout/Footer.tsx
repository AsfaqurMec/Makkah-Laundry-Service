import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FOOTER_SERVICE_LINKS,
  FOOTER_USEFUL_LINKS,
  SITE_INFO,
} from "@/data/siteData";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="relative bg-brand-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Top contact pill strip matching the inner page mockups */}
        <div className="grid gap-5 rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm md:grid-cols-2 lg:grid-cols-4 lg:items-center lg:p-7">
          <div>
            <Link href="/" aria-label="Makkah Laundry Service Home">
              <BrandLogo variant="dark" />
            </Link>
          </div>

          <a
            href={SITE_INFO.phoneHref}
            className="flex items-center gap-3 group"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm transition group-hover:bg-accent-400 group-hover:text-ink-900">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[11px] font-medium text-white/65">
                Call Us
              </span>
              <span className="block text-sm font-bold text-white">
                {SITE_INFO.phoneDisplay}
              </span>
            </span>
          </a>

          <a
            href={SITE_INFO.emailHref}
            className="flex items-center gap-3 group min-w-0"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm transition group-hover:bg-accent-400 group-hover:text-ink-900">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-medium text-white/65">
                Mail Us
              </span>
              <span className="block truncate text-sm font-bold text-white">
                {SITE_INFO.email}
              </span>
            </span>
          </a>

          <a
            href={SITE_INFO.mapExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 group"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-sm transition group-hover:bg-accent-400 group-hover:text-ink-900">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[11px] font-medium text-white/65">
                Our Location
              </span>
              <span className="block text-sm font-bold text-white leading-snug">
                {SITE_INFO.shortAddress}
              </span>
            </span>
          </a>
        </div>

        {/* Links + Map row */}
        <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Useful Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {FOOTER_USEFUL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-accent-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-accent-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-6">
            <div className="relative h-52 w-full overflow-hidden rounded-2xl border border-white/15 bg-brand-900 sm:h-56">
              <iframe
                title="Makkah Laundry Service location map at Clock Tower, B1"
                src={SITE_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
              <a
                href={SITE_INFO.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-bold text-brand-900 shadow-md transition hover:bg-accent-400"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      <div className="bg-brand-700">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-white/90 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-center sm:text-left">{SITE_INFO.copyright}</p>
          <div className="flex items-center gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Makkah Laundry Service on Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-accent-400 hover:text-ink-900"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Makkah Laundry Service on TikTok"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-accent-400 hover:text-ink-900"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
