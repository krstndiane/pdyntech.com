/**
 * Contract between the contact form (feat/pages) and POST /api/contact
 * (feat/backend). Owner: lead only — both sides import, neither edits.
 * Change requests go to the lead.
 */

export const CONTACT_ENDPOINT = "/api/contact";

/** Field limits. The zod schema and the form's maxLength must match these. */
export const CONTACT_LIMITS = {
  name: { min: 1, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
} as const;

/** Request body, sent as JSON (Content-Type: application/json). */
export type ContactRequest = {
  name: string;
  email: string;
  message: string;
  /**
   * Honeypot. Rendered as a visually hidden input named "company" with
   * tabIndex={-1} and autoComplete="off". Real users leave it empty.
   */
  company?: string;
};

export type ContactField = "name" | "email" | "message";

/**
 * Response body.
 * 200 → { ok: true }               (also returned for honeypot hits, silently)
 * 400 → { ok: false, error, fieldErrors? }
 * 429 → { ok: false, error }       (rate limited)
 * 500 → { ok: false, error }       (send failed)
 */
export type ContactResponse =
  | { ok: true }
  | {
      ok: false;
      error: string;
      fieldErrors?: Partial<Record<ContactField, string>>;
    };
