import type {
  FaqItem,
  FeatureHighlight,
  HeroHighlightItem,
  NavItem,
  PricingPlan,
  QualityMetric,
  ServiceItem,
  TestimonialItem,
} from "@/types";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://makkahlaundryservice.com"
).replace(/\/$/, "");

export const SITE_INFO = {
  brandName: "Makkah Laundry Service",
  alternateName: "Al Safwa Laundry Makkah",
  shortName: "MAKKAH",
  subName: "LAUNDRY",
  tagline: "Professional care you can rely on, every wash",
  url: SITE_URL,
  phoneDisplay: "+966 50 446 0595",
  phoneE164: "+966504460595",
  phoneHref: "tel:+966504460595",
  whatsappNumber: "966504460595",
  whatsappMessage:
    "Assalamu Alaikum! I would like to schedule a laundry pickup in Makkah.",
  email: "info@makkahlaundryservice.com",
  emailHref: "mailto:info@makkahlaundryservice.com",
  address: "Clock Tower, B1, Makkah, Saudi Arabia",
  shortAddress: "Clock Tower, B1, Makkah, Saudi Arabia",
  streetAddress: "Abraj Al Bait Clock Tower, Basement Level B1",
  city: "Makkah",
  region: "Makkah Province",
  postalCode: "24231",
  countryCode: "SA",
  latitude: 21.4188,
  longitude: 39.8256,
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=39.8180%2C21.4130%2C39.8330%2C21.4250&layer=mapnik&marker=21.4188%2C39.8256",
  mapExternalUrl:
    "https://www.google.com/maps/search/?api=1&query=Abraj+Al+Bait+Clock+Tower+Makkah+Saudi+Arabia",
  serviceAreas: [
    "Masjid Al-Haram",
    "Abraj Al Bait (Clock Tower)",
    "Jabal Omar",
    "Ajyad",
    "Ibrahim Al Khalil Street",
    "Al Aziziyah",
    "Al Misfalah",
    "Al Shawqiyyah",
    "Makkah",
  ],
  socialProfiles: [
    process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    process.env.NEXT_PUBLIC_TIKTOK_URL || "",
    process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  ].filter(Boolean),
  copyright: "© 2026 Makkah Laundry Service | All rights reserved.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Services", href: "/services" },
  { label: "Fast Delivery", href: "/#pricing" },
  { label: "About", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
];

export const HERO_HIGHLIGHTS: HeroHighlightItem[] = [
  {
    id: "superior-washing",
    icon: "washer",
    title: "Superior Washing Process",
    description:
      "High-quality detergents used; Ihram washed separately with no perfume",
  },
  {
    id: "fresh-sanitary",
    icon: "sanitary",
    title: "Fresh & Sanitary",
    description:
      "Every order is cleaned separately; Ihram garments are always washed without any fragrance",
  },
  {
    id: "expert-team",
    icon: "team",
    title: "Expert Care Team",
    description:
      "Trained professionals ensure safe, attentive washing and dry-cleaning for all garments",
  },
  {
    id: "assured-finish",
    icon: "finish",
    title: "Assured Clean Finish",
    description:
      "Thorough quality inspections guarantee your clothes are returned fresh, clean, and neatly pressed",
  },
];

export const MARQUEE_ITEMS: string[] = [
  "Iron And Pressing",
  "Wash And Fold",
  "Dry Cleaning",
  "Ihram Cleaning",
  "Express Delivery",
  "Stain Removal",
];

export const WHAT_WE_OFFER_FEATURES: FeatureHighlight[] = [
  {
    id: "pure-hygienic",
    icon: "droplets",
    title: "Pure, Separate & Hygienic Handling",
    description:
      "Specialized Ihram cleaning service in Makkah, where every piece is washed separately from standard garments. Using fragrance-free, mild detergents, we maintain complete purity (Taharah) so your clothing is clean and prepared for Hajj or Umrah.",
  },
  {
    id: "advanced-cleaning",
    icon: "shield",
    title: "Advanced Cleaning, Superior Protection",
    description:
      "High-quality detergents formulated for safe and effective washing. We care for delicate fabrics while ensuring garments return fresh, spotless, and perfectly maintained after every service.",
  },
];

