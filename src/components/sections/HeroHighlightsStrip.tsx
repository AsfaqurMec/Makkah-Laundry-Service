import { HERO_HIGHLIGHTS } from "@/data/siteData";
import type { HeroHighlightItem } from "@/types";

function HighlightIcon({ icon }: { icon: HeroHighlightItem["icon"] }) {
  switch (icon) {
    case "washer":
      return (
        <svg
          width="58"
          height="58"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Folded laundry stack on top */}
          <rect x="20" y="7" width="22" height="5.5" rx="2" fill="#f5d800" stroke="#0c1b33" strokeWidth="2.2" />
          <rect x="22" y="12.5" width="18" height="5" rx="1.8" fill="#60a5fa" stroke="#0c1b33" strokeWidth="2.2" />
          {/* Machine body */}
          <rect x="16" y="17.5" width="32" height="39" rx="4" fill="#ffffff" stroke="#0c1b33" strokeWidth="2.4" />
          <line x1="16" y1="26" x2="48" y2="26" stroke="#0c1b33" strokeWidth="2.2" />
          <circle cx="23" cy="21.75" r="1.5" fill="#1d5ec4" />
          <circle cx="29" cy="21.75" r="1.5" fill="#60a5fa" />
          <rect x="36" y="20.2" width="7" height="3" rx="1.5" fill="#0c1b33" />
          {/* Open front drum */}
          <circle cx="31" cy="41.5" r="10.5" fill="#dbeafe" stroke="#0c1b33" strokeWidth="2.4" />
          <circle cx="31" cy="41.5" r="6.8" fill="#93c5fd" stroke="#0c1b33" strokeWidth="1.8" />
          {/* Open glass door swung to left */}
          <circle cx="13.5" cy="41.5" r="7.5" fill="#e0f2fe" stroke="#0c1b33" strokeWidth="2.2" />
          {/* Garment peek inside drum */}
          <path d="M35 44C38 44 41 47 41.5 52H34.5C34 48.5 34.5 45.5 35 44Z" fill="#2563eb" stroke="#0c1b33" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );

    case "sanitary":
      return (
        <svg
          width="58"
          height="58"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Sparkle bubbles */}
          <circle cx="16" cy="18" r="2.2" fill="#93c5fd" />
          <circle cx="49" cy="16" r="2.8" fill="#bfdbfe" stroke="#0c1b33" strokeWidth="1.6" />
          <path d="M12 31L13.2 28L14.4 31L17.4 32.2L14.4 33.4L13.2 36.4L12 33.4L9 32.2L12 31Z" fill="#f5d800" />
          {/* Purity shield/orb */}
          <circle cx="33" cy="27" r="15.5" fill="#dbeafe" stroke="#0c1b33" strokeWidth="2.4" />
          <circle cx="40.5" cy="21" r="2.4" fill="#ffffff" stroke="#0c1b33" strokeWidth="1.6" />
          {/* Clean plus cross */}
          <path
            d="M30.5 21H35.5V24.5H39V29.5H35.5V33H30.5V29.5H27V24.5H30.5V21Z"
            fill="#ffffff"
            stroke="#0c1b33"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Caring hand underneath */}
          <path
            d="M15 47.5C15 44.5 18 43 22 43H33.5C35.8 43 37.5 44.2 37.5 46C37.5 47.2 36.8 48 35.5 48.2L44 45.2C46.2 44.4 48.5 45.3 49 47.1C49.5 48.8 48.4 50.6 46.2 51.4L33.2 56C30.8 56.8 28 56.9 25.5 56.2L15 53.2V47.5Z"
            fill="#fde6d2"
            stroke="#0c1b33"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <rect x="10" y="45" width="6" height="10.5" rx="2" fill="#1d5ec4" stroke="#0c1b33" strokeWidth="2.2" />
        </svg>
      );

    case "team":
      return (
        <svg
          width="58"
          height="58"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Uniform shoulders */}
          <path
            d="M13 55C13 44.5 21.5 38 32 38C42.5 38 51 44.5 51 55V57H13V55Z"
            fill="#ffffff"
            stroke="#0c1b33"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Blue overalls / apron */}
          <path
            d="M22 40.5V57H42V40.5M22 46H42"
            fill="#bfdbfe"
            stroke="#0c1b33"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <rect x="27" y="48.5" width="10" height="5" rx="1.5" fill="#1d5ec4" stroke="#0c1b33" strokeWidth="1.8" />
          {/* Head & neck */}
          <rect x="27.5" y="33.5" width="9" height="7" rx="2" fill="#fde6d2" stroke="#0c1b33" strokeWidth="2.2" />
          <path
            d="M21 24C21 17.5 25.8 14 32 14C38.2 14 43 17.5 43 24C43 30.8 38.2 36 32 36C25.8 36 21 30.8 21 24Z"
            fill="#fde6d2"
            stroke="#0c1b33"
            strokeWidth="2.4"
          />
          {/* Cap */}
          <path
            d="M20 21C20 14 25 9.5 32 9.5C39 9.5 44 14 44 21H20Z"
            fill="#1d5ec4"
            stroke="#0c1b33"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M19 21H45C45 22.8 43.2 23.8 40 23.8H24C20.8 23.8 19 22.8 19 21Z" fill="#0d3270" stroke="#0c1b33" strokeWidth="2" />
          <rect x="29" y="13.2" width="6" height="4.5" rx="1.5" fill="#f5d800" stroke="#0c1b33" strokeWidth="1.6" />
          {/* Eyes & smile */}
          <circle cx="27.5" cy="27.5" r="1.4" fill="#0c1b33" />
          <circle cx="36.5" cy="27.5" r="1.4" fill="#0c1b33" />
          <path d="M28.5 31.5C29.5 32.8 31 33.2 32 33.2C33 33.2 34.5 32.8 35.5 31.5" stroke="#0c1b33" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "finish":
      return (
        <svg
          width="58"
          height="58"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          {/* Blue shirt being rinsed */}
          <path
            d="M25 14L17 19L19.5 26L23 24.5V41H41V24.5L44.5 26L47 19L39 14C37.5 16.5 35 17.5 32 17.5C29 17.5 26.5 16.5 25 14Z"
            fill="#2563eb"
            stroke="#0c1b33"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          {/* Gentle hands on shoulders */}
          <path d="M18 17C19.5 13 22 11 25 11.5C27 11.8 27.5 14 26 16" fill="#fde6d2" stroke="#0c1b33" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M46 17C44.5 13 42 11 39 11.5C37 11.8 36.5 14 38 16" fill="#fde6d2" stroke="#0c1b33" strokeWidth="2.1" strokeLinecap="round" />
          {/* Bubbles */}
          <circle cx="29" cy="27" r="2.2" fill="#e0f2fe" stroke="#0c1b33" strokeWidth="1.5" />
          <circle cx="36" cy="31" r="2.8" fill="#ffffff" stroke="#0c1b33" strokeWidth="1.5" />
          <circle cx="26" cy="34" r="1.8" fill="#f5d800" />
          {/* Sparkling wash tub */}
          <path
            d="M15 39H49L46 54.5C45.6 56.2 44.1 57.5 42.3 57.5H21.7C19.9 57.5 18.4 56.2 18 54.5L15 39Z"
            fill="#dbeafe"
            stroke="#0c1b33"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path d="M19 45C23 43.2 27.5 46.8 32 45C36.5 43.2 41 46.8 45 45" stroke="#1d5ec4" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="13" y1="39" x2="51" y2="39" stroke="#0c1b33" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function HeroHighlightsStrip() {
  return (
    <section
      aria-label="Key service highlights"
      className="border-b border-border-soft/80 bg-surface-mint py-9 sm:py-11 lg:py-12"
    >
      <div className="mx-auto grid max-w-7xl gap-7 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
        {HERO_HIGHLIGHTS.map((item, idx) => (
          <div
            key={item.id}
            data-aos="fade-up"
            data-aos-delay={idx * 40}
            className="flex items-start gap-4"
          >
            <HighlightIcon icon={item.icon} />
            <div className="min-w-0">
              <h2 className="text-[15px] font-extrabold leading-snug text-ink-900 sm:text-[16px]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-600">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
