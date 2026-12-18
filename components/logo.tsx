import Image from "next/image";
import { site } from "@/content/site";

export function LogoMark({ size }: { size: number }) {
  return (
    <Image src="/brand/pdyn-mark.png" alt="" width={size} height={size} sizes={`${size}px`} className="shrink-0" />
  );
}

export function Wordmark() {
  return (
    <Image src="/brand/pdyn-wordmark-pdyn-white.png" alt={site.shortName} width={1310} height={306}
      sizes="86px" className="h-5 w-auto" />
  );
}

export function LogoLockup() {
  return (
    <div data-lockup data-beat className="relative flex flex-col items-center gap-6">
      <span data-tile className="block size-[min(32vw,144px)] sm:size-44 lg:size-[min(16vw,220px)]">
        <Image data-pdyn-hero-mark data-beat src="/brand/pdyn-mark.png" alt="" width={600} height={600}
          preload sizes="(min-width: 1024px) min(16vw, 220px), (min-width: 640px) 176px, min(32vw, 144px)"
          className="pointer-events-none relative z-60 size-full origin-top-left rounded-mark shadow-lift" />
      </span>
      <Image data-beat src="/brand/pdyn-wordmark-white.png" alt={site.name} width={1310} height={440}
        sizes="(min-width: 1024px) min(22vw, 300px), (min-width: 640px) 272px, min(52vw, 224px)"
        className="h-auto w-[min(52vw,224px)] sm:w-68 lg:w-[min(22vw,300px)]" />
    </div>
  );
}
