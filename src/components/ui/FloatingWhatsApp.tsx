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
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,0.7)] transition-transform duration-200 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 sm:bottom-6 sm:right-6 sm:h-13 sm:w-13"
    >
      <MessageCircle className="h-6 w-6 fill-white/20" aria-hidden="true" />
    </a>
  );
}
