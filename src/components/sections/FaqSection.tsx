import { Plus } from "lucide-react";
import { FAQS } from "@/data/siteData";
import type { FaqItem } from "@/types";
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
  title = "Helpful Answers About Our Service",
  subtitle = "Find clear information about our Ihram care, everyday laundry, and hygienic cleaning methods — all designed to provide comfort, purity, and dependable service in Makkah.",
  watermark = "Answers",
  defaultOpenIndex = 0,
}: FaqSectionProps) {
  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="below-fold-section relative overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            id="faq-heading"
            eyebrow="Our Common FAQs"
            watermark={watermark}
            title={title}
            subtitle={subtitle}
          />
        </div>

        <div
          className="faq-accordion mt-9 space-y-3.5 sm:mt-10"
          data-aos="fade-up"
          data-aos-delay={40}
        >
          {items.map((item, idx) => (
            <details
              key={item.id}
              open={idx === defaultOpenIndex}
              className="group"
            >
              <summary className="flex min-h-[54px] items-center justify-between gap-4 px-5 py-4 text-left text-[14.5px] font-bold text-ink-900 sm:px-6 sm:py-4.5 sm:text-[15px]">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="faq-icon-plus flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface-mint text-brand-700"
                >
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <div className="px-5 pb-5 pt-0 text-sm leading-relaxed text-ink-600 sm:px-6">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
