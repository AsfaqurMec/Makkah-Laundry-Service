import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/data/siteData";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_INFO.brandName,
    short_name: "Makkah Laundry",
    description:
      "Fast pickup & delivery laundry near Masjid Al-Haram, Makkah. 100% fragrance-free Ihram care, dry cleaning, steam pressing, and 4-hour urgent wash.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#12489f",
    lang: "en",
    categories: ["lifestyle", "travel", "utilities"],
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
