// Client-safe content for each automation; rendering stays pure so it can be tested.
import { renderEmail, type EmailRow } from "./layout";
import type { auditSubmissionSchema } from "@/lib/free-audit";
import type { consultationSchema } from "@/lib/consultation";
import type { z } from "zod";
import { meetingUrl } from "@/lib/consultation";

export type EmailConfig = { siteUrl: string; contactEmail: string; assetBaseUrl?: string };
export type Rendered = { subject: string; html: string };
const stamp = (d: Date) => d.toUTCString();

export function freeAuditEmails(a: z.infer<typeof auditSubmissionSchema>, cfg: EmailConfig, at: Date) {
  const customer: Rendered = { subject: "We Received Your Free Audit Request", html: renderEmail({ ...cfg, preview: "Your free audit request is in.",
    eyebrow: "FREE AUDIT REQUEST RECEIVED",
    intro: [`Hi ${a.name},`, `Thank you for requesting a free audit of ${a.brand_name}. We've received your information and store details.`],
    rows: [{ label: "Store", value: a.shopify_url }, { label: "Focus areas", value: a.help_with.join(", ") }],
    nextSteps: ["Our team will review your store and the answers you shared, then reach out by email with your audit findings.", `Questions in the meantime? Reply to this email or write to ${cfg.contactEmail}.`],
    cta: { label: "Visit Theorem Team", url: cfg.siteUrl } }) };
  const rows: EmailRow[] = [
    { label: "Name", value: a.name }, { label: "Email", value: a.email }, { label: "Phone", value: a.phone }, { label: "Store URL", value: a.shopify_url },
    { label: "Brand", value: a.brand_name }, { label: "Sells", value: a.sells }, { label: "Monthly traffic", value: a.traffic }, { label: "Monthly revenue", value: a.revenue },
    { label: "Help with", value: a.help_with.join(", ") }, { label: "Biggest problem", value: a.biggest_problem }, { label: "Valuable outcome", value: a.valuable_outcome },
    { label: "Submitted", value: stamp(at) }, { label: "Request ID", value: a.id },
  ];
  const internal: Rendered = { subject: "NEW FREE AUDIT REQUEST", html: renderEmail({ ...cfg, preview: `${a.brand_name} requested a free audit`, eyebrow: "NEW FREE AUDIT REQUEST", intro: [`${a.name} from ${a.brand_name} submitted the Free Audit form.`], rows, cta: { label: "Open store", url: a.shopify_url } }) };
  return { customer, internal };
}

export function buildWithUsEmails(c: z.infer<typeof consultationSchema> & { submission_id: string }, cfg: EmailConfig, at: Date) {
  const customer: Rendered = { subject: "We Received Your Project Details", html: renderEmail({ ...cfg, preview: "Your project details are in.",
    eyebrow: "WE RECEIVED YOUR PROJECT DETAILS",
    intro: [`Hi ${c.name},`, `Thank you for sharing your project details for ${c.company}. Your qualification form has been received.`],
    nextSteps: ["Book a call at a time that suits you so we can talk through your goals, scope and next steps.", `If you've already booked, you're all set. Questions? Write to ${cfg.contactEmail}.`],
    cta: { label: "Book your call", url: meetingUrl } }) };
  const rows: EmailRow[] = [
    { label: "Name", value: c.name }, { label: "Email", value: c.email }, { label: "Company / brand", value: c.company }, { label: "Store URL", value: c.website },
    { label: "Project type", value: c.service }, { label: "Project description", value: c.challenge }, { label: "Budget", value: c.budget }, { label: "Timeline", value: c.timeline },
    { label: "Monthly revenue", value: c.revenue }, { label: "Monthly traffic", value: c.traffic }, { label: "Notes", value: c.notes },
    { label: "Submitted", value: stamp(at) }, { label: "Submission ID", value: c.submission_id },
  ];
  const internal: Rendered = { subject: "NEW BUILD WITH US QUALIFICATION", html: renderEmail({ ...cfg, preview: `${c.company} — ${c.service}, ${c.budget}`, eyebrow: "NEW BUILD WITH US QUALIFICATION", intro: [`${c.name} from ${c.company} completed the Build With Us qualification form.`], rows, cta: { label: "Open website", url: c.website } }) };
  return { customer, internal };
}

