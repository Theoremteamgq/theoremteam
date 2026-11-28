import { z } from "zod";

export const services = ["Shopify Store Build", "Shopify Redesign", "Landing Page", "CRO", "Retention", "AI Ecommerce", "Shopify App Development", "Store Performance", "Other"] as const;
export const revenues = ["Pre-launch", "Under $5K", "$5K–$25K", "$25K–$100K", "$100K–$500K", "$500K+"] as const;
export const trafficRanges = ["Under 5K", "5K–25K", "25K–100K", "100K–500K", "500K+"] as const;
export const budgets = ["Under $1K", "$1K–$2.5K", "$2.5K–$5K", "$5K–$10K", "$10K+", "Not sure yet"] as const;
export const timelines = ["Immediately", "Within 2 weeks", "This month", "Next month", "Just exploring"] as const;
export const consultationSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100),
  email: z.email("Enter a valid email address.").max(255),
  company: z.string().trim().min(1, "Enter your brand or company name.").max(150),
  website: z.string().trim().max(2048).refine(value => { try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) && url.hostname.includes("."); } catch { return false; } }, "Enter a full website URL, including https://."),
  service: z.enum(services, { error: "Choose what you need help with." }),
  challenge: z.string().trim().min(1, "Tell us about your biggest challenge.").max(3000),
  revenue: z.enum(revenues, { error: "Choose your monthly revenue range." }),
  traffic: z.enum(trafficRanges, { error: "Choose your monthly traffic range." }),
  budget: z.enum(budgets, { error: "Choose your project budget." }),
  timeline: z.enum(timelines, { error: "Choose when you want to start." }),
  notes: z.string().trim().max(3000),
});
export type ConsultationField = keyof z.infer<typeof consultationSchema>;
export type ConsultationDraft = Record<ConsultationField, string>;
type Question = { key: ConsultationField; label: string; kind: "text" | "email" | "url" | "textarea" | "options"; options?: readonly string[]; optional?: boolean; };
export const questions: Question[] = [
  { key: "name", label: "What's your name?", kind: "text" },
  { key: "email", label: "What's your email?", kind: "email" },
  { key: "company", label: "What's your brand / company name?", kind: "text" },
  { key: "website", label: "What's your website or Shopify store URL?", kind: "url" },
  { key: "service", label: "What do you need help with?", kind: "options", options: services },
  { key: "challenge", label: "What's the biggest challenge you're trying to solve?", kind: "textarea" },
  { key: "revenue", label: "What's your approximate monthly revenue?", kind: "options", options: revenues },
  { key: "traffic", label: "What's your approximate monthly traffic?", kind: "options", options: trafficRanges },
  { key: "budget", label: "What's your expected project budget?", kind: "options", options: budgets },
  { key: "timeline", label: "When are you looking to start?", kind: "options", options: timelines },
  { key: "notes", label: "Anything else we should know?", kind: "textarea", optional: true },
];
export const emptyConsultation: ConsultationDraft = { name: "", email: "", company: "", website: "", service: "", challenge: "", revenue: "", traffic: "", budget: "", timeline: "", notes: "" };
export const consultationSteps = [questions.slice(0, 4), questions.slice(4)] as const;
export const meetingUrl = "https://meetings-eu1.hubspot.com/theorem";