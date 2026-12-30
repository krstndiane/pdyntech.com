import Image from "next/image";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { site } from "@/content/site";

const MARK = "/brand/pdyn-mark.png";
const WORDMARK = "/brand/pdyn-wordmark-white.png";
const SHORT_WORDMARK = "/brand/pdyn-wordmark-pdyn-white.png";

// Brings an original logo file to life without redrawing it: a halo breathes
// behind it and a soft silver band of light sweeps across, cut to the logo's own
// shape. Styles are in globals.css (.pdyn-alive); still under reduced motion.
function Alive({ src, className = "", children, ...rest }: { src: string; children: ReactNode } & ComponentProps<"span">) {
  return (
    <span {...rest} className={`pdyn-alive ${className}`} style={{ "--logo": `url(${src})` } as CSSProperties}>
      {children}
      <span aria-hidden="true" className="pdyn-sheen" />
    </span>
  );
}

export function LogoMark({ size }: { size: number }) {
  return (
    <Alive src={MARK} className="shrink-0">
      <Image src={MARK} alt="" width={size} height={size} sizes={`${size}px`} />
    </Alive>
  );
}

/** "PDYN" alone, for the nav. */
export function Wordmark() {
  return (
    <Alive src={SHORT_WORDMARK} data-wordmark className="shrink-0">
      <Image src={SHORT_WORDMARK} alt={site.shortName} width={1310} height={306} sizes="86px" className="h-5 w-auto" />
    </Alive>
  );
}

/** "PDYN / TECHNOLOGIES". `className` sizes the image. */
export function FullWordmark({ alt = site.name, sizes, className }: { alt?: string; sizes: string; className: string }) {
  return (
    <Alive src={WORDMARK} data-beat data-wordmark>
      <Image src={WORDMARK} alt={alt} width={1310} height={440} sizes={sizes} className={className} />
    </Alive>
  );
}

export function LogoLockup() {
  return (
    <div data-lockup data-beat className="relative flex flex-col items-center gap-6">
      <span data-tile className="block size-[min(32vw,144px)] sm:size-44 lg:size-[min(16vw,220px)]">
        <Alive src={MARK} data-pdyn-hero-mark data-beat className="pointer-events-none z-60 size-full origin-top-left">
          <Image src={MARK} alt="" width={600} height={600}
            preload sizes="(min-width: 1024px) min(16vw, 220px), (min-width: 640px) 176px, min(32vw, 144px)"
            className="size-full rounded-mark shadow-lift" />
        </Alive>
      </span>
      <FullWordmark sizes="(min-width: 1024px) min(22vw, 300px), (min-width: 640px) 272px, min(52vw, 224px)"
        className="h-auto w-[min(52vw,224px)] sm:w-68 lg:w-[min(22vw,300px)]" />
    </div>
  );
}