export const ABOUT_FEATURES: FeatureHighlight[] = [
  {
    id: "fast-turnaround",
    icon: "droplets",
    title: "Fast Turnaround Service",
    description:
      "We understand the importance of time for pilgrims and residents. Our streamlined process ensures quick washing, careful handling, and prompt delivery without compromising quality.",
  },
  {
    id: "customer-support",
    icon: "shield",
    title: "Customer-Centered Support",
    description:
      "Our friendly support team is always ready to assist with bookings, special instructions, and service updates — ensuring a smooth, worry-free experience from pickup to delivery.",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ihram-care",
    slug: "ihram-cleaning",
    title: "Ihram Cleaning & Care",
    shortTitle: "Ihram Cleaning",
    description:
      "Perfume-free, gentle cleaning tailored for Ihram garments to maintain purity, comfort, and fabric softness.",
    image: "/images/service-ihram.webp",
    alt: "Pure white cotton Ihram garments neatly folded with fragrance-free soap",
    ogImage: "/images/og/og-ihram-cleaning.jpg",
    planSuggestion: "Urgent Plan (Urgent Wash/Dry/Iron)",
    priceFrom: 18,
    priceUnit: "kg",
    turnaround: "4 Hours (Urgent) or 12 Hours (Standard)",
    seoTitle:
      "Ihram Cleaning Makkah | 100% Fragrance-Free Wash Near Masjid Al-Haram",
    seoDescription:
      "Dedicated fragrance-free Ihram laundry in Makkah. Washed separately in sanitized machines with unscented detergents to preserve Taharah for Hajj & Umrah. 4-hour hotel delivery.",
    keywords: [
      "Ihram cleaning Makkah",
      "Ihram laundry near Haram",
      "fragrance free Ihram wash Makkah",
      "Umrah Ihram washing service",
      "Hajj laundry Makkah Clock Tower",
      "Taharah Ihram laundry",
    ],
    heroEyebrow: "100% Fragrance-Free • Dedicated Taharah Line",
    overview:
      "Our specialized Ihram cleaning service in Makkah is designed strictly around the requirements of Hajj and Umrah pilgrims. Every set of Ihram towels (Izar and Rida) is washed in its own dedicated, sanitized machine using 100% unscented, hypoallergenic detergents—never mixed with regular clothing or scented softeners.",
    idealFor: [
      "Umrah and Hajj pilgrims staying near Masjid Al-Haram, Clock Tower, or Jabal Omar",
      "Travelers wanting fresh, pure white Ihram sheets between Umrah rituals",
      "Guests needing verified perfume-free washing without harsh bleach damage",
    ],
    garmentsHandled: [
      "100% cotton terry Ihram sheets (Izar & Rida)",
      "Woven lightweight summer Ihram cloths",
      "Ihram belts and travel pouches",
      "White cotton undergarments & prayer mats (washed separately)",
    ],
    processSteps: [
      {
        title: "Doorstep Hotel Pickup & Digital Weighing",
        description:
          "Our courier collects your Ihram directly from your hotel lobby or room near Al-Haram and shares an instant WhatsApp weight confirmation.",
      },
      {
        title: "Dedicated Unscented Sanitized Wash",
        description:
          "Cleaned in an isolated machine load with pure, fragrance-free detergent—zero perfume, zero cross-customer mixing.",
      },
      {
        title: "Gentle Drying & Sealed Hygienic Fold",
        description:
          "Low-heat dried to keep fibers soft against skin, crisply folded, and sealed in protective packaging for complete peace of mind.",
      },
    ],
    serviceHighlights: [
      "100% perfume-free & fragrance-free detergents",
      "Isolated machine per customer — never combined",
      "4-hour Urgent hotel return or 12-hour Standard delivery",
      "Soft fiber care that preserves cotton comfort",
    ],
    faqs: [
      {
        id: "ihram-scent",
        question: "Are your Ihram detergents completely fragrance-free?",
        answer:
          "Yes. We use certified unscented, perfume-free detergents and never add scented fabric softeners or sprays on any Ihram order.",
      },
      {
        id: "ihram-separate",
        question: "Are my Ihram garments washed with other clothes?",
        answer:
          "Never. Each customer's Ihram is processed in its own dedicated machine load, completely separate from colored clothing and other guests' orders.",
      },
      {
        id: "ihram-speed",
        question: "How fast can you return my Ihram to my hotel?",
        answer:
          "With our Urgent Plan, we deliver fresh, sealed Ihram garments back to your Makkah hotel within 4 hours. Standard delivery takes 12 hours.",
      },
    ],
  },
  {
    id: "dry-cleaning",
    slug: "dry-cleaning",
    title: "Premium Dry Cleaning",
    shortTitle: "Dry Cleaning",
    description:
      "Specialized cleaning for delicate and high-value garments using gentle, advanced care methods.",
    image: "/images/service-dry-cleaning.webp",
    alt: "Pressed white thobes, navy suits, and delicate garments hanging in a modern dry cleaner",
    ogImage: "/images/og/og-dry-cleaning.jpg",
    planSuggestion: "Standard Plan (12 Hours Wash & Delivery)",
    priceFrom: 18,
    priceUnit: "kg",
    turnaround: "12 Hours (Standard) or Express",
    seoTitle:
      "Dry Cleaning Makkah | Thobe, Abaya & Suit Care Near Clock Tower",
    seoDescription:
      "Premium dry cleaning in Makkah for white thobes, embroidered abayas, suits, and delicate fabrics. Safe solvent cleaning, steam finishing, and hotel pickup near Masjid Al-Haram.",
    keywords: [
      "dry cleaning Makkah",
      "dry cleaner near Masjid Al Haram",
      "thobe dry cleaning Makkah",
      "abaya dry cleaning Makkah",
      "suit dry cleaning Clock Tower Makkah",
    ],
    heroEyebrow: "Delicate Fabric & Formal Attire Specialists",
    overview:
      "Our Premium Dry Cleaning service in Makkah protects delicate weaves, structured tailoring, embroidery, and luxury fabrics that water washing can shrink or dull. From crisp Saudi thobes and embellished abayas to business suits and silk scarves, every garment receives fabric-specific treatment and hanger-ready finishing.",
    idealFor: [
      "Pilgrims and business travelers wearing thobes, suits, blazers, and abayas",
      "Embroidery, beadwork, wool, silk, and structured formalwear",
      "Guests staying at Abraj Al Bait, Fairmont, Raffles, Hilton, Conrad, and Swissotel",
    ],
    garmentsHandled: [
      "White & colored Thobes / Jubbahs",
      "Embroidered Abayas, Hijabs & Kaftans",
      "Men's Suits, Blazers & Dress Trousers",
      "Silk, Wool, Cashmere & Delicate Evening Wear",
    ],
    processSteps: [
      {
        title: "Fabric & Care-Label Inspection",
        description:
          "Specialists inspect stitching, buttons, embroidery, and stains before selecting the safest cleaning cycle.",
      },
      {
        title: "Gentle Solvent & Low-Moisture Cleaning",
        description:
          "Removes body oils, dust, and odors without shrinking fibers or fading dark abayas and suits.",
      },
      {
        title: "Steam Finishing & Protective Hanger Delivery",
        description:
          "Crisply steamed, bagged on protective hangers, and delivered straight to your Makkah hotel.",
      },
    ],
    serviceHighlights: [
      "Protects delicate embroidery, wool, and silk fibers",
      "Zero shrinkage and color-safe finishing",
      "Individual order tracking from pickup to hanger delivery",
      "Free pickup & delivery on Standard 12-hour orders",
    ],
    faqs: [
      {
        id: "dc-thobe-abaya",
        question: "Do you dry clean embroidered abayas and crisp white thobes?",
        answer:
          "Yes. Abayas with delicate beadwork or lace and crisp tailored thobes are inspected individually, gently cleaned, and steam-finished on hangers.",
      },
      {
        id: "dc-turnaround",
        question: "How long does dry cleaning take in Makkah?",
        answer:
          "Most dry cleaning orders are collected, cleaned, steamed, and delivered back to your hotel within 12 hours.",
      },
    ],
  },
  {
    id: "ironing-pressing",
    slug: "ironing-pressing",
    title: "Ironing And Pressing",
    shortTitle: "Ironing & Pressing",
    description:
      "Careful, crease-free finishing with precise temperature control for fabric safety.",
    image: "/images/service-ironing.webp",
    alt: "Laundry specialist steam ironing a crisp white cotton shirt",
    ogImage: "/images/og/og-ironing-pressing.jpg",
    planSuggestion: "Standard Plan (Press/Ironing/Folding)",
    priceFrom: 15,
    priceUnit: "kg",
    turnaround: "Within 12 Hours (4-Hour Urgent Available)",
    seoTitle:
      "Ironing & Steam Pressing Service in Makkah | From SAR 15/kg",
    seoDescription:
      "Professional steam ironing and garment pressing in Makkah from SAR 15/kg with free hotel pickup & delivery near Masjid Al-Haram. Crisp creases for thobes, shirts & abayas.",
    keywords: [
      "ironing service Makkah",
      "steam pressing Makkah",
      "clothes pressing near Haram",
      "thobe ironing Makkah",
      "cheap laundry pressing Makkah",
    ],
    heroEyebrow: "Precision Steam Pressing • From SAR 15/kg",
    overview:
      "Luggage wrinkles shouldn't follow you to Masjid Al-Haram. Our Ironing & Pressing service uses commercial-grade steam irons with fabric-calibrated temperatures to remove deep travel creases cleanly—giving your thobes, shirts, abayas, and trousers a crisp, tailored finish from SAR 15 per kg with free pickup and delivery.",
    idealFor: [
      "Freshly unpacked luggage garments creased from flights",
      "Thobes, dress shirts, trousers, and abayas needing crisp lines",
      "Guests who already washed clothes and only need professional pressing",
    ],
    garmentsHandled: [
      "Thobes, Shalwar Kameez & Kurtas",
      "Business Shirts, Blouses & Trousers",
      "Abayas, Scarves & Modest Dresses",
      "Linen & Cotton Travel Garments",
    ],
    processSteps: [
      {
        title: "Free Collection at Your Hotel",
        description:
          "We pick up your garments from your Makkah hotel and confirm weight upfront at SAR 15/kg.",
      },
      {
        title: "Temperature-Controlled Steam Pressing",
        description:
          "Each fabric type is pressed at its optimal steam setting to eliminate wrinkles without shine marks.",
      },
      {
        title: "Folded or Hanger Delivery Within 12 Hours",
        description:
          "Returned neatly folded or on hangers in protective wrap straight to your room or concierge.",
      },
    ],
    serviceHighlights: [
      "Transparent SAR 15/kg pressing rate",
      "Free pickup & delivery included within 12 hours",
      "Choice of crisp folding or hanger delivery",
      "Safe steam temperatures for cotton, linen & synthetics",
    ],
    faqs: [
      {
        id: "press-rate",
        question: "How much does ironing and pressing cost per kg?",
        answer:
          "Our Press/Ironing/Folding Standard Plan is SAR 15 per kg, including free pickup and delivery anywhere around central Makkah within 12 hours.",
      },
      {
        id: "press-hanger",
        question: "Can I request hangers instead of folding?",
        answer:
          "Yes! Just let our pickup courier or WhatsApp support know whether you prefer your pressed garments neatly folded or delivered on hangers.",
      },
    ],
  },
  {
    id: "wash-fold",
    slug: "wash-and-fold",
    title: "Wash & Fold Service",
    shortTitle: "Wash & Fold",
    description:
      "Your garments are cleaned with gentle detergents, carefully dried, and neatly folded.",
    image: "/images/service-wash-fold.webp",
    alt: "Stacks of freshly washed white, sage green, and blue cotton towels neatly folded",
    ogImage: "/images/og/og-wash-and-fold.jpg",
    planSuggestion: "Standard Plan (12 Hours Wash & Delivery)",
    priceFrom: 18,
    priceUnit: "kg",
    turnaround: "12 Hours (4-Hour Urgent Available)",
    seoTitle:
      "Wash & Fold Laundry Service in Makkah | SAR 18/kg Free Pickup",
    seoDescription:
      "Hygienic wash and fold laundry in Makkah for SAR 18/kg with free hotel pickup & delivery. Separate white and colored washes, individual loads, and sealed packaging.",
    keywords: [
      "wash and fold Makkah",
      "laundry by kg Makkah",
      "hotel wash and fold near Haram",
      "family laundry Makkah",
      "per kilo laundry service Makkah",
    ],
    heroEyebrow: "Everyday Hygiene • SAR 18/kg With Free Pickup",
    overview:
      "Keep your entire family's daily wardrobe fresh throughout your stay in Makkah. Our Wash & Fold service sorts whites and colored garments separately, washes your order in an individual machine load with gentle dermatologically tested detergents, dries at controlled temperatures, and returns everything neatly folded and hygienically sealed.",
    idealFor: [
      "Families and groups staying in Makkah for Umrah, Hajj, or extended visits",
      "Everyday casual shirts, t-shirts, pajamas, undergarments, and towels",
      "Travelers seeking clear per-kilo pricing instead of expensive hotel per-piece fees",
    ],
    garmentsHandled: [
      "Casual Shirts, Polos & T-Shirts",
      "Trousers, Jeans & Pajamas",
      "Children's Clothing & Socks",
      "Towels, Prayer Garments & Everyday Linens",
    ],
    processSteps: [
      {
        title: "Sorting Whites & Colors Separately",
        description:
          "Your laundry is kept in its own individual load and sorted between whites and colors to prevent dye transfer.",
      },
      {
        title: "Sanitary Wash & Temperature-Safe Drying",
        description:
          "Cleaned with quality gentle detergents (or fragrance-free on request) and dried without overheating.",
      },
      {
        title: "Crisp Folding & Protective Sealing",
        description:
          "Sorted, pressed/folded neatly, and sealed in fresh protective bags for effortless hotel unpacking.",
      },
    ],
    serviceHighlights: [
      "SAR 18/kg all-inclusive with free pickup & delivery",
      "Whites and colored clothes always washed separately",
      "Individual customer machines — zero batch mixing",
      "Delivered in hygienically sealed packaging in 12 hours",
    ],
    faqs: [
      {
        id: "wf-hotel-savings",
        question: "How is per-kg pricing calculated?",
        answer:
          "We weigh your laundry digitally at pickup and send the exact weight and SAR total on WhatsApp before processing—far more affordable than hotel per-item rates.",
      },
      {
        id: "wf-whites",
        question: "Do you separate white and colored clothes?",
        answer:
          "Always. Whites and colored garments are washed and packed separately within your own dedicated customer load.",
      },
    ],
  },
  {
    id: "stain-removal",
    slug: "stain-removal",
    title: "Stain Removal",
    shortTitle: "Stain Removal",
    description:
      "Specialized stain treatment and fabric protection designed to refresh garments and preserve quality.",
    image: "/images/service-stain-removal.webp",
    alt: "Specialist carefully inspecting and treating fabric for stain removal",
    ogImage: "/images/og/og-stain-removal.jpg",
    planSuggestion: "Standard Plan (12 Hours Wash & Delivery)",
    priceFrom: 18,
    priceUnit: "kg",
    turnaround: "12 Hours (Standard) or 4-Hour Urgent",
    seoTitle:
      "Expert Stain Removal Laundry in Makkah | White Thobe & Ihram Care",
    seoDescription:
      "Specialized stain removal in Makkah for food, oil, coffee, ink, and travel marks on white thobes, Ihram cloths, and abayas. Gentle, bleach-free fabric protection.",
    keywords: [
      "stain removal laundry Makkah",
      "white thobe stain removal Makkah",
      "Ihram stain removal Makkah",
      "coffee oil stain removal laundry",
    ],
    heroEyebrow: "99.9% Deep Clean • Fabric-Safe Spot Treatment",
    overview:
      "Accidental coffee, food, oil, or street dust stains on white thobes and Ihram garments need expert spot chemistry—not harsh chlorine bleach that yellows cotton. Our Stain Removal specialists identify the stain type and fabric weave first, applying targeted enzyme and oxygen treatments before gentle washing.",
    idealFor: [
      "White thobes and Ihram cloths with food, oil, coffee, or collar marks",
      "Abayas and formal wear with makeup, ink, or sauce spots",
      "Delicate fabrics where home scrubbing could damage fibers",
    ],
    garmentsHandled: [
      "White Cotton & Polyester Thobes",
      "Ihram Garments (treated fragrance-free)",
      "Abayas, Suits & Dress Shirts",
      "Table Linens & Travel Outerwear",
    ],
    processSteps: [
      {
        title: "Stain Identification & Fiber Test",
        description:
          "We classify protein, oil, tannin, or dye stains and test colorfastness on hidden seams.",
      },
      {
        title: "Targeted Pre-Spotting Treatment",
        description:
          "Fabric-safe enzymes and gentle lifting agents break down the stain without weakening cotton or silk.",
      },
      {
        title: "Full Wash Cycle & Quality Verification",
        description:
          "Garments are rinsed clean, inspected under bright light, and finished to look fresh and spotless.",
      },
    ],
    serviceHighlights: [
      "99.9% deep-clean stain lifting performance",
      "No harsh yellowing bleach on white cotton",
      "Fragrance-free stain care available for Ihram",
      "Thorough post-wash inspection before sealing",
    ],
    faqs: [
      {
        id: "sr-ihram",
        question: "Can you remove stains from Ihram without using perfume?",
        answer:
          "Yes. We use unscented, fragrance-free oxygen and enzyme pre-treatments specifically for stained Ihram sheets so Taharah is completely preserved.",
      },
      {
        id: "sr-notes",
        question: "Should I mention specific stains when booking?",
        answer:
          "Yes—pointing out what caused the stain (such as oil, coffee, or ink) via WhatsApp or at pickup helps our specialists apply the most effective treatment right away.",
      },
    ],
  },
  {
    id: "pickup-delivery",
    slug: "pickup-and-delivery",
    title: "Pickup & Delivery Service",
    shortTitle: "Pickup & Delivery",
    description:
      "Easy doorstep collection and drop-off throughout Makkah, designed for speed and reliability.",
    image: "/images/service-pickup-delivery.webp",
    alt: "Uniformed laundry courier delivering freshly sealed garments at a Makkah hotel",
    ogImage: "/images/og/og-pickup-and-delivery.jpg",
    planSuggestion: "Urgent Plan (Urgent Wash/Dry/Iron)",
    priceFrom: 15,
    priceUnit: "kg",
    turnaround: "4 Hours (Urgent) or 12 Hours (Free Delivery)",
    seoTitle:
      "Hotel Laundry Pickup & Delivery in Makkah | 4-Hour Express Near Haram",
    seoDescription:
      "Fast doorstep laundry pickup & delivery across Makkah hotels—Clock Tower, Jabal Omar, Ajyad & Masjid Al-Haram. Free 12-hour delivery or 4-hour Urgent Express.",
    keywords: [
      "laundry pickup delivery Makkah",
      "hotel laundry delivery near Masjid Al Haram",
      "4 hour express laundry Makkah",
      "Clock Tower laundry pickup",
      "Jabal Omar laundry delivery",
      "24/7 laundry pickup Makkah",
    ],
    heroEyebrow: "4-Hour Express & Free 12-Hour Hotel Courier",
    overview:
      "Skip walking through crowded streets carrying laundry bags. Our uniformed Makkah courier team picks up directly from your hotel reception, concierge, or residence around Clock Tower, Jabal Omar, Ajyad, Ibrahim Al Khalil, and Aziziyah—weighing digitally at collection and delivering neatly sealed garments straight back to you.",
    idealFor: [
      "Hotel guests near Masjid Al-Haram needing fast 4-hour Urgent turnaround",
      "Pilgrims wanting zero hassle—schedule online or via WhatsApp in 30 seconds",
      "Large family or group bookings needing reliable scheduled collection",
    ],
    garmentsHandled: [
      "All Standard Wash & Fold Bags",
      "Urgent 4-Hour Ihram & Daily Wear",
      "Dry Cleaning & Pressing Hanger Orders",
      "Family & Group Pilgrim Laundry",
    ],
    processSteps: [
      {
        title: "Book Online, Call, or Message on WhatsApp",
        description:
          "Share your hotel name and room number—receive immediate dispatch confirmation.",
      },
      {
        title: "Digital Scale Weighing & Price Confirmation",
        description:
          "Our courier weighs your bag on arrival and sends your exact SAR quote on WhatsApp before washing begins.",
      },
      {
        title: "4-Hour Urgent or 12-Hour Free Return",
        description:
          "Track live order updates and receive freshly sealed laundry back at your doorstep on time.",
      },
    ],
    serviceHighlights: [
      "Free pickup & delivery on all 12-hour Standard Plans",
      "4-Hour Urgent Express delivery (SAR 5 pickup/delivery fee)",
      "Serving Clock Tower, Jabal Omar, Ajyad & central Makkah",
      "Live WhatsApp order updates and transparent digital weighing",
    ],
    faqs: [
      {
        id: "pd-hotels",
        question: "Which Makkah hotels and areas do you cover?",
        answer:
          "We collect from Abraj Al Bait (Clock Tower), Fairmont, Raffles, Swissotel, Pullman Zamzam, Hilton Makkah, Conrad, Jabal Omar hotels, Ajyad, Ibrahim Al Khalil Street, and surrounding Makkah districts.",
      },
      {
        id: "pd-urgent",
        question: "How fast is the Urgent Plan delivery?",
        answer:
          "Our Urgent Plan completes washing, drying, pressing, and hotel return within 4 hours anywhere in Makkah for SAR 25/kg (+ SAR 5 pickup & delivery).",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "standard-press",
    name: "Standard Plan",
    subtitle: "Press/Ironing/Folding",
    price: 15,
    unit: "kg",
    features: [
      "Press / Ironing / Folding",
      "Price: 15 Riyal / KG",
      "Delivery Time: Within 12 Hours",
      "Delivery On Client's Demand",
      "Pickup & Delivery: Free (Included)",
    ],
  },
  {
    id: "urgent-plan",
    name: "Urgent Plan",
    subtitle: "Urgent Wash/Dry/Iron",
    price: 25,
    unit: "kg",
    popular: true,
    features: [
      "Wash & Dry",
      "Press / Ironing",
      "Folding or Hanger",
      "Pick-up & Delivery: 5 Riyal",
      "Delivery Time: Within 4 Hours",
      "Service Area: Around Makkah Only",
    ],
  },
  {
    id: "standard-wash",
    name: "Standard Plan",
    subtitle: "12 Hours Wash & Delivery",
    price: 18,
    unit: "kg",
    features: [
      "Wash & Dry",
      "Press / Ironing",
      "Folding or Hanger",
      "Free Pick up & Delivery Included",
      "Delivery Time: 12 Hours",
    ],
  },
];

export const QUALITY_METRICS: QualityMetric[] = [
  {
    id: "deep-clean",
    percentage: 99.9,
    displayValue: "99.9%",
    title: "Deep Clean Performance",
    description:
      "Advanced washing techniques remove tough stains and impurities.",
  },
  {
    id: "hygiene",
    percentage: 99,
    displayValue: "99%",
    title: "Hygiene Assurance",
    description:
      "Strict sanitizing standards and controlled processes ensure maximum comfort.",
  },
];

export const SPECIALITY_POINTS: string[] = [
  "Each order is processed in an individual load to uphold the highest hygiene standards",
  "White and colored clothes are washed and packed separately for enhanced safety and cleanliness",
  "Ihram garments are cleaned separately using mild, fragrance-free detergents to maintain purity and freshness",
  "Every linen is neatly folded and securely sealed in its own clean, protective packaging to ensure superior hygiene",
  "Laundry batches are never combined, guaranteeing strict cleanliness and personalized care for every customer",
];

export const WHY_CHOOSE_FEATURES: string[] = [
  "Simple Online Booking",
  "Immediate Order Confirmation",
  "Quick Pickup & Delivery",
  "Live Order Updates",
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "ahmed-rakib",
    quote:
      "I was very careful about my Ihram, and Makkah Laundry Service handled it with complete respect. The washing was fragrance-free, clean, and perfectly folded. Their service gave me peace of mind during Hajj.",
    author: "Ahmed Rakib",
    role: "Our Customer",
    rating: 5,
    avatarInitials: "AR",
  },
  {
    id: "saud-otaibi",
    quote:
      "Outstanding hygiene standards. They do not mix clothes with other customers, which gives me peace of mind. My laundry was returned fresh and well pressed within the same day. Reliable and trustworthy service.",
    author: "Saud Al Otaibi",
    role: "Our Customer",
    rating: 5,
    avatarInitials: "SO",
  },
  {
    id: "fatima-zahra",
    quote:
      "Fastest pickup right from our hotel near Al-Haram. Our family's thobes and abayas came back spotless, pressed, and individually sealed within 4 hours on the Urgent Plan. Truly dependable!",
    author: "Fatima Al-Mansoor",
    role: "Umrah Pilgrim",
    rating: 5,
    avatarInitials: "FM",
  },
  {
    id: "yusuf-rahman",
    quote:
      "Transparent per-kilo pricing with zero surprises. They separated our whites, colors, and Ihram pieces carefully. I recommend Makkah Laundry Service to every visitor coming to Makkah.",
    author: "Yusuf Rahman",
    role: "Verified Guest",
    rating: 5,
    avatarInitials: "YR",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "garment-types",
    question: "What types of garments do you handle in Makkah?",
    answer:
      "We clean all types of garments, including Ihram clothes, thobes, suits, formal wear, casual dresses, and sensitive fabrics. Our facility is equipped to handle everything from daily wear to delicate luxury items with professional care.",
  },
  {
    id: "ihram-perfume",
    question: "Do you use perfume on Ihram garments?",
    answer:
      "Never. All Ihram garments are washed exclusively in dedicated loads using 100% fragrance-free, gentle detergents to preserve complete purity (Taharah) for your Hajj or Umrah.",
  },
  {
    id: "separate-washes",
    question: "Do you mix different customers' clothes in the same wash?",
    answer:
      "No. Every customer's order is washed, dried, folded, and sealed in its own individual machine load. We never combine laundry batches between customers.",
  },
  {
    id: "white-colored",
    question: "How do you wash white and colored clothes?",
    answer:
      "We always separate whites and colored garments. Each category is washed and packed individually to protect colors and prevent any mixing or staining.",
  },
  {
    id: "turnaround-time",
    question: "How long does the laundry process take?",
    answer:
      "Our Standard Plan delivers within 12 hours, and our Urgent Plan completes wash, dry, press, and hotel delivery within just 4 hours anywhere in Makkah.",
  },
  {
    id: "laundry-weight",
    question: "How do I know the weight of my laundry?",
    answer:
      "Our pickup specialist weighs your bag digitally at collection and sends you an immediate WhatsApp confirmation with the exact weight and clear SAR total before processing begins.",
  },
];

export const FULL_FAQS: FaqItem[] = [
  {
    id: "clean-types",
    question: "What types of garments do you clean?",
    answer:
      "We clean all types of garments, including Ihram clothes, thobes, abayas, suits, formal wear, casual clothing, towels, and delicate fabrics. Every item receives care matched to its fabric label.",
  },
  {
    id: "detergents-used",
    question: "What detergents do you use?",
    answer:
      "We use dermatologically tested, fabric-safe commercial detergents for everyday clothing, and dedicated 100% fragrance-free, mild detergents exclusively for Ihram garments and sensitive skin.",
  },
  {
    id: "process-duration",
    question: "How long does the laundry process take?",
    answer:
      "Standard Wash & Delivery and Press/Ironing orders are returned within 12 hours. For urgent stays, our Urgent Plan delivers fresh, pressed garments back to your hotel within 4 hours.",
  },
  {
    id: "perfume-ihram",
    question: "Do you use perfume on Ihram garments?",
    answer:
      "Never. Ihram garments are handled in separate dedicated machines using completely unscented, pure detergents to preserve Taharah and respect the sanctity of your Hajj or Umrah.",
  },
  {
    id: "whites-and-colors",
    question: "How do you wash white and colored clothes?",
    answer:
      "We always separate whites and colored garments. Each category is washed and packed individually to protect colors and prevent any mixing or staining.",
  },
  {
    id: "mix-customers",
    question: "Do you mix different customers' clothes in the same wash?",
    answer:
      "No. Every customer's laundry is washed, dried, folded, and sealed in its own individual load. Batches are never combined between different guests or rooms.",
  },
  {
    id: "fold-ihram-regular",
    question: "How do you fold Ihram and regular clothes?",
    answer:
      "Regular shirts, thobes, and formal garments can be neatly folded or returned on hangers per your preference. Ihram sheets are carefully smoothed, folded crisply, and individually sealed in protective hygienic packaging.",
  },
  {
    id: "know-weight",
    question: "How do I know the weight of my laundry?",
    answer:
      "Our courier weighs your laundry on a calibrated digital scale upon pickup and sends you an immediate WhatsApp message showing the exact weight and upfront SAR total before washing starts.",
  },
  {
    id: "prepare-service",
    question: "Do I have to do anything to prepare for my cleaning service?",
    answer:
      "Simply place your items in a laundry bag and check your pockets for personal valuables. If you have Ihram garments or stain notes, let our team know when scheduling your pickup.",
  },
];

export const FOOTER_USEFUL_LINKS: NavItem[] = [
  { label: "All Services", href: "/services" },
  { label: "24/7 Support", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Our FAQs", href: "/faqs" },
];

export const FOOTER_SERVICE_LINKS: NavItem[] = [
  { label: "Ihram Cleaning & Care", href: "/services/ihram-cleaning" },
  { label: "Premium Dry Cleaning", href: "/services/dry-cleaning" },
  { label: "Ironing And Pressing", href: "/services/ironing-pressing" },
  { label: "Wash & Fold Service", href: "/services/wash-and-fold" },
  { label: "Stain Removal", href: "/services/stain-removal" },
  { label: "Pickup & Delivery", href: "/services/pickup-and-delivery" },
];
