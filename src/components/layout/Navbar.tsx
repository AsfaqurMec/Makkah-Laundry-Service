"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/siteData";
import { getPickupWhatsAppUrl } from "@/lib/whatsapp";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ActionButton } from "@/components/ui/ActionButton";

export function Navbar() {
  const pathname = usePathname();
  const drawerId = useId();
  const drawerRef = useRef<HTMLDialogElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pickupWhatsAppHref = getPickupWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track drawer open/closed state via IntersectionObserver (works for swipes, buttons & Escape)
  useEffect(() => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!drawer || !scroller || !sheet) return;

    const visibleThreshold = 1 / Math.max(window.innerWidth, 1);
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold) {
          if (drawer.open) drawer.close();
          setDrawerOpen(false);
        } else if (entry.intersectionRatio >= 0.99) {
          setDrawerOpen(true);
        }
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    observer.observe(sheet);

    // Fallback backdrop fade for browsers without scroll-driven animations
    let onScrollerScroll: (() => void) | null = null;
    if (
      typeof CSS !== "undefined" &&
      !CSS.supports("animation-timeline: scroll()")
    ) {
      onScrollerScroll = () => {
        const width = sheet.offsetWidth || 1;
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / width));
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      };
      scroller.addEventListener("scroll", onScrollerScroll, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (onScrollerScroll) {
        scroller.removeEventListener("scroll", onScrollerScroll);
      }
    };
  }, []);

  const openDrawer = useCallback(async () => {
    const drawer = drawerRef.current;
    const scroller = scrollerRef.current;
    if (!drawer || !scroller || drawer.open) return;

    drawer.showModal();

    if (
      typeof CSS !== "undefined" &&
      !CSS.supports("scroll-initial-target", "nearest")
    ) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
    }

    scroller.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  const closeDrawer = useCallback(() => {
    const scroller = scrollerRef.current;
    const drawer = drawerRef.current;
    if (!drawer?.open) return;
    if (!scroller) {
      drawer.close();
      setDrawerOpen(false);
      return;
    }
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }, []);

  const handleDrawerClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
      closeDrawer();
    }
  };

  const handleDrawerCancel = (e: React.SyntheticEvent<HTMLDialogElement>) => {
    if (e.cancelable) {
      e.preventDefault();
      closeDrawer();
    }
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled
            ? "border-[#dfd8ca] bg-[#fbf9f4]/96 backdrop-blur-md shadow-[0_8px_24px_-18px_rgba(9,24,18,0.28)]"
            : "border-[#dfd8ca] bg-[#fbf9f4]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Makkah Laundry Service Home"
            className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#123526]"
          >
            <BrandLogo variant="light" />
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1.5 text-[13.5px] font-semibold transition-colors ${
                    active
                      ? "text-[#123526]"
                      : "text-[#42473f] hover:text-[#123526]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#d9ab4e]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-[#c8bfad] bg-white px-3.5 text-[12.5px] font-bold text-[#123526] tabular-nums transition hover:border-[#123526]"
            >
              <Phone className="h-3.5 w-3.5 text-[#a87f34]" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
            <ActionButton
              variant="primary"
              href={pickupWhatsAppHref}
              external
              className="min-h-[42px] px-5 py-2.5 text-[13px]"
            >
              Schedule Pickup
            </ActionButton>
          </div>

          {/* Mobile drawer trigger */}
          <button
            ref={openBtnRef}
            type="button"
            onClick={openDrawer}
            aria-expanded={drawerOpen}
            aria-controls={drawerId}
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border-2 border-[#123526] bg-white text-[#123526] transition hover:bg-[#123526] hover:text-white lg:hidden cursor-pointer"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Native modal <dialog> slide-in mobile navigation drawer */}
      <dialog
        ref={drawerRef}
        id={drawerId}
        aria-label="Mobile navigation drawer"
        onClick={handleDrawerClick}
        onCancel={handleDrawerCancel}
        onClose={() => setDrawerOpen(false)}
        className="nav-drawer lg:hidden"
      >
        <div ref={scrollerRef} className="nav-drawer-scroller">
          <nav
            ref={sheetRef}
            aria-label="Mobile navigation"
            className="nav-drawer-sheet"
          >
            {/* Drawer header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/15 bg-[#123526] px-5 py-4">
              <Link
                href="/"
                onClick={closeDrawer}
                aria-label="Makkah Laundry Service Home"
              >
                <BrandLogo variant="dark" />
              </Link>
              <button
                type="button"
                onClick={closeDrawer}
                autoFocus
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-white/30 bg-white/10 text-white transition hover:border-[#d9ab4e] hover:bg-[#d9ab4e] hover:text-[#091812] cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Drawer links */}
            <div className="px-5 py-4">
              <ul className="flex flex-col divide-y divide-[#dfd8ca]">
                {NAV_ITEMS.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={closeDrawer}
                        className={`flex min-h-[54px] items-center justify-between gap-3 transition ${
                          active
                            ? "text-[#123526]"
                            : "text-[#363a33] hover:text-[#123526]"
                        }`}
                      >
                        <span className="flex items-baseline gap-3">
                          <span
                            className={`font-display text-[17px] italic tabular-nums ${
                              active ? "text-[#a87f34]" : "text-[#9c9689]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="font-display text-[22px] font-semibold leading-tight">
                            {item.label}
                          </span>
                        </span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rotate-45 bg-[#d9ab4e]"
                          />
                        ) : (
                          <ArrowRight
                            className="h-4 w-4 text-[#9c9689]"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Drawer footer CTAs & location */}
            <div className="border-t border-[#dfd8ca] bg-[#f1ece1] px-5 py-5">
              <div className="flex flex-col gap-2.5">
                <ActionButton
                  variant="primary"
                  href={pickupWhatsAppHref}
                  external
                  onClick={closeDrawer}
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Schedule Pickup
                </ActionButton>
                <ActionButton
                  variant="outline"
                  href={SITE_INFO.phoneHref}
                  onClick={closeDrawer}
                  className="w-full"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {SITE_INFO.phoneDisplay}
                </ActionButton>
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-[12px] text-[#4f544b]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#a87f34]" aria-hidden="true" />
                <span>{SITE_INFO.address} · 24/7 Hotel Pickup</span>
              </p>
            </div>
          </nav>
        </div>
      </dialog>
    </>
  );
}
