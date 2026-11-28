import { z } from "zod";

export const auditTraffic = ["Under 1,000", "1,000–10,000", "10,000–50,000", "50,000–100,000", "100,000+", "I don't know"] as const;
export const auditRevenue = ["Under $5k", "$5k–$10k", "$10k–$50k", "$50k–$100k", "$100k+", "Prefer not to say"] as const;
export const auditFocus = ["Conversion rate", "Store design / UX", "Product pages", "Mobile experience", "Site speed", "Landing pages", "Retention", "Customer journey", "Shopify development", "I'm not sure"] as const;
const optionalChoice = (options: readonly string[]) => z.string().refine(value => !value || options.includes(value), "Choose a valid option.");
export const auditSchema = z.object({
  name: z.string().trim().min(1, "Enter your full name.").max(100, "Keep your name under 100 characters."),
  email: z.string().trim().email("Enter a valid email address.").max(255),
  phone: z.string().trim().max(40).refine(value => !value || (/^[+\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7 && value.replace(/\D/g, "").length <= 15), "Enter a valid phone number with country code."),
  shopify_url: z.string().trim().max(2048).refine(value => {
    try {
      const url = new URL(value);
      return ["http:", "https:"].includes(url.protocol) && url.hostname.includes(".") && !url.username && !url.password && !["localhost", "127.0.0.1"].includes(url.hostname);
    } catch { return false; }
  }, "Enter your full Shopify store URL, including https://. Custom domains are welcome."),
  brand_name: z.string().trim().min(1, "Enter your brand name.").max(150),
  sells: z.string().trim().min(1, "Tell us what you sell.").max(3000),
  traffic: optionalChoice(auditTraffic),
  revenue: optionalChoice(auditRevenue),
  help_with: z.array(z.enum(auditFocus)).max(auditFocus.length).refine(values => new Set(values).size === values.length, "Select each area only once."),
  biggest_problem: z.string().trim().max(3000),
  valuable_outcome: z.string().trim().max(3000),
  consent: z.literal(true, { error: "Agree to be contacted about your audit before submitting." }),
});
export type AuditDraft = Omit<z.infer<typeof auditSchema>, "consent">;
export const emptyAudit: AuditDraft = { name: "", email: "", phone: "", shopify_url: "", brand_name: "", sells: "", traffic: "", revenue: "", help_with: [], biggest_problem: "", valuable_outcome: "" };
export const auditSubmissionSchema = auditSchema.extend({ id: z.uuid() });
export const auditReviewAreas = [
  { title: "UX & NAVIGATION", description: "Is the store easy to understand and navigate?" },
  { title: "PRODUCT EXPERIENCE", description: "Are product pages doing enough to build confidence and drive action?" },
  { title: "CONVERSION", description: "Where might customers be dropping off before purchasing?" },
  { title: "MOBILE", description: "How does the experience perform on the device most shoppers use?" },
  { title: "PERFORMANCE", description: "Are speed and technical friction getting in the way?" },
  { title: "CUSTOMER JOURNEY", description: "Does the experience move customers naturally from discovery to purchase?" },
] as const;