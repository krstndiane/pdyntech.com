type ContactIconName = "mail" | "pin" | "facebook" | "linkedin";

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
      {name === "mail" ? <path d="M3 5h18v14H3zM3 6l9 7 9-7" /> : null}
      {name === "pin" ? (
        <>
          <path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      ) : null}
      {name === "linkedin" ? (
        <>
          <path d="M4 9h3.5v11H4zM10 9h3.3v1.6c.6-1 1.8-1.9 3.6-1.9 3 0 4.1 1.9 4.1 5V20h-3.5v-5.6c0-1.5-.4-2.6-1.9-2.6s-2.1 1.1-2.1 2.6V20H10z" />
          <circle cx="5.75" cy="5.25" r="1.75" />
        </>
      ) : null}
      {name === "facebook" ? (
        <path d="M14 22V13h3l.5-3H14V8c0-1 .5-2 2-2h2V3h-3c-3 0-5 2-5 5v2H7v3h3v9" />
      ) : null}
    </svg>
  );
}
