import { MessageCircle } from "lucide-react";
import { ActionButton } from "@/components/ui/ActionButton";
import { SITE_INFO } from "@/data/siteData";
import { getServiceWhatsAppUrl } from "@/lib/whatsapp";

interface ServiceBookingButtonsProps {
  serviceTitle: string;
  planSuggestion?: string;
}

export function ServiceBookingButtons({
  serviceTitle,
  planSuggestion,
}: ServiceBookingButtonsProps) {
  const whatsappHref = getServiceWhatsAppUrl(serviceTitle, planSuggestion);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <ActionButton
        variant="primary"
        href={whatsappHref}
        external
        className="w-full sm:w-auto"
      >
        Book {serviceTitle}
      </ActionButton>
      <ActionButton
        variant="yellow"
        href={SITE_INFO.phoneHref}
        className="w-full sm:w-auto"
      >
        Call {SITE_INFO.phoneDisplay}
      </ActionButton>
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-95 sm:w-auto"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp Pickup</span>
      </a>
    </div>
  );
}
