/**
 * Projects and recognition — single source of truth.
 * Owner: lead only. Other agents import from here; never edit.
 */

/** Thin line icon shown top-left on project cards (BRAND.md §5). */
export type ProjectIcon = "sun" | "route" | "chat" | "sailboat";

export type Project = {
  slug: string;
  name: string;
  /** Eyebrow category label, uppercase. */
  category: string;
  /** One-line description. */
  summary: string;
  /** Bare hostname. */
  domain: string;
  /** Full URL. */
  url: string;
  /** Line icon (fallback only, e.g. for tiny sizes). Prefer `logo`. */
  icon: ProjectIcon;
  /** The product's own original app logo (Dia's file). Use this on cards and in the showcase. */
  logo: string;
  /** PDYN-style family mark (white tile, black glyph). Not used on the site yet. */
  familyMark: string;
  featured: boolean;
  /** Badge text on the featured card. */
  badge?: string;
  award?: Award;
};

export type Award = {
  /** Omitted when no placement was given (don't invent one). */
  placement?: string;
  event: string;
  detail?: string;
};

export type Recognition = {
  name: string;
  award: Award;
  note?: string;
  url?: string;
  /** Slug in `projects` if the work is a PDYN project. */
  projectSlug?: string;
};

export const projects: Project[] = [
  {
    slug: "sinag",
    name: "Sinag",
    category: "CIVIC TECH",
    summary: "Digital bulletin board where SK councils keep their records open.",
    domain: "sinag.pdyntech.com",
    url: "https://sinag.pdyntech.com",
    logo: "/brand/sinag-logo-512.png",
    familyMark: "/brand/sinag-mark.svg",
    icon: "sun",
    featured: false,
  },
  {
    slug: "segue",
    name: "Segue",
    category: "CLOUD",
    summary: "Route-aware day planner; when plans change, it suggests another way.",
    domain: "segue.pdyntech.com",
    url: "https://segue.pdyntech.com",
    logo: "/brand/segue-logo-512.png",
    familyMark: "/brand/segue-mark.svg",
    icon: "route",
    featured: false,
  },
  {
    slug: "imy",
    name: "imy",
    category: "APPLIED AI",
    summary: "Teach an app how someone writes, then chat with that style again.",
    domain: "imy.pdyntech.com",
    url: "https://imy.pdyntech.com",
    logo: "/brand/imy-logo-512.png",
    familyMark: "/brand/imy-mark.svg",
    icon: "chat",
    featured: false,
  },
  {
    slug: "sailo",
    name: "Sailo",
    category: "AGENTIC PAYMENTS",
    summary:
      "Freight advances for island shipping lines, guarded by an AI that can't overspend.",
    domain: "sailo.pdyntech.com",
    url: "https://sailo.pdyntech.com",
    logo: "/brand/sailo-logo-512.png",
    familyMark: "/brand/sailo-mark.svg",
    icon: "sailboat",
    featured: true,
    badge: "3rd Place · VELO × NOIR Finals",
    award: {
      placement: "3rd Place",
      event: "VELO x NOIR Agentic Payment Hackathon Finals",
      detail: "3rd of 15 finalists, 100+ participants",
    },
  },
];

export const featuredProject = projects.find((p) => p.featured)!;

/** Everything shown on /recognition. Sailo first, then the "ALSO" extras. */
export const recognition: Recognition[] = [
  {
    name: "Sailo",
    projectSlug: "sailo",
    award: featuredProject.award!,
  },
  {
    name: "TulongAI",
    note: "Team project",
    url: "https://zys1b.github.io/usahacakthon-system3/",
    award: {
      placement: "1st Runner-Up",
      event: "USAII Global Hackathon 2026",
      detail: "Undergraduate",
    },
  },
  {
    name: "convex",
    note: "Team project",
    award: {
      event: "OpenAI Build Week",
    },
  },
];

export const recognitionExtras = recognition.filter((r) => !r.projectSlug);
