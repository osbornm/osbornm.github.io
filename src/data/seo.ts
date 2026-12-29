import type { Metadata } from "next";
import { SITE_NAME, SITE_URL, defaultOgImage, profiles } from "./site";

export const person = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: SITE_NAME,
  givenName: "Matthew",
  familyName: "Osborn",
  alternateName: ["Matthew M. Osborn", "osbornm"],
  url: `${SITE_URL}/about`,
  image: defaultOgImage.url,
  jobTitle: "Co-Founder",
  worksFor: {
    "@type": "Organization",
    name: "Hyphen AI",
    url: "https://hyphen.ai",
  },
  workLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fargo",
      addressRegion: "ND",
      addressCountry: "US",
    },
  },
  sameAs: Object.values(profiles),
};

export const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: "osbornm",
  publisher: { "@id": person["@id"] },
};

type PageInfo = {
  path: string;
  title: string;
  description: string;
  profile?: boolean;
  published?: string;
  image?: { url: string; alt: string; width?: number; height?: number };
};

// Keep search and sharing metadata on the same canonical URL, including deep links.
export function pageMetadata({
  path,
  title,
  description,
  profile,
  published,
  image = defaultOgImage,
}: PageInfo): Metadata {
  const url = new URL(path, SITE_URL).href;
  const fullTitle = profile ? title : `${title} | ${SITE_NAME}`;
  const shared = { title: fullTitle, description, images: [image] };
  const openGraph: Metadata["openGraph"] = {
    ...shared,
    url,
    siteName: SITE_NAME,
    locale: "en_US",
    ...(published
      ? { type: "article", publishedTime: published, authors: [person.url] }
      : { type: profile ? "profile" : "website" }),
  };

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph,
    twitter: { ...shared, card: "summary" },
  };
}
