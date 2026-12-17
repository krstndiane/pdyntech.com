// Keep the bloom near the headline even when the showcase makes the page tall.
export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="bg-hero pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 max-h-full mask-b-from-75% [--bloom-y:95%] sm:h-72 lg:h-[48rem] lg:[--bloom-y:62%]"
      style={{
        backgroundSize: "100% 145%, 100% 100%",
        backgroundPosition: "right var(--bloom-y), left top",
        backgroundRepeat: "no-repeat",
      }}
    />
  );
}
