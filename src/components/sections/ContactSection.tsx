"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Headset, Mail, MapPin, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import {
  getBookingFormWhatsAppUrl,
  getContactWhatsAppUrl,
} from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ActionButton } from "@/components/ui/ActionButton";

interface ContactSectionProps {
  backgroundImage?: string;
  overlapMap?: boolean;
}

export function ContactSection({
  backgroundImage = "/images/contact-bg.webp",
  overlapMap = false,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [hotel, setHotel] = useState("");
  const [room, setRoom] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const whatsappUrl = getBookingFormWhatsAppUrl({
    name,
    phone,
    hotel,
    room,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setSubmitted(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={`below-fold-section relative overflow-visible bg-surface-sand ${
        overlapMap ? "pt-12 pb-8 lg:pt-16 lg:pb-0" : "py-16 sm:py-22 lg:py-28"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src={backgroundImage}
          alt="Freshly folded crisp white luxury hotel towels"
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover opacity-22"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-surface-sand/90 via-surface-sand/80 to-surface-sand/95"
        />
      </div>

      <div
        className={`relative z-20 mx-auto grid max-w-7xl items-stretch gap-0 border border-border-strong bg-surface shadow-[0_28px_60px_-34px_rgba(9,24,18,0.28)] px-0 lg:grid-cols-12 ${
          overlapMap ? "mx-4 sm:mx-6 lg:mx-auto lg:-mb-20" : "mx-4 sm:mx-6 lg:mx-auto"
        }`}
      >
        {/* Left ivory instant concierge booking sheet */}
        <div data-aos="fade-up" className="p-7 sm:p-10 lg:col-span-7 lg:p-12">
          <SectionHeading
            id="contact-heading"
            eyebrow="Instant Dispatch"
            title="Request Hotel Collection"
            subtitle="Enter your hotel and room details. Our Makkah courier replies immediately via WhatsApp to confirm collection timing."
            align="left"
          />

          {submitted ? (
            <div className="mt-8 border border-brand-700/30 bg-brand-50 p-6">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                <div>
                  <h3 className="font-display text-[24px] font-semibold text-ink-900">
                    Dispatching Your Pickup Request
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                    JazakAllahu Khayran, <strong>{name}</strong>. Your details
                    for <strong>{hotel}</strong> (Room {room}) are ready on
                    WhatsApp. If it did not open automatically, use the link
                    below.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <ActionButton
                      variant="primary"
                      href={whatsappUrl}
                      external
                      className="px-5 py-2.5 text-[11px]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Open WhatsApp Now
                      </span>
                    </ActionButton>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setPhone("");
                        setHotel("");
                        setRoom("");
                      }}
                      className="min-h-[46px] rounded-sm border border-border-strong bg-surface px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-900 transition hover:border-brand-800 cursor-pointer"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="alsafwa-field">
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Mohammed Al Harbi"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[46px] rounded-sm border border-border-strong bg-surface-card px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-brand-800"
                  />
                  <span className="field-error mt-1.5 text-xs text-[#a63429]">
                    Please enter your full name.
                  </span>
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+966 50 446 0595"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[46px] rounded-sm border border-border-strong bg-surface-card px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-brand-800"
                  />
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="contact-hotel"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700"
                  >
                    Hotel or Residence *
                  </label>
                  <input
                    id="contact-hotel"
                    name="hotel"
                    type="text"
                    required
                    placeholder="Hilton Makkah Convention"
                    value={hotel}
                    onChange={(e) => setHotel(e.target.value)}
                    className="w-full min-h-[46px] rounded-sm border border-border-strong bg-surface-card px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-brand-800"
                  />
                  <span className="field-error mt-1.5 text-xs text-[#a63429]">
                    Please enter your hotel or residence name.
                  </span>
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="contact-room"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-700"
                  >
                    Room Number *
                  </label>
                  <input
                    id="contact-room"
                    name="room"
                    type="text"
                    required
                    placeholder="Room 1204"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    className="w-full min-h-[46px] rounded-sm border border-border-strong bg-surface-card px-4 py-3 text-sm text-ink-900 outline-none transition placeholder:text-ink-400 focus:border-brand-800"
                  />
                  <span className="field-error mt-1.5 text-xs text-[#a63429]">
                    Please enter your room number.
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <ActionButton
                  type="submit"
                  variant="primary"
                  className="w-full sm:w-auto px-8 py-3.5 text-[14px]"
                >
                  Confirm Via WhatsApp
                </ActionButton>
              </div>
            </form>
          )}
        </div>

        {/* Right deep cypress concierge panel */}
        <div
          data-aos="fade-up"
          data-aos-delay={50}
          className="flex flex-col justify-between bg-brand-950 p-7 text-surface sm:p-10 lg:col-span-5 lg:p-12"
        >
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-300">
              Concierge Desk
            </p>
            <h3 className="mt-3 font-display text-[32px] font-semibold leading-[1.12] text-surface">
              Direct assistance, any hour of your stay.
            </h3>

            <div className="mt-8 space-y-6 border-t border-surface/15 pt-7 text-sm">
              <a
                href={SITE_INFO.phoneHref}
                className="flex items-start gap-3.5 text-surface/85 transition hover:text-accent-300"
              >
                <Headset
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-400"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-surface/55">
                    Phone / WhatsApp
                  </span>
                  <span className="mt-0.5 block font-medium text-surface tabular-nums">
                    {SITE_INFO.phoneDisplay}
                  </span>
                </span>
              </a>

              <a
                href={SITE_INFO.emailHref}
                className="flex items-start gap-3.5 text-surface/85 transition hover:text-accent-300 min-w-0"
              >
                <Mail
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-400"
                  aria-hidden="true"
                />
                <span className="min-w-0">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-surface/55">
                    Email
                  </span>
                  <span className="mt-0.5 block truncate font-medium text-surface">
                    {SITE_INFO.email}
                  </span>
                </span>
              </a>

              <div className="flex items-start gap-3.5 text-surface/85">
                <MapPin
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-accent-400"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-surface/55">
                    Primary Coverage
                  </span>
                  <span className="mt-0.5 block leading-relaxed text-surface/80">
                    Jabal Omar, Clock Tower (Abraj Al Bait), Ajyad, Ibrahim Al
                    Khalil Street &amp; central Makkah hotels.
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-surface/15 pt-7">
            <ActionButton
              variant="brass"
              href={getContactWhatsAppUrl()}
              external
              className="w-full"
            >
              Chat On WhatsApp
            </ActionButton>
          </div>
        </div>
      </div>
    </section>
  );
}
