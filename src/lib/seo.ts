import type { Metadata } from "next";
import { languages, siteConfig } from "@/lib/constants";

export const siteName = "Kunal Singh";
export const defaultTitle = `${siteConfig.name}, AI Engineer at Technocratiq Digital`;
export const defaultDescription =
  "AI engineer at Technocratiq Digital in Delhi. I connect the company's tools and data to large language models, and built its internal operations platform.";

// Explicit because a route that sets its own `openGraph` drops the
// file-based image from app/opengraph-image.tsx.
export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Kunal Singh, AI Engineer: LLM tooling and full-stack automation",
};

export function absoluteUrl(path = "") {
  if (/^https?:\/\//.test(path)) return path;
  return `${siteConfig.url}${path}`;
}

/**
 * Metadata for a single route. Child `openGraph`/`twitter` objects replace the
 * parent's rather than merging, so the shared fields are repeated here.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    // `absolute` because a nested layout's plain-string title stops the root
    // template from reaching its children (e.g. /blog -> /blog/[slug]).
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_US",
      siteName,
      url: path,
      title: fullTitle,
      description,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [defaultOgImage.url],
    },
  };
}

export const personJsonLd = {
  "@type": "Person",
  "@id": `${siteConfig.url}/#person`,
  name: siteConfig.name,
  url: siteConfig.url,
  jobTitle: "AI Engineer",
  description: siteConfig.bio,
  disambiguatingDescription:
    "AI engineer at Technocratiq Digital, Delhi; B.Tech in Computer Science, Gautam Buddha University; GitHub user 72897.",
  worksFor: {
    "@type": "Organization",
    "@id": "https://technocratiq.com/#organization",
    name: "Technocratiq Digital Pvt. Ltd.",
    alternateName: "TIQ Digital",
    url: "https://technocratiq.com",
  },
  email: `mailto:${siteConfig.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Greater Noida",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Gautam Buddha University",
  },
  knowsAbout: [
    "Python",
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "REST APIs",
    "Workflow automation",
    "n8n",
    "Model Context Protocol",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "LangChain",
    "MongoDB",
  ],
  knowsLanguage: languages.map((language) => language.name),
  sameAs: [
    siteConfig.links.github,
    siteConfig.links.linkedin,
    siteConfig.links.leetcode,
  ],
};

export const profilePageJsonLd = {
  "@type": "ProfilePage",
  "@id": `${siteConfig.url}/#profile`,
  url: siteConfig.url,
  name: defaultTitle,
  inLanguage: "en",
  isPartOf: { "@id": `${siteConfig.url}/#website` },
  mainEntity: { "@id": `${siteConfig.url}/#person` },
};

export const websiteJsonLd = {
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteName,
  alternateName: ["Kunal Singh Portfolio", "kunaltechie.me"],
  inLanguage: "en",
  publisher: { "@id": `${siteConfig.url}/#person` },
};

/** Breadcrumb trail for a page; `trail` runs from the section down to the page. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path === "/" ? "" : item.path),
    })),
  };
}

/** Trims text to a meta-description length at a word boundary. */
export function clipDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

/** Serialize JSON-LD for a <script> tag, escaping `<` so content can't close it. */
export function jsonLdScript(data: object) {
  return JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
    /</g,
    "\\u003c"
  );
}
