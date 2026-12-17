import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";

// Keep the signatures of rootMetadata and pageMetadata stable: app/layout.tsx
// and every page use them. Icons come from app/icon.svg and app/apple-icon.png,
// which Next.js links automatically.

const defaultTitle = `${site.name} — ${site.tagline}`;

/** Shared with app/opengraph-image.tsx, which renders this image. */
export const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  type: "image/png",
  alt: defaultTitle,
};

// Next.js merges metadata shallowly: a page that sets `openGraph` replaces the
// layout's whole object, image included. So every page gets the full set.
function socialMetadata(title: string, description: string, path: string) {
  return {
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_PH",
      url: path,
      title,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: ogImage.url, alt: ogImage.alt }],
    },
  } satisfies Metadata;
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: defaultTitle,
    template: `%s · ${site.name}`,
  },
  description: site.sub,
  applicationName: site.name,
  ...socialMetadata(defaultTitle, site.sub, "/"),
};

/** For `export const viewport = rootViewport` in app/layout.tsx. */
export const rootViewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export type PageMetaInput = {
  title: string;
  description?: string;
  /** Route path, e.g. "/projects". */
  path: string;
};

export function pageMetadata({ title, description = site.sub, path }: PageMetaInput): Metadata {
  // The layout's title template doesn't reach app/page.tsx (same segment), so
  // Home spells out its full title.
  const isHome = path === "/";
  const fullTitle = isHome ? `${site.name} — ${title}` : `${title} · ${site.name}`;

  return {
    title: isHome ? { absolute: fullTitle } : title,
    description,
    alternates: { canonical: path },
    ...socialMetadata(fullTitle, description, path),
  };
}

/**
 * schema.org Organization, for a page to render as
 * `<script type="application/ld+json">`. Escapes "<" so the string is safe
 * inside a script tag.
 */
export function organizationJsonLd(): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.aka,
    url: site.url,
    logo: `${site.url}/brand/pdyn-mark.png`,
    description: site.positioning,
    email: site.email,
    founder: { "@type": "Person", name: site.founder.name, jobTitle: site.founder.role },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pasig City",
      addressCountry: "PH",
    },
    sameAs: [site.facebook],
  }).replace(/</g, "\\u003c");
}
