"use client";

import { submitNative } from "@/app/contact-action";
import { useActionState, useState, type FormEvent } from "react";
import { pages, site } from "@/content/site";
import {
  CONTACT_ENDPOINT,
  CONTACT_LIMITS,
  type ContactField,
  type ContactRequest,
  type ContactResponse,
} from "@/lib/contact-contract";

type FormState =
  | { status: "idle" | "submitting" | "success" }
  | {
      status: "error";
      error: string;
      fieldErrors?: Partial<Record<ContactField, string>>;
      /** Delivery failed: a mailto link carrying what they wrote. */
      mailto?: string;
    };

/** So a message is never lost when the server can't send it. */
function mailtoFor({ name, email, message }: ContactRequest) {
  const subject = encodeURIComponent(`New message from ${name}`);
  const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
  return `mailto:${site.email}?subject=${subject}&body=${body}`;
}

const fallbackError = "We couldn't send your message. Please try again.";
const fields = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "message", label: "Message" },
] as const;

export function ContactForm() {
  const [native, action] = useActionState(submitNative, null, "/#contact");
  const [state, setState] = useState<FormState>(() => {
    if (!native) return { status: "idle" };
    return native.ok ? { status: "success" } : { status: "error", ...native };
  });
  const pending = state.status === "submitting";

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const payload: ContactRequest = {
      name: String(values.get("name") ?? ""),
      email: String(values.get("email") ?? ""),
      message: String(values.get("message") ?? ""),
      company: String(values.get("company") ?? ""),
    };

    setState({ status: "submitting" });
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result: ContactResponse = await response.json();
      if (!response.ok || result.ok !== true) {
        setState({
          status: "error",
          error: !result.ok && result.error ? result.error : fallbackError,
          fieldErrors: result.ok ? undefined : result.fieldErrors,
          mailto: response.status >= 429 ? mailtoFor(payload) : undefined,
        });
        return;
      }

      form.reset();
      setState({ status: "success" });
    } catch {
      setState({ status: "error", error: fallbackError, mailto: mailtoFor(payload) });
    }
  }

  function clearFeedback(field: ContactField) {
    if (state.status === "success") setState({ status: "idle" });
    if (state.status === "error") {
      const remaining = { ...state.fieldErrors };
      delete remaining[field];
      setState(Object.keys(remaining).length ? { ...state, fieldErrors: remaining } : { status: "idle" });
    }
  }

  const [messageLength, setMessageLength] = useState(0);
  const copy = pages.contact;

  if (state.status === "success") {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-panel border border-line bg-surface p-6 sm:p-8" aria-live="polite">
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-full border border-accent/60 text-accent">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="square">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="mt-6 font-display text-2xl font-bold sm:text-3xl">{copy.success}</p>
        <button
          type="button"
          onClick={() => {
            setMessageLength(0);
            setState({ status: "idle" });
          }}
          className="mt-6 inline-flex items-center gap-2 rounded-button border border-fg px-5 py-2.5 font-semibold text-fg transition-colors hover:bg-fg/10"
        >
          {copy.sendAnother} <span aria-hidden="true">→</span>
        </button>
      </div>
    );
  }

  return (
    <form
      action={action}
      onSubmit={submitForm}
      className="flex h-full flex-col rounded-panel border border-line bg-surface p-5 sm:p-7"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </div>

      <h3 className="font-display text-xl font-bold sm:text-2xl">{copy.formTitle}</h3>
      <p className="mt-1.5 text-sm text-muted sm:text-base">{copy.formNote}</p>

      <div className="mt-6 grid flex-1 gap-4 sm:grid-cols-2">
        {fields.map(({ key, label }) => {
          const error = state.status === "error" && state.fieldErrors?.[key];
          const limits = CONTACT_LIMITS[key];
          const props = {
            id: key,
            name: key,
            required: true,
            readOnly: pending,
            minLength: "min" in limits ? limits.min : undefined,
            maxLength: limits.max,
            "aria-invalid": Boolean(error),
            "aria-describedby": [error ? `${key}-error` : "", key === "message" ? "message-count" : ""].filter(Boolean).join(" ") || undefined,
            onChange: (e: { currentTarget: { value: string } }) => {
              if (key === "message") setMessageLength(e.currentTarget.value.length);
              clearFeedback(key);
            },
            className: `block w-full rounded-input border bg-bg px-4 py-3 text-base text-fg placeholder:text-subtle transition-[border-color,box-shadow] duration-200 outline-none focus:border-accent focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--pdyn-accent)_25%,transparent)] ${error ? "border-accent" : "border-line hover:border-line-strong"}`,
          };

          return (
            <div key={key} className={key === "message" ? "flex flex-col sm:col-span-2" : undefined}>
              <span className="mb-2 flex items-baseline justify-between gap-3">
                <label htmlFor={key} className="font-mono text-xs tracking-[0.16em] text-muted uppercase">{label}</label>
                {key === "message" ? (
                  <span id="message-count" className="font-mono text-[11px] text-subtle tabular-nums">
                    {messageLength.toLocaleString()} / {limits.max.toLocaleString()}
                  </span>
                ) : null}
              </span>
              {key === "message" ? (
                <textarea {...props} rows={5} placeholder="What are you building, and where are you stuck?"
                  className={`${props.className} min-h-36 flex-1 resize-y leading-relaxed`} />
              ) : (
                <input {...props} type={key === "email" ? "email" : "text"} autoComplete={key}
                  placeholder={key === "email" ? "you@example.com" : "Your name"} />
              )}
              {error && <p id={`${key}-error`} className="mt-2 text-sm text-accent">{error}</p>}
            </div>
          );
        })}
      </div>

      <div aria-live="polite" aria-atomic="true">
        {pending && <span className="sr-only">Sending…</span>}
        {state.status === "error" && (
          <p className="mt-4 text-sm text-accent">
            {state.error}{" "}
            {state.mailto && (
              <a href={state.mailto} className="text-fg underline underline-offset-4 hover:text-accent">Send it by email instead</a>
            )}
          </p>
        )}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="group mt-5 flex min-h-13 w-full items-center justify-center gap-2 rounded-button bg-accent px-6 py-3 text-base font-semibold text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-wait motion-reduce:transition-none"
      >
        {pending ? "Sending…" : copy.submit}
        {!pending && <span aria-hidden="true" className="transition-transform duration-300 ease-pdyn group-hover:translate-x-1">→</span>}
      </button>
    </form>
  );
}
