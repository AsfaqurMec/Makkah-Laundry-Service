import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/siteData";
import { absoluteUrl } from "@/lib/seo";

const LAST_MODIFIED = "2026-12-25";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        absoluteUrl("/images/og/og-home.jpg"),
        absoluteUrl("/images/hero-specialist.webp"),
      ],
    },
    {
      url: absoluteUrl("/services"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
      images: [
        absoluteUrl("/images/og/og-services.jpg"),
        ...SERVICES.map((service) => absoluteUrl(service.image)),
      ],
    },
    {
      url: absoluteUrl("/about"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [
        absoluteUrl("/images/og/og-about.jpg"),
        absoluteUrl("/images/about-pilgrim.webp"),
      ],
    },
    {
      url: absoluteUrl("/contact"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [absoluteUrl("/images/og/og-contact.jpg")],
    },
    {
      url: absoluteUrl("/faqs"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteUrl("/images/og/og-faqs.jpg")],
    },
    {
      url: absoluteUrl("/privacy-policy"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/terms-of-service"),
      lastModified: LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const servicePages: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: 0.9,
    images: [absoluteUrl(service.image), absoluteUrl(service.ogImage)],
  }));

  return [...staticPages, ...servicePages];
}
