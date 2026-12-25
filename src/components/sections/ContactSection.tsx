"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Headset, MessageCircle } from "lucide-react";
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
      className={`below-fold-section relative overflow-visible bg-surface-cool ${
        overlapMap ? "pt-12 pb-8 lg:pt-16 lg:pb-0" : "py-14 sm:py-20 lg:py-24"
      }`}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Image
          src={backgroundImage}
          alt="Stacks of freshly folded crisp white luxury hotel towels"
          fill
          loading="lazy"
          sizes="100vw"
          className="object-cover opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-white/55 via-white/25 to-brand-950/45"
        />
      </div>

      <div
        className={`relative z-20 mx-auto grid max-w-7xl items-end gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 ${
          overlapMap ? "lg:-mb-20" : ""
        }`}
      >
        {/* Left white instant booking form card */}
        <div
          data-aos="fade-up"
          className="rounded-3xl border border-white/80 bg-white/95 p-6 shadow-[0_28px_70px_-24px_rgba(13,50,112,0.32)] backdrop-blur-md sm:p-10 lg:col-span-7"
        >
          <SectionHeading
            id="contact-heading"
            eyebrow="Contact Us"
            watermark="Instant"
            title="Get Instant Laundry Service"
            align="left"
          />

          {submitted ? (
            <div className="mt-7 rounded-2xl border border-brand-500/25 bg-brand-50 p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-brand-700" />
                <div>
                  <h3 className="text-base font-extrabold text-ink-900">
                    Opening WhatsApp with your pickup request!
                  </h3>
                  <p className="mt-1 text-sm text-ink-600">
                    Thank you, <strong>{name}</strong>. Your details for{" "}
                    <strong>{hotel}</strong> (Room {room}) are ready to send on
                    WhatsApp. If WhatsApp did not open automatically, click the
                    button below.
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold text-white transition hover:brightness-95"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Details on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setPhone("");
                        setHotel("");
                        setRoom("");
                      }}
                      className="min-h-[42px] rounded-full border border-border-soft bg-white px-5 py-2.5 text-xs font-semibold text-ink-900 transition hover:bg-surface-cool cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5 sm:mt-7">
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                <div className="alsafwa-field">
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold text-ink-900"
                  >
                    Your Name*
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
                    className="w-full min-h-[46px] rounded-xl border border-border-soft bg-surface-cool px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  />
                  <span className="field-error mt-1 text-xs text-red-700">
                    Please enter your full name.
                  </span>
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block text-xs font-bold text-ink-900"
                  >
                    Your Phone
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+966 50 446 0595"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl border border-border-soft bg-surface-cool px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  />
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="contact-hotel"
                    className="mb-1.5 block text-xs font-bold text-ink-900"
                  >
                    Hotel Name*
                  </label>
                  <input
                    id="contact-hotel"
                    name="hotel"
                    type="text"
                    required
                    placeholder="Hilton Makkah Convention"
                    value={hotel}
                    onChange={(e) => setHotel(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl border border-border-soft bg-surface-cool px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  />
                  <span className="field-error mt-1 text-xs text-red-700">
                    Please enter your hotel or residence name.
                  </span>
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="contact-room"
                    className="mb-1.5 block text-xs font-bold text-ink-900"
                  >
                    Hotel Room Number*
                  </label>
                  <input
                    id="contact-room"
                    name="room"
                    type="text"
                    required
                    placeholder="Room 1204"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    className="w-full min-h-[46px] rounded-xl border border-border-soft bg-surface-cool px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  />
                  <span className="field-error mt-1 text-xs text-red-700">
                    Please enter your room number.
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <ActionButton
                  type="submit"
                  variant="yellow"
                  className="w-full sm:w-auto"
                >
                  Submit Information
                </ActionButton>
              </div>
            </form>
          )}
        </div>

        {/* Right floating dark blue callout card */}
        <div
          data-aos="fade-up"
          data-aos-delay={50}
          className="rounded-3xl bg-brand-800 p-6 text-white shadow-[0_24px_60px_-20px_rgba(6,21,48,0.55)] sm:p-7 lg:col-span-5"
        >
          <p className="text-lg font-extrabold leading-snug tracking-tight sm:text-xl">
            Looking for the laundry service in Makkah ? Contact us now!
          </p>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <ActionButton
              variant="yellow"
              href={getContactWhatsAppUrl()}
              external
              className="w-full sm:w-auto px-5 py-2.5 text-[13px]"
            >
              Contact Us
            </ActionButton>

            <a
              href={SITE_INFO.phoneHref}
              className="flex items-center gap-3 text-white group"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-accent-400 transition group-hover:bg-accent-400 group-hover:text-ink-900">
                <Headset className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[11px] text-white/80">
                  Need Your Help
                </span>
                <span className="block text-sm font-extrabold tracking-tight">
                  {SITE_INFO.phoneDisplay}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