export type PrebuiltApplication = { applicationId: string; product: string; price: string; answers: Record<string, string | boolean> };
export type PrebuiltOrder = { applicationId: string; paymentReference: string; product: string; amountPaid: string; paymentStatus?: string; bachsCheckoutId?: string; bachsChargeId?: string; answers: Record<string, string | boolean> };
const labels: Record<string, string> = { name: "Name", email: "Email", whatsapp: "WhatsApp", country: "Country", brand_name: "Brand name", has_brand: "Existing brand", sells: "Sells", niche: "Niche", has_logo: "Has logo", has_brand_style: "Has brand colours/fonts", has_shopify: "Has Shopify", shopify_url: "Shopify URL", products_ready: "Products ready", product_count: "Product count", product_images: "Product images", product_descriptions: "Product descriptions", goal: "Store goal", design: "Design preferences", example_url: "Example websites", specific_requests: "Specific requests", timeline: "Launch timeline" };

export function prebuiltApplicationEmails(a: PrebuiltApplication, cfg: EmailConfig, at: Date) {
  const str = (key: string) => String(a.answers[key] ?? "");
  const details: EmailRow[] = Object.keys(labels).filter(key => key in a.answers).map(key => ({ label: labels[key]!, value: str(key) }));
  const customer: Rendered = { subject: "Your Pre-Built Store Application Is In", html: renderEmail({ ...cfg, preview: "Your store application has been received.",
    eyebrow: "PRE-BUILT STORE APPLICATION RECEIVED",
    intro: [`Hi ${str("name")},`, "Thank you for telling us about your store. We've received your application; no payment is confirmed yet."],
    rows: [{ label: "Store package", value: a.product }, { label: "Package price", value: a.price }, { label: "Application ID", value: a.applicationId }],
    nextSteps: ["Continue to the secure Bachs checkout when you are ready. Your order is confirmed only after Bachs verifies your payment.", `Questions? Write to ${cfg.contactEmail}.`] }) };
  const internal: Rendered = { subject: "NEW PRE-BUILT STORE APPLICATION", html: renderEmail({ ...cfg, preview: `${str("brand_name")} — ${a.product}`, eyebrow: "NEW PRE-BUILT STORE APPLICATION",
    intro: [`${str("name")} submitted a Pre-Built Store application. Payment has not been confirmed.`],
    rows: [{ label: "Store package", value: a.product }, { label: "Package price", value: a.price }, ...details, { label: "Submitted", value: stamp(at) }, { label: "Application ID", value: a.applicationId }] }) };
  return { customer, internal };
}

export function prebuiltOrderEmails(o: PrebuiltOrder, cfg: EmailConfig, at: Date) {
  const a = o.answers; const str = (k: string) => String(a[k] ?? "");
  const order: EmailRow[] = [{ label: "Product", value: o.product }, { label: "Amount paid", value: o.amountPaid }, { label: "Order reference", value: o.paymentReference }];
  const details: EmailRow[] = Object.keys(labels).filter(k => k in a).map(k => ({ label: labels[k]!, value: str(k) }));
  const payment: EmailRow[] = [{ label: "Payment status", value: o.paymentStatus ?? "PAID" }];
  const bachs: EmailRow[] = [o.bachsCheckoutId ? { label: "Bachs checkout ID", value: o.bachsCheckoutId } : null, o.bachsChargeId ? { label: "Bachs charge ID", value: o.bachsChargeId } : null].filter((r): r is EmailRow => r !== null);
  const customer: Rendered = { subject: "Your Pre-Built Store Details Are In", html: renderEmail({ ...cfg, preview: "Your purchase and store details are confirmed.",
    eyebrow: "PRE-BUILT STORE DETAILS RECEIVED",
    intro: [`Hi ${str("name")},`, "Thank you for your purchase. Your payment is confirmed and we've received your store details."],
    rows: [...order, ...payment, ...details.filter(r => ["Brand name", "Niche", "Store goal", "Design preferences", "Launch timeline"].includes(r.label))],
    nextSteps: ["Our team will review your requirements and contact you by email or WhatsApp to confirm anything we need before we start.", `Keep your order reference for your records. Questions? Write to ${cfg.contactEmail}.`] }) };
  const internal: Rendered = { subject: "NEW PRE-BUILT STORE ORDER", html: renderEmail({ ...cfg, preview: `${str("name")} — ${o.product}`, eyebrow: "NEW PRE-BUILT STORE ORDER", intro: [`${str("name")} paid for ${o.product}. The full store requirements are in the application email with the same application ID.`], rows: [...order, ...payment, ...bachs, { label: "Customer email", value: str("email") }, ...details, { label: "Submitted", value: stamp(at) }, { label: "Application ID", value: o.applicationId }] }) };
  return { customer, internal };
}
