import { MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";

export function FloatingWhatsApp() {
  const href = `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    SITE_INFO.whatsappMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Makkah Laundry Service on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 items-center gap-2 rounded-full border-2 border-[#d9ab4e] bg-[#0f2b20] px-4 text-white shadow-[0_12px_30px_-8px_rgba(9,24,18,0.6)] transition hover:bg-[#1a4332] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9ab4e] sm:bottom-6 sm:right-6 sm:px-5"
    >
      <MessageCircle
        className="h-4.5 w-4.5 shrink-0 text-[#d9ab4e]"
        aria-hidden="true"
      />
      <span className="hidden text-[13px] font-bold tracking-[0.01em] sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
