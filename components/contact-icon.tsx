type ContactIconName = "email" | "location" | "web";

export function ContactIcon({ name }: { name: ContactIconName }) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    "aria-hidden": true,
    focusable: false,
    className: "h-6 w-6",
  };

  return (
    <svg viewBox="0 0 24 24" {...shared}>
      {name === "email" ? <path d="M3 5h18v14H3zM3 6l9 7 9-7" /> : null}
      {name === "location" ? (
        <>
          <path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ) : null}
      {name === "web" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 9h17M3.5 15h17M12 3c2.5 2.4 3.8 5.4 3.8 9S14.5 18.6 12 21c-2.5-2.4-3.8-5.4-3.8-9S9.5 5.4 12 3Z" />
        </>
      ) : null}
    </svg>
  );
}
