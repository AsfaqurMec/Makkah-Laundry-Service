import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

export function TopBar() {
  return (
    <div className="hidden bg-brand-950 text-surface/80 sm:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-[11px] tracking-[0.06em] lg:px-8">
        <p className="flex items-center gap-2 truncate uppercase">
          <MapPin className="h-3 w-3 shrink-0 text-accent-400" aria-hidden="true" />
          <span>{SITE_INFO.address} · Serving Masjid Al-Haram &amp; Hotels 24/7</span>
        </p>

        <div className="flex shrink-0 items-center gap-5 lg:gap-6">
          <a
            href={SITE_INFO.emailHref}
            className="inline-flex items-center gap-1.5 transition hover:text-accent-300"
          >
            <Mail className="h-3 w-3 text-accent-400" aria-hidden="true" />
            <span>{SITE_INFO.email}</span>
          </a>
          <span aria-hidden="true" className="hidden h-3 w-px bg-surface/20 md:block" />
          <a
            href={SITE_INFO.phoneHref}
            className="hidden items-center gap-1.5 font-medium text-surface transition hover:text-accent-300 md:inline-flex"
          >
            <Phone className="h-3 w-3 text-accent-400" aria-hidden="true" />
            <span className="tabular-nums">{SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
