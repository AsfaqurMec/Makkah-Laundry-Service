"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/siteData";
import { getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ActionButton } from "@/components/ui/ActionButton";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pickupWhatsAppHref = getPickupWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 ${
        scrolled
          ? "shadow-[0_8px_28px_-14px_rgba(13,50,112,0.22)]"
          : "border-b border-border-soft/80"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Makkah Laundry Service Home" className="shrink-0">
          <BrandLogo variant="light" />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative py-1 text-[14px] font-semibold transition ${
                  active
                    ? "text-brand-700"
                    : "text-ink-900/85 hover:text-brand-700"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-brand-700"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block shrink-0">
          <ActionButton
            variant="yellow"
            href={pickupWhatsAppHref}
            external
            className="min-h-[42px] px-5 py-2.5 text-[13px]"
          >
            Schedule a Pickup
          </ActionButton>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={
            mobileOpen ? "Close navigation menu" : "Open navigation menu"
          }
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-soft text-ink-900 transition hover:bg-surface-mint lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="border-t border-border-soft bg-white px-4 py-5 shadow-xl sm:px-6 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-[15px] font-semibold transition ${
                    active
                      ? "bg-surface-mint text-brand-700"
                      : "text-ink-900 hover:bg-surface-cool hover:text-brand-700"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3">
              <ActionButton
                variant="yellow"
                href={pickupWhatsAppHref}
                external
                onClick={() => setMobileOpen(false)}
                className="w-full"
              >
                Schedule a Pickup
              </ActionButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
