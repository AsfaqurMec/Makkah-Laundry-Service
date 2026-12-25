export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  alt: string;
  ogImage: string;
  planSuggestion?: string;
  priceFrom: number;
  priceUnit: string;
  turnaround: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  heroEyebrow: string;
  overview: string;
  idealFor: string[];
  garmentsHandled: string[];
  processSteps: ServiceProcessStep[];
  serviceHighlights: string[];
  faqs: FaqItem[];
}

export interface PricingPlan {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  unit: string;
  popular?: boolean;
  features: string[];
}

export interface FeatureHighlight {
  id: string;
  icon: "droplets" | "shield";
  title: string;
  description: string;
}

export interface QualityMetric {
  id: string;
  percentage: number;
  displayValue: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  avatarInitials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingSelection {
  service?: string;
  plan?: string;
}

export interface HeroHighlightItem {
  id: string;
  icon: "washer" | "sanitary" | "team" | "finish";
  title: string;
  description: string;
}
