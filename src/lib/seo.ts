import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://asitsine.com";
export const COMPANY_NAME = "As-it sine";
export const COMPANY_TAGLINE = "Engineering Websites, Mobile Apps, SaaS & Autonomous AI Agents";
export const COMPANY_DESCRIPTION =
  "As-it sine is a next-generation software engineering company crafting high-performance websites, native & cross-platform mobile apps, scalable SaaS platforms, and autonomous AI agents.";

export const CONTACT_EMAIL = "contact@asitsine.com";
export const CONTACT_PHONE = "+91 63940 66626";
export const LEGAL_ENTITY_NAME = "As-it sine";
export const UDYAM_NUMBER = "UDYAM-MH-26-1280703";
export const COMPANY_LOCATION =
  "Flat-1503, Megapolish Mystic, Phase 3, Hinjawadi, Pune, Maharashtra - 411057";

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImagePath?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImagePath = "/opengraph-image",
}: PageSeoOptions): Metadata {
  const url = `${SITE_URL}${path}`;
  const defaultKeywords = [
    "As-it sine",
    "software development company",
    "website development",
    "mobile app development",
    "SaaS engineering",
    "AI agents",
    "autonomous AI workflows",
    "Next.js agency",
    "Hotel Onboarding SaaS",
  ];

  return {
    title,
    description,
    keywords: Array.from(new Set([...defaultKeywords, ...keywords])),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${COMPANY_NAME}`,
      description,
      url,
      siteName: COMPANY_NAME,
      type: "website",
      locale: "en_US",
      images: [
        {
          url: `${SITE_URL}${ogImagePath}`,
          width: 1200,
          height: 630,
          alt: `${COMPANY_NAME} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${COMPANY_NAME}`,
      description,
      images: [`${SITE_URL}${ogImagePath}`],
    },
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: COMPANY_DESCRIPTION,
    email: CONTACT_EMAIL,
    sameAs: [
      "https://github.com/as-it-sine",
      "https://linkedin.com/company/as-it-sine",
      "https://x.com/asitsine",
    ],
    knowsAbout: [
      "Web Development",
      "Mobile App Development",
      "SaaS Platforms",
      "AI Agents",
      "Hospitality Software",
    ],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: COMPANY_NAME,
    url: SITE_URL,
    description: COMPANY_DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: COMPANY_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function getFaqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
