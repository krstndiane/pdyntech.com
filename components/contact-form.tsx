"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_ENDPOINT, CONTACT_LIMITS, type ContactField, type ContactRequest, type ContactResponse } from "@/lib/contact-contract";
import { pages } from "@/content/site";

const fallbackError = "We couldn't send your message. Please try again.";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ContactField, string>>>({});
  const { name, email, message } = CONTACT_LIMITS;

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const payload: ContactRequest = {
      name: String(values.get("name") ?? ""),
      email: String(values.get("email") ?? ""),
      message: String(values.get("message") ?? ""),
      company: String(values.get("company") ?? ""),
    };

    setStatus("submitting");
    setError(null);
    setFieldErrors({});

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      let result: ContactResponse | null = null;
      try {
        result = (await response.json()) as ContactResponse;
      } catch {
        result = null;
      }

      if (!response.ok || !result?.ok) {
        if (result && !result.ok) setFieldErrors(result.fieldErrors ?? {});
        setError(result && !result.ok ? result.error : fallbackError);
        setStatus("idle");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setError(fallbackError);
      setStatus("idle");
    }
  }

  function clearMessages() {
    setStatus("idle");
    setError(null);
    setFieldErrors({});
  }

  const fieldClass = "mt-2 w-full rounded-input border border-line bg-surface px-4 py-3 text-base text-fg placeholder:text-subtle focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40";

  return (
    <form
      onSubmit={submitForm}
      onChange={clearMessages}
      className="rounded-card border border-line bg-surface p-5 md:p-6"
      noValidate={false}
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="sr-only">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Name"
            required
            minLength={name.min}
            maxLength={name.max}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            className={fieldClass}
          />
          {fieldErrors.name ? <p id="name-error" className="mt-2 text-sm text-accent">{fieldErrors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="email" className="sr-only">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Email"
            required
            maxLength={email.max}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={fieldClass}
          />
          {fieldErrors.email ? <p id="email-error" className="mt-2 text-sm text-accent">{fieldErrors.email}</p> : null}
        </div>

        <div>
          <label htmlFor="message" className="sr-only">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Message"
            required
            minLength={message.min}
            maxLength={message.max}
            rows={5}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? "message-error" : undefined}
            className={`${fieldClass} resize-y`}
          />
          {fieldErrors.message ? <p id="message-error" className="mt-2 text-sm text-accent">{fieldErrors.message}</p> : null}
        </div>
      </div>

      {error ? <p role="alert" className="mt-4 text-sm text-accent">{error}</p> : null}
      {status === "success" ? (
        <p role="status" aria-live="polite" className="mt-4 text-sm text-fg">{pages.contact.success}</p>
      ) : null}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-5 flex min-h-12 w-full items-center justify-center rounded-button bg-accent px-6 py-3 font-sans text-base font-semibold text-on-accent transition-colors hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70 motion-reduce:transition-none"
      >
        {status === "submitting" ? "Sending…" : pages.contact.submit}
      </button>
    </form>
  );
}
