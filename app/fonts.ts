import { Inter, JetBrains_Mono, Unbounded } from "next/font/google";

/** Wide, bold, geometric display face for headlines. */
export const display = Unbounded({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-unbounded",
  display: "swap",
});

/** Clean sans for body copy. */
export const sans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/** Monospace for small eyebrow labels ("— PROJECTS"). */
export const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`;
