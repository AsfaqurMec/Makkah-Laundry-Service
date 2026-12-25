import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

export function TopBar() {
  return (
    <div className="hidden bg-brand-900 text-white/90 sm:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-[12px] lg:px-8">
        <p className="truncate">
          {SITE_INFO.tagline}{" "}
          <Link
            href="/contact"
            className="font-bold text-accent-400 underline-offset-2 hover:underline"
          >
            Contact Us !
          </Link>
        </p>

        <div className="flex items-center gap-5 shrink-0 lg:gap-6">
          <a
            href={SITE_INFO.emailHref}
            className="inline-flex items-center gap-1.5 transition hover:text-accent-400"
          >
            <Mail className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
            <span>{SITE_INFO.email}</span>
          </a>
          <span
            aria-hidden="true"
            className="hidden h-3 w-px bg-white/20 md:block"
          />
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-accent-400" aria-hidden="true" />
            <span>{SITE_INFO.address}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
