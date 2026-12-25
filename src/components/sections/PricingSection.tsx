import { Check } from "lucide-react";
import { PRICING_PLANS } from "@/data/siteData";
import { getPlanWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SparkleDecor } from "@/components/ui/SparkleDecor";

export function PricingSection() {

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="below-fold-section relative overflow-hidden bg-white py-14 sm:py-20 lg:py-24"
    >
      <SparkleDecor className="absolute left-12 top-16 hidden h-7 w-7 text-brand-600 md:block" />
      <SparkleDecor className="absolute right-12 top-14 hidden h-8 w-8 text-brand-600 md:block" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-aos="fade-up">
          <SectionHeading
            id="pricing-heading"
            eyebrow="Our Pricing"
            watermark="Pricing"
            title="Clear & Honest Laundry Pricing"
            subtitle="Simple, upfront pricing with no hidden fees — delivering dependable service and high-quality results you can trust every time."
          />
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl items-stretch gap-6 sm:mt-12 md:grid-cols-3 lg:gap-7">
          {PRICING_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            const planWhatsAppHref = getPlanWhatsAppUrl(
              plan.name,
              plan.subtitle,
              plan.price,
              plan.unit
            );
            return (
              <a
                key={plan.id}
                href={planWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                data-aos="fade-up"
                data-aos-delay={idx * 45}
                aria-label={`Choose ${plan.name} at SAR ${plan.price} per ${plan.unit} on WhatsApp`}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white p-6 transition-all duration-300 cursor-pointer sm:p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${
                  isPopular
                    ? "border-brand-600 shadow-[0_24px_56px_-20px_rgba(18,72,159,0.28)] md:-my-2 md:py-9"
                    : "border-border-soft shadow-[0_12px_32px_-20px_rgba(12,27,51,0.12)] hover:border-brand-500/45 hover:-translate-y-1"
                }`}
              >
                {isPopular && (
                  <span className="absolute -right-9 top-5 rotate-45 bg-accent-400 px-10 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink-900 shadow-sm">
                    Popular
                  </span>
                )}

                <div className="text-center">
                  <h3 className="text-xl font-extrabold text-brand-700">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-ink-600">
                    {plan.subtitle}
                  </p>
                </div>

                <div
                  className={`mt-6 flex items-baseline justify-center gap-1 rounded-2xl py-5 px-4 ${
                    isPopular ? "bg-brand-800 text-white" : "bg-brand-700 text-white"
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-white/85">
                    SAR
                  </span>
                  <span className="text-4xl font-extrabold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="text-xs font-semibold text-white/80">
                    /{plan.unit}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3 text-[13.5px] text-ink-600">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <span
                    className={`flex min-h-[42px] w-full items-center justify-center rounded-full py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                      isPopular
                        ? "bg-accent-400 text-ink-900 group-hover:bg-accent-500"
                        : "bg-surface-mint text-brand-800 group-hover:bg-brand-700 group-hover:text-white"
                    }`}
                  >
                    Choose Plan
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
