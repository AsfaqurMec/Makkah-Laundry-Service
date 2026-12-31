import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/siteData";
import { TrustBadges } from "@/components/ui/TrustBadges";

interface TestimonialsSectionProps {
  initialIndex?: number;
  title?: string;
  watermark?: string;
}

export function TestimonialsSection({
  title = "Trusted by pilgrims, families, and frequent Makkah guests.",
}: TestimonialsSectionProps) {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="below-fold-section border-t border-[#dfd8ca] bg-[#fbf9f4] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#d4ccb8] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#1a4a37]">
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#d9ab4e]" />
              Guest Reviews
            </p>
            <h2
              id="testimonials-heading"
              className="mt-3 font-display text-[38px] font-semibold leading-[1.06] text-[#141713] sm:text-[48px]"
            >
              {title}
            </h2>
          </div>

          <TrustBadges theme="light" />
        </div>

        {/* Clean 2x2 / 4-card bright editorial review wall */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-lg border border-[#d8d0c0] bg-white p-6 shadow-[0_12px_30px_-24px_rgba(9,24,18,0.2)]"
            >
              <div>
                <div
                  className="flex items-center gap-0.5 text-[#c79538]"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-[14.5px] leading-[1.68] text-[#282c26]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-[#e8e2d6] pt-4">
                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#123526] text-[12px] font-bold text-[#f2cc7b]"
                >
                  {item.avatarInitials}
                </div>
                <div>
                  <p className="text-[13.5px] font-bold text-[#141713]">
                    {item.author}
                  </p>
                  <p className="text-[12px] text-[#555951]">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
