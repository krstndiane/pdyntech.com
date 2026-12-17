import Image from "next/image";
import { site } from "@/content/site";

type LogoMarkProps = { size?: "nav" | "card" | "hero"; className?: string };

export function LogoMark({ size = "nav", className = "" }: LogoMarkProps) {
  const dimensions = {
    nav: "h-10 w-10",
    card: "size-20 sm:size-28 md:size-20 lg:size-24 xl:size-32",
    hero: "size-36 rounded-mark shadow-lift sm:size-44 lg:size-[clamp(9rem,13vw,11.5rem)]",
  }[size];

  return (
    <Image
      src="/brand/pdyn-mark.svg"
      alt=""
      width={600}
      height={600}
      loading="eager"
      className={`${dimensions} object-contain ${className}`}
    />
  );
}

export function LogoLockup({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      <LogoMark size="hero" />
      <Image
        src="/brand/pdyn-wordmark-white.png"
        alt={site.name}
        width={1290}
        height={421}
        loading="eager"
        className="mt-6 h-auto w-56 sm:w-68 lg:w-[clamp(14rem,20vw,18rem)]"
      />
    </div>
  );
}
