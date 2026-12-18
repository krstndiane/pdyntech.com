/**
 * Site-wide copy and facts — single source of truth.
 * Owner: lead only. Other agents import from here; never edit.
 * Copy source: docs/BRAND.md §1, §6, the mockups in docs/reference/, and
 * Dia's notes in docs/reference/dia-notes-2026-12-18/ (single-page site, no team, vision & mission).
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
  facebookLabel: "PDYN Technologies on Facebook",
  github: "https://github.com/krstndiane",
  founder: {
    name: "Dia Aviles",
    role: "Founder & CEO",
    descriptors: ["Writer", "Public Servant", "IT Student"],
    affiliation: "PUP Sta. Mesa",
  } satisfies Person,
  /** Dia's own Facebook profile (the founder), linked from the footer. */
  founderFacebook: "https://www.facebook.com/diadonquixote",
  footer: {
    copyright: "© 2026 PDYN Technologies. All rights reserved.",
    facebookLabel: "Dia Aviles on Facebook",
  },
  /** Single-page site: every nav item is an anchor on "/". `id` matches the section element id. */
  nav: [
    { label: "Projects", href: "/#projects", id: "projects" },
    { label: "Recognition", href: "/#recognition", id: "recognition" },
    { label: "About", href: "/#about", id: "about" },
    { label: "Contact", href: "/#contact", id: "contact" },
  ] satisfies (NavItem & { id: string })[],
  cta: { label: "Get in touch", href: "/#contact" } satisfies NavItem,
} as const;

/** Per-page copy, exactly as in the mockups. */
export const pages = {
  home: {
    eyebrow: "PADAYON TECH",
    headline: { lead: "Making bad situations into", accent: "profitable solutions." },
    sub: site.sub,
    primary: { label: "Explore projects", href: "/#projects" },
    secondary: { label: "Explore PDYN Tech", href: site.facebook, external: true },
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
    studentLed: { label: "STUDENT-LED", body: site.positioning },
    /** Second beat of the About section. Layout: docs/reference/dia-notes-2026-12-18/4-vision-mission.png */
    visionMission: {
      eyebrow: "PDYN TECHNOLOGIES",
      title: "Vision & Mission",
      vision: {
        label: "VISION",
        statement: {
          lead: "A future where technology helps every Filipino turn hard situations into",
          accent: "real opportunities.",
        },
      },
      mission: {
        label: "MISSION",
        body: "To build practical, purposeful technology that solves real problems for people and communities, making bad situations into profitable solutions.",
      },
    },
  },
  contact: {
    eyebrow: "CONTACT",
    headline: { lead: "Let's build the", accent: "next solution." },
    sub: "Tell us about the problem. We'll keep going from there.",
    channels: [
      { label: "EMAIL", value: site.email, href: `mailto:${site.email}`, icon: "mail" },
      { label: "LOCATION", value: site.location, icon: "pin" },
      { label: "FACEBOOK", value: site.facebookLabel, href: site.facebook, external: true, icon: "facebook" },
    ],
    submit: "Send message",
    success: "Message sent. We'll get back to you soon.",
  },
} as const satisfies Record<string, PageCopy>;
