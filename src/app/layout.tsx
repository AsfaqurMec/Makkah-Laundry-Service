import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "aos/dist/aos.css";
import "./globals.css";
import { AosProvider } from "@/components/providers/AosProvider";
import { BookingProvider } from "@/components/providers/BookingProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_INFO, SITE_URL } from "@/data/siteData";
import {
  DEFAULT_OG_IMAGE,
  GEO_META,
  getOrganizationAndLocalBusinessSchema,
} from "@/lib/seo";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#163629" },
    { media: "(prefers-color-scheme: dark)", color: "#091812" },
  ],
  colorScheme: "light",
};

const verification: Metadata["verification"] = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : {}),
  ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
    ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION }
    : {}),
  ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
    ? {
        other: {
          "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
        },
      }
    : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_INFO.brandName} | Fast Pickup, Dry Cleaning & Ihram Care`,
    template: `%s | ${SITE_INFO.brandName}`,
  },
  description:
    "Professional garment care with quick pickup and delivery around Masjid Al-Haram, Makkah. Dedicated fragrance-free Ihram cleaning, dry cleaning, pressing, and 3-hour urgent wash.",
  applicationName: SITE_INFO.brandName,
  authors: [{ name: SITE_INFO.brandName, url: SITE_URL }],
  creator: SITE_INFO.brandName,
  publisher: SITE_INFO.brandName,
  category: "Laundry & Dry Cleaning Service",
  keywords: [
    "Makkah laundry",
    "Makkah Laundry Service",
    "laundry near Masjid Al-Haram",
    "Ihram cleaning Makkah",
    "fragrance-free Ihram wash",
    "dry cleaning near Haram",
    "urgent laundry Makkah",
    "hotel laundry pickup Makkah",
    "Jabal Omar laundry Makkah",
    "Clock Tower laundry Makkah",
    "3 hour laundry Makkah",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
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
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/icon-48x48.png",
  },
  appleWebApp: {
    capable: true,
    title: SITE_INFO.brandName,
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: `${SITE_INFO.brandName} | Fast Pickup, Dry Cleaning & Ihram Care`,
    description:
      "Fast pickup & delivery laundry near Masjid Al-Haram. Pure fragrance-free Ihram care and transparent per-kg pricing.",
    url: SITE_URL,
    siteName: SITE_INFO.brandName,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Makkah Laundry Service — Fast Hotel Pickup & Fragrance-Free Ihram Care Near Masjid Al-Haram",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_INFO.brandName} | Fast Pickup, Dry Cleaning & Ihram Care`,
    description:
      "Fast hotel pickup & delivery near Masjid Al-Haram. 100% fragrance-free Ihram care, dry cleaning, and 3-hour urgent wash from SAR 15/kg.",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: "Makkah Laundry Service — Fast Hotel Pickup & Fragrance-Free Ihram Care",
      },
    ],
  },
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
  other: GEO_META,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorantGaramond.variable} antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-surface text-ink-900 font-sans overflow-x-clip"
      >
        <JsonLd data={getOrganizationAndLocalBusinessSchema()} />
        <AosProvider>
          <BookingProvider>{children}</BookingProvider>
        </AosProvider>
      </body>
    </html>
  );
}
