import type { Metadata } from "next";
import { PRICING_PLANS, SERVICES, SITE_INFO, SITE_URL } from "@/data/siteData";
import type { FaqItem, ServiceItem } from "@/types";

export const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_OG_IMAGE = "/images/og/og-home.jpg";

export const GEO_META = {
  "geo.region": "SA-02",
  "geo.placename": "Makkah, Saudi Arabia",
  "geo.position": `${SITE_INFO.latitude};${SITE_INFO.longitude}`,
  ICBM: `${SITE_INFO.latitude}, ${SITE_INFO.longitude}`,
};

interface CreatePageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
  noIndex?: boolean;
  type?: "website" | "article";
}

export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
  ogImageAlt = `${SITE_INFO.brandName} — Fast Hotel Laundry Pickup & Fragrance-Free Ihram Care in Makkah`,
  noIndex = false,
  type = "website",
}: CreatePageMetadataOptions): Metadata {
  const canonicalUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(ogImage);

  return {
    title,
    description,
    ...(keywords?.length ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_INFO.brandName,
      locale: "en_US",
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
          type: "image/jpeg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: imageUrl,
          alt: ogImageAlt,
        },
      ],
    },
    other: GEO_META,
  };
}

export function getOrganizationAndLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_INFO.brandName,
        alternateName: [SITE_INFO.alternateName, "Makkah Laundry"],
        description:
          "Professional laundry, dry cleaning, steam pressing, and 100% fragrance-free Ihram care near Masjid Al-Haram in Makkah with 4-hour express hotel pickup and delivery.",
        inLanguage: "en",
        publisher: {
          "@id": BUSINESS_ID,
        },
      },
      {
        "@type": "DryCleaningOrLaundry",
        "@id": BUSINESS_ID,
        name: SITE_INFO.brandName,
        alternateName: SITE_INFO.alternateName,
        description:
          "Trusted laundry and dry cleaning service at Clock Tower, B1, Makkah near Masjid Al-Haram. Individual machine loads, zero batch mixing, 100% fragrance-free Ihram cleaning, and 4-hour urgent hotel delivery.",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/icon-512x512.png"),
          width: 512,
          height: 512,
        },
        image: [
          absoluteUrl(DEFAULT_OG_IMAGE),
          absoluteUrl("/images/hero-specialist.webp"),
          absoluteUrl("/images/service-ihram.webp"),
          absoluteUrl("/images/service-dry-cleaning.webp"),
        ],
        telephone: SITE_INFO.phoneE164,
        email: SITE_INFO.email,
        priceRange: "SAR 15 - SAR 25",
        currenciesAccepted: "SAR",
        paymentAccepted: "Cash, Credit Card, Apple Pay, Mada",
        hasMap: SITE_INFO.mapExternalUrl,
        address: {
          "@type": "PostalAddress",
          streetAddress: SITE_INFO.streetAddress,
          addressLocality: SITE_INFO.city,
          addressRegion: SITE_INFO.region,
          postalCode: SITE_INFO.postalCode,
          addressCountry: SITE_INFO.countryCode,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SITE_INFO.latitude,
          longitude: SITE_INFO.longitude,
        },
        areaServed: SITE_INFO.serviceAreas.map((area) => ({
          "@type": "Place",
          name: `${area}, Makkah, Saudi Arabia`,
        })),
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: SITE_INFO.phoneE164,
            email: SITE_INFO.email,
            contactType: "customer service",
            areaServed: "SA",
            availableLanguage: ["English", "Arabic"],
          },
        ],
        knowsAbout: [
          "Fragrance-free Ihram Cleaning",
          "Dry Cleaning for Thobes and Abayas",
          "Steam Ironing and Pressing",
          "Stain Removal",
          "4-Hour Urgent Hotel Laundry Delivery in Makkah",
        ],
        ...(SITE_INFO.socialProfiles.length > 0
          ? { sameAs: SITE_INFO.socialProfiles }
          : {}),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Makkah Laundry & Garment Care Services",
          itemListElement: [
            ...SERVICES.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: service.title,
                description: service.description,
                url: absoluteUrl(`/services/${service.slug}`),
              },
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: service.priceFrom,
                priceCurrency: "SAR",
                unitCode: "KGM",
                unitText: service.priceUnit,
              },
            })),
            ...PRICING_PLANS.map((plan) => ({
              "@type": "Offer",
              name: `${plan.name} — ${plan.subtitle}`,
              price: plan.price,
              priceCurrency: "SAR",
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: plan.price,
                priceCurrency: "SAR",
                unitCode: "KGM",
                unitText: plan.unit,
              },
            })),
          ],
        },
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function getServiceSchema(service: ServiceItem) {
  const url = absoluteUrl(`/services/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url,
    image: [absoluteUrl(service.image), absoluteUrl(service.ogImage)],
    provider: {
      "@id": BUSINESS_ID,
    },
    areaServed: SITE_INFO.serviceAreas.map((area) => ({
      "@type": "Place",
      name: `${area}, Makkah, Saudi Arabia`,
    })),
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: absoluteUrl("/contact"),
      servicePhone: {
        "@type": "ContactPoint",
        telephone: SITE_INFO.phoneE164,
        contactType: "reservations",
      },
    },
    offers: {
      "@type": "Offer",
      url,
      price: service.priceFrom,
      priceCurrency: "SAR",
      availability: "https://schema.org/InStock",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: service.priceFrom,
        priceCurrency: "SAR",
        unitCode: "KGM",
        unitText: service.priceUnit,
      },
    },
  };
}

export function getServicesCollectionSchema(services: ServiceItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl("/services")}#webpage`,
    url: absoluteUrl("/services"),
    name: `Our Laundry Services | ${SITE_INFO.brandName}`,
    description:
      "Complete dry cleaning, steam pressing, wash & fold, stain removal, fragrance-free Ihram care, and doorstep hotel pickup & delivery in Makkah.",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: services.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/services/${service.slug}`),
        name: service.title,
      })),
    },
  };
}

export function getFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function getWebPageSchema({
  type = "WebPage",
  title,
  description,
  path,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage";
  title: string;
  description: string;
  path: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
  };
}
