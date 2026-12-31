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

  // Light-dismiss fallback for browsers without native closedby support (e.g. Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        onClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [onClose]);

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
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={() => {
        if (isOpen) onClose();
      }}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="booking-dialog m-auto max-h-[92dvh] w-[min(94vw,560px)] overflow-y-auto rounded-sm border border-border-strong bg-surface p-0 text-ink-900 shadow-2xl"
    >
      <div className="relative p-7 sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-sm border border-border-soft text-ink-600 transition hover:border-brand-800 hover:text-brand-800 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-sm border border-brand-700/40 bg-brand-50 text-brand-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h1
              id={titleId}
              className="mt-4 font-display text-[32px] font-semibold text-ink-900"
            >
              Pickup Request Ready
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-ink-600">
              JazakAllahu Khayran, <strong>{name}</strong>. Our Makkah courier
              will confirm collection from <strong>{hotel}</strong> (Room{" "}
              {room}).
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <ActionButton variant="primary" href={whatsappUrl} external>
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Send via WhatsApp
                </span>
              </ActionButton>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[46px] rounded-sm border border-border-strong px-6 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-900 transition hover:border-brand-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-700">
              Hotel Concierge Dispatch
            </p>
            <h1
              id={titleId}
              className="mt-2 font-display text-[34px] font-semibold leading-none text-ink-900"
            >
              Schedule a Pickup
            </h1>
            <p className="mt-2.5 text-sm text-ink-600">
              Doorstep collection around Jabal Omar - Makkah &amp;
              Masjid Al-Haram.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="alsafwa-field">
                  <label
                    htmlFor="modal-name"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700"
                  >
                    Your Name *
                  </label>
                  <input
                    id="modal-name"
                    name="name"
                    type="text"
                    required
                    autoFocus
                    autoComplete="name"
                    placeholder="Mohammed Al Harbi"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-sm border border-border-strong bg-surface-card px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-800"
                  />
                  <span className="field-error mt-1 text-xs text-[#a63429]">
                    Please enter your name.
                  </span>
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="modal-phone"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700"
                  >
                    Phone / WhatsApp *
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
                    className="w-full rounded-sm border border-border-strong bg-surface-card px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-800"
                  />
                  <span className="field-error mt-1 text-xs text-[#a63429]">
                    Please enter a valid phone number.
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="alsafwa-field">
                  <label
                    htmlFor="modal-hotel"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700"
                  >
                    Hotel Name *
                  </label>
                  <input
                    id="modal-hotel"
                    name="hotel"
                    type="text"
                    required
                    placeholder="Hilton Makkah Convention"
                    value={hotel}
                    onChange={(e) => setHotel(e.target.value)}
                    className="w-full rounded-sm border border-border-strong bg-surface-card px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-800"
                  />
                  <span className="field-error mt-1 text-xs text-[#a63429]">
                    Please enter your hotel or building.
                  </span>
                </div>

                <div className="alsafwa-field">
                  <label
                    htmlFor="modal-room"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700"
                  >
                    Room Number *
                  </label>
                  <input
                    id="modal-room"
                    name="room"
                    type="text"
                    required
                    placeholder="Room 1204"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                    className="w-full rounded-sm border border-border-strong bg-surface-card px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-800"
                  />
                  <span className="field-error mt-1 text-xs text-[#a63429]">
                    Please enter your room number.
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-service"
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700"
                  >
                    Service Type
                  </label>
                  <select
                    id="modal-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-sm border border-border-strong bg-surface-card px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-800"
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
                    className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-700"
                  >
                    Preferred Plan
                  </label>
                  <select
                    id="modal-plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="w-full rounded-sm border border-border-strong bg-surface-card px-3.5 py-2.5 text-sm text-ink-900 outline-none transition focus:border-brand-800"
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

              <div className="flex flex-col gap-3 pt-3 sm:flex-row">
                <ActionButton
                  type="submit"
                  variant="primary"
                  className="flex-1 justify-center"
                >
                  Confirm Pickup
                </ActionButton>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-border-strong bg-surface-sand px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-900 transition hover:border-brand-800"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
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
