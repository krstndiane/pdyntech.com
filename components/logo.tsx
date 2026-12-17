import Image from "next/image";
import { site } from "@/content/site";

type LogoMarkProps = { size?: "nav" | "card" | "hero"; className?: string };

export function LogoMark({ size = "nav", className = "" }: LogoMarkProps) {
  const dimensions = {
    nav: "h-10 w-10",
    card: "h-20 w-20 md:h-24 md:w-24",
    hero: "h-36 w-36 md:h-48 md:w-48",
  }[size];

  return (
    <Image
      src="/brand/pdyn-mark.svg"
      alt=""
      width={600}
      height={600}
      priority={size === "hero"}
      className={`${dimensions} object-contain ${className}`}
    />
  );
}

export function LogoLockup({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <LogoMark size="hero" className="shadow-lift" />
      <span className="mt-5 font-display text-5xl font-extrabold tracking-[-0.075em] text-fg md:mt-7 md:text-7xl">
        {site.shortName}
      </span>
      <span className="mt-1 font-mono text-xs tracking-[0.48em] text-fg md:text-sm">
        {site.name.slice(site.shortName.length).trim().toUpperCase()}
      </span>
    </div>
  );
}
