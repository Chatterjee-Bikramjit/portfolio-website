import { z } from "zod";

/** International phone: optional leading +, digits with spaces/dashes/dots/parentheses, 7–15 digits (E.164 range). */
const phoneSchema = z
  .string()
  .trim()
  .max(30)
  .refine((v) => v === "" || (/^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, "").length >= 7 && v.replace(/\D/g, "").length <= 15), {
    error: "Enter a valid phone number, including country code (e.g. +91 98765 43210).",
  });

export const contactSchema = z.object({
  name: z.string().trim().min(2, { error: "Please enter your full name." }).max(100, { error: "Name is too long." }),
  email: z.string().trim().min(1, { error: "Please enter your email address." }).pipe(z.email({ error: "Enter a valid email address (e.g. name@company.com)." })),
  phone: phoneSchema,
  message: z
    .string()
    .trim()
    .min(10, { error: "Please write a message of at least 10 characters." })
    .max(5000, { error: "Message is too long (5,000 characters max)." }),
  /** Honeypot — must stay empty. Hidden from people, often filled by bots. */
  company: z.string().max(500).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
