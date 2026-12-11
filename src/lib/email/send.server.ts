// Server-only Resend delivery. Resend idempotency keys prevent duplicate emails on retries.
import type { Rendered } from "./templates";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/resend";

export function emailConfig() {
  const siteUrl = process.env["WEBSITE_URL"] || "https://theoremteam.net";
  const assetBaseUrl = process.env["SITE_URL"] || "https://theoremteam.lovable.app";
  const internal = process.env["INTERNAL_NOTIFICATION_EMAIL"] || "";
  return { siteUrl, assetBaseUrl, contactEmail: internal, internal, from: process.env["EMAIL_FROM"] || "" };
}

type Job = { submissionType: string; submissionId: string; template: string; to: string; email: Rendered; replyTo?: string | undefined };

export async function deliverEmail(job: Job) {
  try {
    const { from } = emailConfig();
    if (!process.env["LOVABLE_API_KEY"] || !process.env["RESEND_API_KEY"] || !from || !job.to) throw new Error("Email delivery is not configured.");
    const res = await fetch(`${GATEWAY_URL}/emails`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env["LOVABLE_API_KEY"]}`, "X-Connection-Api-Key": process.env["RESEND_API_KEY"], "Idempotency-Key": `${job.template}-${job.submissionId}` },
      body: JSON.stringify({ from, to: [job.to], subject: job.email.subject, html: job.email.html, ...(job.replyTo ? { reply_to: job.replyTo } : {}) }),
    });
    const body = await res.text();
    if (!res.ok) throw new Error(`Resend [${res.status}]: ${body.slice(0, 500)}`);
    return { sent: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Email ${job.template} for ${job.submissionId} failed:`, message);
    return { sent: false };
  }
}

/** Delivers both copies and reports failure because email is the only submission destination. */
export async function deliverPair(type: string, id: string, customerTo: string, pair: { customer: Rendered; internal: Rendered }, prefix: string) {
  const { internal } = emailConfig();
  const [customer, team] = await Promise.all([
    deliverEmail({ submissionType: type, submissionId: id, template: `${prefix}-customer`, to: customerTo, email: pair.customer, ...(internal ? { replyTo: internal } : {}) }),
    deliverEmail({ submissionType: type, submissionId: id, template: `${prefix}-internal`, to: internal, email: pair.internal, replyTo: customerTo }),
  ]);
  return { sent: customer.sent && team.sent, customerSent: customer.sent, internalSent: team.sent };
}
