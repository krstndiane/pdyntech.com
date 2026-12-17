/**
 * Site-wide copy and facts — single source of truth.
 * Owner: lead only. Other agents import from here; never edit.
 * Copy source: docs/BRAND.md §1, §6 and the mockups in docs/reference/.
 */

import { featuredProject } from "./projects";

export type Person = {
  name: string;
  role?: string;
  /** Short descriptors, rendered joined with " · ". */
  descriptors?: string[];
  affiliation?: string;
};

export type NavItem = { label: string; href: string; external?: boolean };

/** Headline split so the payoff phrase can render in orange. */
export type Headline = { lead: string; accent: string };

/** Every page has an eyebrow and a split headline; extra fields vary by page. */
export type PageCopy = { eyebrow: string; headline: Headline; [key: string]: unknown };

export const site = {
  name: "PDYN Technologies",
  shortName: "PDYN",
  /** Also known as. "Padayon" (Visayan) = keep going. */
  aka: "Padayon Tech",
  url: "https://pdyntech.com",
  web: "pdyntech.com",
  tagline: "Making bad situations into profitable solutions.",
  sub: "Community-centered software engineering from Pasig, Philippines.",
  positioning: "A student-led tech venture from PUP Sta. Mesa, building community-centered software.",
  email: "pdyntechnology@gmail.com",
  location: "Pasig City, Philippines",
  facebook: "https://web.facebook.com/profile.php?id=61595269470373",
  github: "https://github.com/krstndiane",
  founder: {
    name: "Dia Aviles",
    role: "Founder & CEO",
    descriptors: ["Writer", "Public Servant", "IT Student"],
    affiliation: "PUP Sta. Mesa",
  } satisfies Person,
  team: [{ name: "Helena Herrero" }, { name: "Ethan Baltazar" }] satisfies Person[],
  footer: {
    left: "PDYN TECHNOLOGIES",
    /** Render "Padayon." in the display face, "Keep going." in sans. */
    right: { strong: "Padayon.", rest: "Keep going." },
  },
  nav: [
    { label: "Projects", href: "/projects" },
    { label: "Recognition", href: "/recognition" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  cta: { label: "Get in touch", href: "/contact" } satisfies NavItem,
} as const;

/** Per-page copy, exactly as in the mockups. */
export const pages = {
  home: {
    eyebrow: "PADAYON TECH",
    headline: { lead: "Making bad situations into", accent: "profitable solutions." },
    sub: site.sub,
    primary: { label: "Explore projects", href: "/projects" },
    secondary: { label: "See Sailo demo", href: featuredProject.url, external: true },
  },
  projects: {
    eyebrow: "PROJECTS",
    headline: { lead: "Four products, one", accent: "way forward." },
    sub: "Built by PDYN Technologies, also known as Padayon Tech.",
  },
  recognition: {
    eyebrow: "RECOGNITION",
    headline: { lead: "Sailo takes", accent: "3rd Place." },
    cta: { label: "View Sailo demo", href: featuredProject.url, external: true },
    alsoLabel: "ALSO",
  },
  about: {
    eyebrow: "ABOUT",
    headline: { lead: "Built on one word:", accent: "Padayon." },
    sub: "Padayon means keep going.",
    blocks: [
      { label: "MISSION", body: site.tagline },
      { label: "STUDENT-LED", body: site.positioning },
      // TEAM block renders site.team joined with " · "
    ],
  },
  contact: {
    eyebrow: "CONTACT",
    headline: { lead: "Let's build the", accent: "next solution." },
    sub: "Tell us about the problem. We'll keep going from there.",
    submit: "Send message",
    success: "Message sent. We'll get back to you soon.",
  },
} as const satisfies Record<string, PageCopy>;
