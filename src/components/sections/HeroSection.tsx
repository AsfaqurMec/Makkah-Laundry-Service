import Image from "next/image";
import {
  CheckCircle2,
  Droplets,
  ShieldCheck,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import { getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { ActionButton } from "@/components/ui/ActionButton";
import { TrustBadges } from "@/components/ui/TrustBadges";
import { SparkleDecor } from "@/components/ui/SparkleDecor";

const HERO_PERKS = [
  "Fragrance-Free Ihram",
  "4-Hour Express",
  "Individual Loads",
];

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#e2eeff] via-[#f2f7ff] to-[#ffffff]"
    >
      {/* Subtle layered dot grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.38]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(18, 72, 159, 0.16) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 80% 75% at 50% 40%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 40%, #000 35%, transparent 100%)",
        }}
      />

      {/* Ambient royal blue & soft gold depth glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-28 h-[420px] w-[420px] rounded-full bg-brand-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[480px] w-[480px] rounded-full bg-brand-600/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[38%] h-52 w-52 rounded-full bg-accent-400/12 blur-3xl"
      />

      {/* Decorative sparkle accents */}
      <SparkleDecor className="absolute left-6 top-12 hidden h-7 w-7 text-brand-700 sm:block" />
      <SparkleDecor className="absolute left-[46%] top-9 hidden h-5 w-5 text-brand-600 lg:block" />
      <SparkleDecor className="absolute bottom-16 left-10 hidden h-6 w-6 text-brand-700 md:block" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-24 lg:pb-20">
        {/* Left column — bold sculpted copy & trust cues */}
        <div className="lg:col-span-6">
          {/* Eyebrow location trust badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-600/20 bg-white/85 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-brand-800 shadow-[0_6px_20px_-10px_rgba(18,72,159,0.28)] backdrop-blur-sm sm:text-xs">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
            </span>
            <span>Serving Pilgrims &amp; Hotels Near Masjid Al-Haram</span>
          </div>

          <h1 className="mt-5 text-[44px] font-extrabold leading-[1.03] tracking-[-0.035em] text-ink-900 sm:text-6xl lg:text-[64px] xl:text-[70px]">
            Makkah{" "}
            <span className="bg-gradient-to-r from-brand-700 via-brand-600 to-blue-500 bg-clip-text text-transparent">
              Laundry
            </span>
            <br />
            <span className="relative inline-block">
              Service
              {/* Subtle sculpted yellow highlight sweep */}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 16"
                fill="none"
                className="absolute -bottom-1.5 left-0 w-full text-accent-400"
                preserveAspectRatio="none"
              >
                <path
                  d="M3 12C58 4.5 162 2.5 257 10"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[15px] leading-[1.7] text-ink-600 sm:text-base">
            Professional garment care with quick doorstep pickup and delivery,{" "}
            <strong className="font-semibold text-ink-900">
              trusted by locals and pilgrims around Masjid Al-Haram
            </strong>
            . Dedicated cleaning for Ihram, Hajj, and Umrah garments with
            careful and respectful handling.
          </p>

          {/* Compact inline perks strip */}
          <ul className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] font-semibold text-ink-900">
            {HERO_PERKS.map((perk) => (
              <li key={perk} className="inline-flex items-center gap-1.5">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-brand-600"
                  aria-hidden="true"
                />
                <span>{perk}</span>
              </li>
            ))}
          </ul>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <ActionButton
              variant="primary"
              href="/services"
              className="w-full px-6 py-3.5 text-[14.5px] sm:w-auto"
            >
              View Our Services
            </ActionButton>
            <ActionButton
              variant="yellow"
              href={getPickupWhatsAppUrl()}
              external
              className="w-full px-6 py-3.5 text-[14.5px] sm:w-auto"
            >
              WhatsApp Pickup
            </ActionButton>
            {/* <ActionButton
              variant="primary"
              href={SITE_INFO.phoneHref}
              className="w-full bg-brand-900 hover:bg-brand-950 px-6 py-3.5 text-[14.5px] sm:w-auto"
            >
              Call Now
            </ActionButton> */}
          </div>

          {/* Trustpilot & Google review summary card */}
          <div className="mt-8 inline-block rounded-2xl border border-white/80 bg-white/80 px-5 py-3.5 shadow-[0_14px_34px_-18px_rgba(13,50,112,0.22)] backdrop-blur-sm">
            <TrustBadges theme="light" />
          </div>
        </div>

        {/* Right column — layered framed visual + floating proof cards */}
        <div className="relative mx-auto w-full max-w-[560px] lg:col-span-6 lg:max-w-none">
          {/* Decorative offset royal-blue backdrop frame */}
          <div
            aria-hidden="true"
            className="absolute -inset-2.5 hidden rounded-[2.25rem] bg-gradient-to-br from-brand-700 via-brand-600 to-brand-900 opacity-95 shadow-[0_32px_70px_-24px_rgba(13,50,112,0.45)] sm:block sm:-bottom-4 sm:-right-4 sm:left-6 sm:top-6 sm:rotate-2"
          />

          {/* Subtle golden accent corner ribbon spark */}
          <div
            aria-hidden="true"
            className="absolute -right-3 -top-3 hidden h-16 w-16 rounded-2xl bg-accent-400/90 blur-[1px] sm:block"
          />

          {/* Main framed studio image — LCP candidate */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.75rem] border-[6px] border-white bg-[#eaf1fb] shadow-[0_28px_65px_-22px_rgba(13,50,112,0.34)] sm:rounded-[2rem]">
            <Image
              src="/images/hero-specialist.webp"
              alt="Smiling Makkah Laundry Service specialist beside a modern white washing machine stacked with fresh white towels"
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-top"
            />
            {/* Soft bottom vignette for visual grounding */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-brand-950/15 to-transparent"
            />
          </div>

          {/* Floating badge: Top-left 4-Hour Express (desktop/tablet) */}
          <div className="absolute -left-5 top-7 hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(13,50,112,0.28)] backdrop-blur-md sm:flex">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-400 text-ink-900">
              <Zap className="h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-extrabold leading-tight text-ink-900">
                4-Hour Express
              </p>
              <p className="text-[11px] font-medium text-ink-600">
                Urgent hotel delivery
              </p>
            </div>
          </div>

          {/* Floating badge: Bottom-left 100% Pure Ihram */}
          <div className="absolute -bottom-5 left-4 hidden items-center gap-3 rounded-2xl border border-white/80 bg-brand-900 px-4 py-3 text-white shadow-[0_18px_40px_-12px_rgba(6,21,48,0.45)] sm:flex">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-accent-400">
              <Droplets className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-extrabold leading-tight">
                100% Pure Taharah
              </p>
              <p className="text-[11px] text-white/75">
                Dedicated Ihram wash
              </p>
            </div>
          </div>

          {/* Floating badge: Bottom-right Rating / Experience card */}
          <div className="absolute -right-4 bottom-8 hidden flex-col rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-[0_18px_40px_-14px_rgba(13,50,112,0.28)] backdrop-blur-md lg:flex">
            <div className="flex items-center gap-1 text-[#fbbc05]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <p className="mt-1 text-lg font-extrabold leading-none text-brand-800">
              9K+ Orders
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-ink-600">
              <ShieldCheck className="h-3 w-3 text-brand-600" aria-hidden="true" />
              Verified Guests
            </p>
          </div>

          {/* Mobile-only compact trust strip tucked cleanly beneath image */}
          <div className="mt-4 grid grid-cols-2 gap-3 sm:hidden">
            <div className="flex items-center gap-2.5 rounded-2xl border border-border-soft bg-white px-3.5 py-2.5 shadow-sm">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-400 text-ink-900">
                <Zap className="h-4 w-4 fill-current" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-extrabold text-ink-900">
                  4-Hr Express
                </span>
                <span className="block truncate text-[10px] text-ink-600">
                  Fast delivery
                </span>
              </span>
            </div>
            <div className="flex items-center gap-2.5 rounded-2xl border border-brand-800 bg-brand-900 px-3.5 py-2.5 text-white shadow-sm">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-accent-400">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-xs font-extrabold">
                  Pure Ihram
                </span>
                <span className="block truncate text-[10px] text-white/75">
                  Fragrance-free
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
