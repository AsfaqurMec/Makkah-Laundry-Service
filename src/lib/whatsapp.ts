import { SITE_INFO } from "@/data/siteData";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function getPickupWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Assalamu Alaikum! I would like to schedule a laundry pickup with ${SITE_INFO.brandName}.`
  );
}

export function getServiceWhatsAppUrl(
  serviceTitle: string,
  planSuggestion?: string
): string {
  const planLine = planSuggestion ? `\nPreferred Plan: ${planSuggestion}` : "";
  return buildWhatsAppUrl(
    `Assalamu Alaikum! I would like to book *${serviceTitle}* from ${SITE_INFO.brandName}.${planLine}\nPlease confirm pickup timing.`
  );
}

export function getPlanWhatsAppUrl(
  planName: string,
  subtitle: string,
  price: number,
  unit: string,
  estimatedKg?: number,
  pickupFee = 0
): string {
  const estimateLine = estimatedKg
    ? `\nEstimated Weight: ${estimatedKg} ${unit} (~SAR ${estimatedKg * price + pickupFee}${pickupFee ? ` incl. SAR ${pickupFee} delivery` : ""})`
    : "";
  return buildWhatsAppUrl(
    `Assalamu Alaikum! I would like to choose the *${planName}* (${subtitle} - SAR ${price}/${unit}) from ${SITE_INFO.brandName}.${estimateLine}\nPlease confirm pickup details.`
  );
}

export function getContactWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Assalamu Alaikum! I would like to inquire about laundry service in Makkah from ${SITE_INFO.brandName}.`
  );
}

export function getBookingFormWhatsAppUrl(details: {
  name: string;
  phone?: string;
  hotel: string;
  room: string;
  service?: string;
  plan?: string;
}): string {
  const lines = [
    `Assalamu Alaikum! New laundry pickup request for ${SITE_INFO.brandName}:`,
    `Name: ${details.name || "-"}`,
    `Phone: ${details.phone || "-"}`,
    `Hotel: ${details.hotel || "-"}`,
    `Room Number: ${details.room || "-"}`,
  ];
  if (details.service) lines.push(`Service: ${details.service}`);
  if (details.plan) lines.push(`Plan: ${details.plan}`);
  return buildWhatsAppUrl(lines.join("\n"));
}
