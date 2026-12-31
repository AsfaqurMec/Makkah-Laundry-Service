"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Plus } from "lucide-react";
import { FAQS } from "@/data/siteData";
import {
  getBookingFormWhatsAppUrl,
  getContactWhatsAppUrl,
} from "@/lib/whatsapp";
import { ActionButton } from "@/components/ui/ActionButton";

export function DispatchAndFaqSection() {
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
      aria-labelledby="dispatch-heading"
      className="below-fold-section border-t border-[#dfd8ca] bg-[#f1ece1] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Sticky dark cypress hotel collection form */}
        <div className="rounded-lg bg-[#123526] p-7 text-white shadow-[0_24px_56px_-26px_rgba(9,24,18,0.45)] sm:p-9 lg:sticky lg:top-24 lg:col-span-5">
          <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-[#d9ab4e]">
            <span aria-hidden="true" className="h-[2px] w-5 bg-[#d9ab4e]" />
            Instant Dispatch
          </p>
          <h2
            id="dispatch-heading"
            className="mt-2.5 font-display text-[36px] font-semibold leading-[1.06] text-white"
          >
            Request hotel pickup now.
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-white/80">
            Share your hotel &amp; room number. Our courier replies instantly on
            WhatsApp to confirm arrival.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-md border border-[#d9ab4e]/50 bg-white/10 p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#d9ab4e]" />
                <div>
                  <h3 className="text-[16px] font-bold text-white">
                    Ready to send on WhatsApp!
                  </h3>
                  <p className="mt-1 text-[13.5px] text-white/85">
                    Thank you, <strong>{name}</strong>. Your pickup details for{" "}
                    <strong>{hotel}</strong> (Room {room}) are prepared.
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5">
                    <ActionButton variant="brass" href={whatsappUrl} external>
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Open WhatsApp Now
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
                      className="min-h-[44px] rounded-md border-2 border-white/50 bg-transparent text-[13px] font-bold text-white transition hover:bg-white hover:text-[#123526] cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="alsafwa-field">
                <label
                  htmlFor="dispatch-name"
                  className="mb-1.5 block text-[12.5px] font-semibold text-white/95"
                >
                  Full Name *
                </label>
                <input
                  id="dispatch-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Mohammed Al Harbi"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="min-h-[46px] w-full rounded-md border border-white/25 bg-white px-4 py-2.5 text-[14px] text-[#141713] outline-none transition placeholder:text-[#787c73] focus:border-[#d9ab4e]"
                />
                <span className="field-error mt-1 text-xs text-[#ffd2cc]">
                  Please enter your full name.
                </span>
              </div>

              <div className="alsafwa-field">
                <label
                  htmlFor="dispatch-phone"
                  className="mb-1.5 block text-[12.5px] font-semibold text-white/95"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="dispatch-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+966 50 446 0595"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="min-h-[46px] w-full rounded-md border border-white/25 bg-white px-4 py-2.5 text-[14px] text-[#141713] outline-none transition placeholder:text-[#787c73] focus:border-[#d9ab4e]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="alsafwa-field">
                  <label
                    htmlFor="dispatch-hotel"
                    className="mb-1.5 block text-[12.5px] font-semibold text-white/95"
                  >
                    Hotel Name *
                  </label>
                  <input
                    id="dispatch-hotel"
                    name="hotel"
                    type="text"
                    required
                    placeholder="Hilton Makkah"
                    value={hotel}
                    onChange={(e) => setHotel(e.target.value)}
                    className="min-h-[46px] w-full rounded-md border border-white/25 bg-white px-4 py-2.5 text-[14px] text-[#141713] outline-none transition placeholder:text-[#787c73] focus:border-[#d9ab4e]"
                  />
                  <span className="field-error mt-1 text-xs text-[#ffd2cc]">
                    Enter your hotel name.
                  </span>
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="dispatch-room"
                    className="mb-1.5 block text-[12.5px] font-semibold text-white/95"
                  >
                    Room Number *
                  </label>
                  <input
                    id="dispatch-room"
                    name="room"
                    type="text"
                    required
                    placeholder="Room 1204"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    className="min-h-[46px] w-full rounded-md border border-white/25 bg-white px-4 py-2.5 text-[14px] text-[#141713] outline-none transition placeholder:text-[#787c73] focus:border-[#d9ab4e]"
                  />
                  <span className="field-error mt-1 text-xs text-[#ffd2cc]">
                    Enter room number.
                  </span>
                </div>
              </div>

              <div className="pt-2">
                <ActionButton
                  type="submit"
                  variant="brass"
                  className="w-full py-3.5 text-[14px]"
                >
                  Confirm Pickup via WhatsApp
                </ActionButton>
              </div>
            </form>
          )}
        </div>

        {/* Right: Clean FAQ Accordion ledger */}
        <div id="faqs" className="lg:col-span-7">
          <div className="flex flex-col items-start justify-between gap-4 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-[#1a4a37]">
                <span aria-hidden="true" className="h-[2px] w-5 bg-[#d9ab4e]" />
                Common Questions
              </p>
              <h2 className="mt-2.5 font-display text-[38px] font-semibold leading-[1.06] text-[#141713] sm:text-[46px]">
                Good to know before pickup.
              </h2>
            </div>
            <ActionButton
              variant="outline"
              href={getContactWhatsAppUrl()}
              external
              className="min-h-[42px] px-4 py-2 text-[12.5px] shrink-0"
            >
              Ask a Question
            </ActionButton>
          </div>

          <div className="faq-accordion overflow-hidden rounded-lg border border-[#d4ccb8] bg-white">
            {FAQS.map((item, idx) => (
              <details
                key={item.id}
                open={idx === 0}
                className="group first:border-t-0 last:border-b-0"
              >
                <summary className="flex min-h-[64px] items-center justify-between gap-4 px-5 py-5 text-left text-[15.5px] font-semibold text-[#141713] sm:px-7">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="faq-icon-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#c8bfad] bg-[#fbf9f4] text-[#123526]"
                  >
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <div className="px-5 pb-6 pt-0 text-[14.5px] leading-[1.7] text-[#4f544b] sm:px-7 sm:pr-14">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
