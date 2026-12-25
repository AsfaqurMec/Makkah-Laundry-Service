"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/siteData";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrustBadges } from "@/components/ui/TrustBadges";

interface TestimonialsSectionProps {
  initialIndex?: number;
  title?: string;
  watermark?: string;
}

export function TestimonialsSection({
  initialIndex = 0,
  title = "Trusted by Many for Reliable Laundry Care in Makkah",
  watermark = "Reliable",
}: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(
    initialIndex % TESTIMONIALS.length
  );
  const current = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="below-fold-section relative overflow-hidden bg-brand-800 py-14 text-white sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full border border-white/10"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Left white quote card */}
        <div data-aos="fade-up" className="lg:col-span-6">
          <div className="relative rounded-3xl bg-white p-6 text-ink-900 shadow-[0_28px_60px_-20px_rgba(6,21,48,0.55)] sm:p-10">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.565 24 12.255 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 000 10.76l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                <div
                  className="flex items-center gap-0.5 text-[#fbbc05]"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft text-ink-600 transition hover:bg-surface-mint hover:text-brand-700 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft text-ink-600 transition hover:bg-surface-mint hover:text-brand-700 cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <blockquote className="mt-5 text-[16px] font-bold leading-[1.58] text-ink-900 sm:text-xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-7 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-700 text-sm font-extrabold text-white"
                >
                  {current.avatarInitials}
                </div>
                <div>
                  <p className="text-sm font-extrabold text-ink-900">
                    {current.author}
                  </p>
                  <p className="text-xs text-ink-600">{current.role}</p>
                </div>
              </div>

              <span
                aria-hidden="true"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-400 text-ink-900 shadow-sm sm:h-12 sm:w-12"
              >
                <Quote className="h-5 w-5 fill-current" />
              </span>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show testimonial from ${item.author}`}
                  aria-current={idx === activeIndex}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "w-6 bg-brand-700"
                      : "w-2 bg-border-soft hover:bg-brand-500/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right heading + rating badges */}
        <div data-aos="fade-up" data-aos-delay={50} className="lg:col-span-6">
          <SectionHeading
            id="testimonials-heading"
            eyebrow="Our Testimonial"
            watermark={watermark}
            title={title}
            subtitle="We take pride in delivering the most hygienic and professional laundry service — ensuring every garment is cleaned with care, returned fresh, and handled to the highest standards in Makkah."
            align="left"
            theme="dark"
          />

          <TrustBadges theme="dark" className="mt-8" />
        </div>
      </div>
    </section>
  );
}
