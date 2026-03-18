import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name is too long."),
  email: z.string().trim().email("Please provide a valid email."),
  message: z
    .string()
    .trim()
    .min(15, "Message should be at least 15 characters.")
    .max(2000, "Message is too long.")
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
