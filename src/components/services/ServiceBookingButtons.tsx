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
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <ActionButton
        variant="primary"
        href={whatsappHref}
        external
        className="w-full px-5 sm:w-auto"
      >
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Book This Service
        </span>
      </ActionButton>
      <ActionButton
        variant="outline"
        href={SITE_INFO.phoneHref}
        className="w-full whitespace-nowrap px-5 sm:w-auto"
      >
        Call {SITE_INFO.phoneDisplay}
      </ActionButton>
    </div>
  );
}
