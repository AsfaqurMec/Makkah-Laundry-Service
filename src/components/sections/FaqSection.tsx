import { Plus } from "lucide-react";
import { FAQS } from "@/data/siteData";
import type { FaqItem } from "@/types";
import { getContactWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FaqSectionProps {
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
  watermark?: string;
  defaultOpenIndex?: number;
}

export function FaqSection({
  items = FAQS,
  title = "Frequently Asked Questions",
  subtitle = "Clear details on fragrance-free Ihram care, isolated machine loads, digital per-kg weighing, and delivery windows around Masjid Al-Haram.",
  defaultOpenIndex = 0,
}: FaqSectionProps) {
  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="below-fold-section border-t border-border-soft bg-surface py-16 sm:py-22 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Sticky left editorial heading */}
        <div
          data-aos="fade-up"
          className="lg:sticky lg:top-28 lg:col-span-4"
        >
          <SectionHeading
            id="faq-heading"
            eyebrow="Common Questions"
            title={title}
            subtitle={subtitle}
            align="left"
          />

          <div className="mt-8 border-t border-border-soft pt-6">
            <p className="text-[13px] text-ink-600">
              Have a specific fabric or urgent hotel request?
            </p>
            <a
              href={getContactWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link mt-2 inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-brand-800 hover:text-accent-500"
            >
              Message Our Team →
            </a>
          </div>
        </div>

        {/* Right hairline accordion ledger */}
        <div
          className="faq-accordion lg:col-span-8"
          data-aos="fade-up"
          data-aos-delay={45}
        >
          {items.map((item, idx) => (
            <details
              key={item.id}
              open={idx === defaultOpenIndex}
              className="group"
            >
              <summary className="flex min-h-[64px] items-center justify-between gap-6 px-2 py-5 text-left text-[15px] font-medium text-ink-900 sm:px-4 sm:text-[16px]">
                <span className="flex items-baseline gap-4">
                  <span className="hidden font-display text-[20px] italic text-accent-500 tabular-nums sm:inline">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{item.question}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="faq-icon-plus flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-border-strong text-ink-600"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <div className="px-2 pb-6 pt-0 text-[14.5px] leading-[1.75] text-ink-600 sm:px-4 sm:pl-14">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
