import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import {
  FOOTER_SERVICE_LINKS,
  FOOTER_USEFUL_LINKS,
  SITE_INFO,
} from "@/data/siteData";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function Footer() {
  return (
    <footer className="relative bg-brand-950 text-surface">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8 lg:pt-20">
        {/* Top architectural brand & contact row */}
        <div className="grid gap-10 border-b border-surface/12 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Makkah Laundry Service Home">
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-surface/65">
              Dedicated sanctuary garment care around Masjid Al-Haram.
              Individual machine loads, 100% fragrance-free Ihram care, and
              discreet hotel pickup across central Makkah.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-[0.9fr_1.45fr_0.9fr] lg:col-span-8">
            <a
              href={SITE_INFO.phoneHref}
              className="group border-l border-surface/15 pl-4 transition hover:border-accent-400"
            >
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-300">
                <Phone className="h-3 w-3" aria-hidden="true" />
                Concierge
              </span>
              <span className="mt-2 block whitespace-nowrap text-sm font-medium text-surface tabular-nums transition group-hover:text-accent-300">
                {SITE_INFO.phoneDisplay}
              </span>
            </a>

            <a
              href={SITE_INFO.emailHref}
              className="group border-l border-surface/15 pl-4 transition hover:border-accent-400"
            >
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-300">
                <Mail className="h-3 w-3" aria-hidden="true" />
                Email
              </span>
              <span className="mt-2 block break-all text-sm font-medium text-surface transition group-hover:text-accent-300 sm:break-normal">
                {SITE_INFO.email}
              </span>
            </a>

            <a
              href={SITE_INFO.mapExternalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group border-l border-surface/15 pl-4 transition hover:border-accent-400"
            >
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-accent-300">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                Location
              </span>
              <span className="mt-2 block text-sm font-medium text-surface transition group-hover:text-accent-300">
                {SITE_INFO.shortAddress}
              </span>
            </a>
          </div>
        </div>

        {/* Links + framed map */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-300">
              Directory
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-surface/72">
              {FOOTER_USEFUL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="editorial-link inline-block transition hover:text-surface"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-300">
              Care Services
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-surface/72">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="editorial-link inline-block transition hover:text-surface"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-6">
            <div className="relative h-52 w-full overflow-hidden rounded-sm border border-surface/15 bg-brand-900 sm:h-56">
              <iframe
                title="Makkah Laundry Service location map at Jabal Omar - Makkah"
                src={SITE_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-0 h-full w-full border-0 opacity-90 grayscale-[30%]"
              />
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 border-t border-surface/15 bg-brand-950/90 px-4 py-2.5 backdrop-blur-sm">
                <span className="text-[10px] uppercase tracking-[0.16em] text-surface/75 tabular-nums">
                  {SITE_INFO.latitude}° N, {SITE_INFO.longitude}° E · Jabal Omar
                </span>
                <a
                  href={SITE_INFO.mapExternalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-accent-400/60 bg-accent-400 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-950 transition hover:bg-accent-300"
                >
                  <span>Open Maps</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal & social row with clear clearance from floating button */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-surface/12 pt-6 pb-8 text-xs text-surface/55 sm:flex-row sm:items-center sm:pb-2 sm:pr-56">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>{SITE_INFO.copyright}</p>
            <span aria-hidden="true" className="hidden h-3 w-px bg-surface/20 sm:block" />
            <div className="flex items-center gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Makkah Laundry Service on Facebook"
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-surface/70 transition hover:text-accent-300"
              >
                Facebook
              </a>
              <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-accent-400/60" />
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Makkah Laundry Service on TikTok"
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-surface/70 transition hover:text-accent-300"
              >
                TikTok
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
