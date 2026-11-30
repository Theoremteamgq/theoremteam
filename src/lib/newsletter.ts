import { z } from "zod";
export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address.").max(255),
  source: z.enum(["blog-hero", "blog-section", "footer"]),
});
export const NEWSLETTER_ERROR = "Something went wrong. Please try again.";
