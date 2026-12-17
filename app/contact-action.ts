"use server";

import { headers } from "next/headers";
import { site } from "@/content/site";
import { CONTACT_ENDPOINT, type ContactRequest, type ContactResponse } from "@/lib/contact-contract";
import { handleContactRequest } from "@/lib/server/contact";

// Native form posts use multipart encoding. Reuse the same size cap,
// validation, rate limiter and delivery handler as the JSON endpoint.
export async function submitNative(
  _previous: ContactResponse | null,
  form: FormData,
): Promise<ContactResponse> {
  const payload: ContactRequest = {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    message: String(form.get("message") ?? ""),
    company: String(form.get("company") ?? ""),
  };
  const incoming = await headers();
  const requestHeaders = new Headers({ "Content-Type": "application/json" });
  for (const name of ["x-forwarded-for", "x-real-ip"]) {
    const value = incoming.get(name);
    if (value) requestHeaders.set(name, value);
  }
  const response = await handleContactRequest(new Request(new URL(CONTACT_ENDPOINT, site.url), {
    method: "POST",
    headers: requestHeaders,
    body: JSON.stringify(payload),
  }));
  return response.json();
}
