import { z } from "zod";

export const contactReasonSchema = z.enum([
  "employment-opportunity",
  "erp-accounting-systems",
  "finance-support",
  "professional-networking",
  "other",
]);

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().toLowerCase().email("Enter a valid email"),
  organization: z.string().trim().max(160).optional().or(z.literal("")),
  reason: contactReasonSchema,
  message: z.string().trim().min(10, "Message is too short").max(4000),
  // Honeypot field — must arrive empty. See lib/security/honeypot.ts.
  website_url: z.string().max(0).optional().or(z.literal("")),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
