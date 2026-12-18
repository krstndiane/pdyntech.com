// Keep the bloom near the headline even when the showcase makes the page tall.
//
// `seam` (default on) is for sections that follow another one: the glow
// fades in from the top instead of starting on a hard edge, and a faint
// hairline marks where the new section begins. Turn it off for the first
// section on a page, which sits under the nav.
export function HeroBackground({ seam = true }: { seam?: boolean }) {
  const mask = seam
    ? "linear-gradient(to bottom, transparent 0, #000 24%, #000 75%, transparent 100%)"
    : "linear-gradient(to bottom, #000 75%, transparent 100%)";
  return (
    <>
      <div
        aria-hidden="true"
        className="bg-hero pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 max-h-full [--bloom-y:95%] sm:h-72 lg:h-[48rem] lg:[--bloom-y:62%]"
        style={{
          backgroundSize: "100% 145%, 100% 100%",
          backgroundPosition: "right var(--bloom-y), left top",
          backgroundRepeat: "no-repeat",
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      {seam && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-linear-to-r from-transparent via-fg/15 to-transparent"
        />
      )}
    </>
  );
}
