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
  ogImagePath?: string;
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  ogImagePath = "/opengraph-image",
  noIndex = false,
}: PageSeoOptions): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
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
      title,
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
    legalName: LEGAL_ENTITY_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: COMPANY_DESCRIPTION,
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    foundingDate: "2026-11-18",
    founder: {
      "@type": "Person",
      name: "Asit Singh",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Flat-1503, Megapolish Mystic, Phase 3, Hinjawadi",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411057",
      addressCountry: "IN",
    },
    areaServed: "Worldwide",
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
