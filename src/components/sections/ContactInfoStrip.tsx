import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

export function ContactInfoStrip() {
  return (
    <section
      aria-label="Contact information"
      className="bg-white py-10 sm:py-14"
    >
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3 sm:px-6 lg:gap-8 lg:px-8">
        <a
          href={SITE_INFO.phoneHref}
          data-aos="fade-up"
          className="group flex items-start gap-4 rounded-2xl border border-border-soft/70 bg-surface-cool/70 p-5 transition hover:border-brand-500/40 hover:bg-surface-mint"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white shadow-sm transition group-hover:bg-brand-800">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-extrabold text-ink-900">Phone Number</h2>
            <p className="mt-1 text-sm text-ink-600">{SITE_INFO.phoneDisplay}</p>
          </div>
        </a>

        <a
          href={SITE_INFO.emailHref}
          data-aos="fade-up"
          data-aos-delay={40}
          className="group flex items-start gap-4 rounded-2xl border border-border-soft/70 bg-surface-cool/70 p-5 transition hover:border-brand-500/40 hover:bg-surface-mint min-w-0"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white shadow-sm transition group-hover:bg-brand-800">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold text-ink-900">Our Email</h2>
            <p className="mt-1 truncate text-sm text-ink-600">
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
          className="group flex items-start gap-4 rounded-2xl border border-border-soft/70 bg-surface-cool/70 p-5 transition hover:border-brand-500/40 hover:bg-surface-mint"
        >
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white shadow-sm transition group-hover:bg-brand-800">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-sm font-extrabold text-ink-900">Our Location</h2>
            <p className="mt-1 text-sm leading-snug text-ink-600">
              {SITE_INFO.address}
            </p>
          </div>
        </a>
      </div>
    </section>
  );
}
