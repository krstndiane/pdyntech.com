import type { Metadata } from "next";
import { site } from "@/content/site";

// STUB — owned by feat/backend (Grok), who fills in OG/Twitter/icons etc.
// Keep these two export signatures stable: app/layout.tsx and every page use them.

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.sub,
};

export type PageMetaInput = {
  title: string;
  description?: string;
  /** Route path, e.g. "/projects". */
  path: string;
};

export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  return {
    title,
    description: description ?? site.sub,
    alternates: { canonical: path },
  };
}
