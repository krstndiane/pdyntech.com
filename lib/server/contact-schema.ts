import "server-only";
import { z } from "zod";
import { CONTACT_LIMITS, type ContactField } from "@/lib/contact-contract";

const { name, email, message } = CONTACT_LIMITS;

export const contactSchema = z.object({
  name: z
    .string("Enter your name.")
    // The name goes into the email subject, so keep it to one clean line.
    .transform((value) => value.replace(/[\s\p{Cc}]+/gu, " ").trim())
    .pipe(
      z
        .string()
        .min(name.min, "Enter your name.")
        .max(name.max, `Keep your name under ${name.max} characters.`),
    ),
  email: z
    .string("Enter your email address.")
    .trim()
    .min(1, "Enter your email address.")
    .max(email.max, `Keep your email under ${email.max} characters.`)
    .pipe(z.email("Enter a valid email address.")),
  message: z
    .string("Enter a message.")
    // Some browsers send CRLF, which would count each line break twice.
    .transform((value) => value.replace(/\r\n?/g, "\n").trim())
    .pipe(
      z
        .string()
        .min(message.min, `Write at least ${message.min} characters.`)
        .max(message.max, `Keep your message under ${message.max} characters.`),
    ),
});

export type ContactMessage = z.infer<typeof contactSchema>;

/** First error for each invalid field, in the contract's shape. */
export function toFieldErrors(
  error: z.ZodError<ContactMessage>,
): Partial<Record<ContactField, string>> {
  const { fieldErrors } = z.flattenError(error);
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([field, messages]) => [field, messages[0]]),
  );
}
