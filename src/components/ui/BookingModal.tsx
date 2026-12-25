"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import { PRICING_PLANS, SERVICES } from "@/data/siteData";
import { getBookingFormWhatsAppUrl } from "@/lib/whatsapp";
import type { BookingSelection } from "@/types";
import { ActionButton } from "@/components/ui/ActionButton";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selection: BookingSelection;
}

export function BookingModal({
  isOpen,
  onClose,
  selection,
}: BookingModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [hotel, setHotel] = useState("");
  const [room, setRoom] = useState("");
  const [service, setService] = useState(
    selection.service ?? SERVICES[0].title
  );
  const [plan, setPlan] = useState(
    selection.plan ?? `${PRICING_PLANS[1].name} (${PRICING_PLANS[1].subtitle})`
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const whatsappUrl = getBookingFormWhatsAppUrl({
    name: name || "Guest",
    phone,
    hotel,
    room,
    service,
    plan,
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
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="booking-dialog m-auto max-h-[92dvh] w-[min(94vw,540px)] overflow-y-auto rounded-3xl border border-border-soft bg-white p-0 text-ink-900 shadow-2xl"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-surface-cool text-ink-600 transition hover:bg-brand-100 hover:text-brand-800 cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-100 text-brand-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3
              id={titleId}
              className="mt-4 text-2xl font-extrabold text-ink-900"
            >
              Pickup Request Received!
            </h3>
            <p className="mt-2 text-sm text-ink-600">
              JazakAllahu Khayran, <strong>{name}</strong>. Our Makkah courier
              will reach out shortly to confirm collection from{" "}
              <strong>{hotel}</strong> (Room {room}).
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp Now
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-border-soft px-6 py-3 text-sm font-semibold text-ink-900 transition hover:bg-surface-cool cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-700">
              Fast Pickup in Makkah
            </span>
            <h3
              id={titleId}
              className="mt-1 text-2xl font-extrabold tracking-tight text-ink-900"
            >
              Schedule a Laundry Pickup
            </h3>
            <p className="mt-1 text-sm text-ink-600">
              Doorstep hotel collection around Clock Tower &amp; Masjid Al-Haram.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="alsafwa-field">
                  <label
                    htmlFor="modal-name"
                    className="mb-1 block text-xs font-semibold text-ink-900"
                  >
                    Your Name*
                  </label>
                  <input
                    id="modal-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Mohammed Al Harbi"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-border-soft bg-surface-cool px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  />
                  <span className="field-error mt-1 text-xs text-red-700">
                    Please enter your name.
                  </span>
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="modal-phone"
                    className="mb-1 block text-xs font-semibold text-ink-900"
                  >
                    Your Phone / WhatsApp*
                  </label>
                  <input
                    id="modal-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+966 50 446 0595"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-border-soft bg-surface-cool px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  />
                  <span className="field-error mt-1 text-xs text-red-700">
                    Please enter a valid phone number.
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="alsafwa-field">
                  <label
                    htmlFor="modal-hotel"
                    className="mb-1 block text-xs font-semibold text-ink-900"
                  >
                    Hotel Name*
                  </label>
                  <input
                    id="modal-hotel"
                    name="hotel"
                    type="text"
                    required
                    placeholder="Hilton Makkah Convention"
                    value={hotel}
                    onChange={(e) => setHotel(e.target.value)}
                    className="w-full rounded-xl border border-border-soft bg-surface-cool px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  />
                  <span className="field-error mt-1 text-xs text-red-700">
                    Please enter your hotel or building.
                  </span>
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="modal-room"
                    className="mb-1 block text-xs font-semibold text-ink-900"
                  >
                    Room Number*
                  </label>
                  <input
                    id="modal-room"
                    name="room"
                    type="text"
                    required
                    placeholder="Room 1204"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    className="w-full rounded-xl border border-border-soft bg-surface-cool px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  />
                  <span className="field-error mt-1 text-xs text-red-700">
                    Please enter your room number.
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-service"
                    className="mb-1 block text-xs font-semibold text-ink-900"
                  >
                    Service Type
                  </label>
                  <select
                    id="modal-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-border-soft bg-surface-cool px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  >
                    {SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="modal-plan"
                    className="mb-1 block text-xs font-semibold text-ink-900"
                  >
                    Preferred Plan
                  </label>
                  <select
                    id="modal-plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="w-full rounded-xl border border-border-soft bg-surface-cool px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-600 focus:bg-white"
                  >
                    {PRICING_PLANS.map((p) => (
                      <option
                        key={p.id}
                        value={`${p.name} (${p.subtitle})`}
                      >
                        {p.name} — SAR {p.price}/{p.unit}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <ActionButton
                  type="submit"
                  variant="yellow"
                  className="flex-1 justify-center"
                >
                  Confirm Pickup
                </ActionButton>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-5 py-3 text-sm font-bold text-[#128C4B] transition hover:bg-[#25D366]/20"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
