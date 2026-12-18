"use client";

import { submitNative } from "@/app/contact-action";
import { useActionState, useState, type FormEvent } from "react";
import { pages } from "@/content/site";
import {
  CONTACT_ENDPOINT,
  CONTACT_LIMITS,
  type ContactField,
  type ContactRequest,
  type ContactResponse,
} from "@/lib/contact-contract";

type FormState =
  | { status: "idle" | "submitting" | "success" }
  | { status: "error"; error: string; fieldErrors?: Partial<Record<ContactField, string>> };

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
        });
        return;
      }

      form.reset();
      setState({ status: "success" });
    } catch {
      setState({ status: "error", error: fallbackError });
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

  return (
    <form
      action={action}
      onSubmit={submitForm}
      className="rounded-card border border-line bg-surface p-4 lg:p-5"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        {fields.map(({ key, label }) => {
          const error = state.status === "error" && state.fieldErrors?.[key];
          const limits = CONTACT_LIMITS[key];
          const props = {
            id: key,
            name: key,
            placeholder: label,
            required: true,
            readOnly: pending,
            minLength: "min" in limits ? limits.min : undefined,
            maxLength: limits.max,
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `${key}-error` : undefined,
            onChange: () => clearFeedback(key),
            className: "block w-full rounded-input border border-line bg-surface px-4 py-2 text-base text-fg placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/50",
          };

          return (
            <div key={key}>
              <label htmlFor={key} className="sr-only">{label}</label>
              {key === "message" ? (
                <textarea {...props} rows={4} className={`${props.className} resize-y leading-5`} />
              ) : (
                <input {...props} type={key === "email" ? "email" : "text"} autoComplete={key} />
              )}
              {error && <p id={`${key}-error`} className="mt-2 text-sm text-accent">{error}</p>}
            </div>
          );
        })}
      </div>

      <div aria-live="polite" aria-atomic="true">
        {pending && <span className="sr-only">Sending…</span>}
        {state.status === "error" && <p className="mt-3 text-sm text-accent">{state.error}</p>}
        {state.status === "success" && <p className="mt-3 text-sm">{pages.contact.success}</p>}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-3 flex min-h-12 w-full items-center justify-center rounded-button bg-accent px-6 py-3 text-base font-semibold text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-wait motion-reduce:transition-none"
      >
        {pending ? "Sending…" : pages.contact.submit}
      </button>
    </form>
  );
}
