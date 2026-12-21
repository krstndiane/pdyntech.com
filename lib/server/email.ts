import "server-only";
import { Resend } from "resend";
import { site } from "@/content/site";
import type { ContactMessage } from "./contact-schema";

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => htmlEntities[char]);
}

/**
 * Resend's shared sender. Works with no domain setup, but only delivers to the
 * address that owns the Resend account, so sign up with site.email.
 */
const DEFAULT_FROM = "PDYN Website <onboarding@resend.dev>";

/** Throws if email isn't configured or Resend rejects the message. */
export async function sendContactEmail({ name, email, message }: ContactMessage): Promise<void> {
  // Read at request time so the build needs no secrets.
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!apiKey) throw new Error("RESEND_API_KEY must be set");

  const { error } = await new Resend(apiKey).emails.send(
    {
      from,
      to,
      replyTo: email,
      subject: `New message from ${name} via ${site.web}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
      html: [
        `<p><strong>Name:</strong> ${escapeHtml(name)}<br>`,
        `<strong>Email:</strong> ${escapeHtml(email)}</p>`,
        `<p style="white-space: pre-wrap">${escapeHtml(message)}</p>`,
      ].join("\n"),
    },
    // Don't leave the form waiting on a stalled request.
    { signal: AbortSignal.timeout(10_000) },
  );

  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}
