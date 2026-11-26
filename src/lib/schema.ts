import {
  ANRIL_WEBSITE_URL,
  CONTACT_EMAIL,
  GSTIN,
  LINKEDIN_URL,
  PHONE_E164,
  SITE_URL,
} from "@/lib/site";

/** Stable ids so every page's schema points at the same organisation/site. */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Countries we actively serve (each has a landing page). */
const AREAS_SERVED = ["India", "United Arab Emirates", "United Kingdom", "Malaysia", "Singapore"];

/** Topics the company is an authority on — mirrors the service pages. */
const KNOWS_ABOUT = [
  "Custom software development",
  "Mobile app development",
  "SaaS development",
  "AI assistants and AI agents",
  "Conversational AI",
  "Business process automation",
  "Data analytics and dashboards",
  "Product engineering",
];

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: "Bloom Matrix",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-bloom-mark-silver-ink-tile.png`,
    image: `${SITE_URL}/opengraph-image`,
    email: CONTACT_EMAIL,
    telephone: PHONE_E164,
    taxID: GSTIN,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    areaServed: AREAS_SERVED.map((name) => ({ "@type": "Country", name })),
    knowsAbout: KNOWS_ABOUT,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: PHONE_E164,
      email: CONTACT_EMAIL,
      availableLanguage: ["English"],
      areaServed: AREAS_SERVED,
    },
    brand: { "@type": "Brand", name: "Anril", url: ANRIL_WEBSITE_URL },
    sameAs: [LINKEDIN_URL, ANRIL_WEBSITE_URL],
    description:
      "Bloom Matrix is an AI-first software and mobile app development company. We design, build and run custom software, SaaS platforms and AI assistants for businesses that want one long-term technology partner.",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Bloom Matrix",
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/** Service schema for a dedicated service page. */
export function serviceSchema(service: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${service.path}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    url: `${SITE_URL}${service.path}`,
    provider: { "@id": ORG_ID },
    areaServed: AREAS_SERVED.map((name) => ({ "@type": "Country", name })),
  };
}

export function anrilSoftwareSchema(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Anril",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: ANRIL_WEBSITE_URL,
    description,
    publisher: { "@id": ORG_ID },
  };
}

export type FAQItem = { question: string; answer: string };

export function faqPageSchema(items: FAQItem[]) {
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

export type Crumb = { name: string; path: string };

/** BreadcrumbList for an inner page. Pass the trail after Home, e.g.
 *  [{ name: "Products", path: "/products" }, { name: "Anril", path: "/products/anril" }]. */
export function breadcrumbSchema(trail: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };
}

/** Renders any schema object as a JSON-LD script tag. `<` is escaped so text
 *  content can never close the script element early. */
export function jsonLd(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

export { SITE_URL };
