import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

export function ContactInfoStrip() {
  return (
    <section
      aria-label="Contact information"
      className="border-b border-border-soft bg-surface py-12 sm:py-16"
    >
      <div className="mx-auto grid max-w-7xl divide-y divide-border-soft px-4 sm:grid-cols-3 sm:divide-y-0 sm:divide-x sm:px-6 lg:px-8">
        <a
          href={SITE_INFO.phoneHref}
          data-aos="fade-up"
          className="group flex items-start gap-4 py-6 sm:py-2 sm:pr-8"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface-sand text-brand-800 transition group-hover:border-brand-800 group-hover:bg-brand-800 group-hover:text-surface">
            <Phone className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-700">
              Phone &amp; WhatsApp
            </h2>
            <p className="mt-1.5 font-display text-[22px] font-semibold text-ink-900 tabular-nums">
              {SITE_INFO.phoneDisplay}
            </p>
          </div>
        </a>

        <a
          href={SITE_INFO.emailHref}
          data-aos="fade-up"
          data-aos-delay={40}
          className="group flex min-w-0 items-start gap-4 py-6 sm:py-2 sm:px-8"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface-sand text-brand-800 transition group-hover:border-brand-800 group-hover:bg-brand-800 group-hover:text-surface">
            <Mail className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-700">
              Direct Email
            </h2>
            <p className="mt-1.5 truncate text-[15px] font-medium text-ink-900">
              {SITE_INFO.email}
            </p>
          </div>
        </a>

        <a
          href={SITE_INFO.mapExternalUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-aos="fade-up"
          data-aos-delay={70}
          className="group flex items-start gap-4 py-6 sm:py-2 sm:pl-8"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-border-strong bg-surface-sand text-brand-800 transition group-hover:border-brand-800 group-hover:bg-brand-800 group-hover:text-surface">
            <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-700">
              Location
            </h2>
            <p className="mt-1.5 font-display text-[22px] font-semibold leading-tight text-ink-900">
              {SITE_INFO.address}
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}
