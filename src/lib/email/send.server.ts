// Server-only Resend delivery with a per-submission log that blocks duplicates and records failures.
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
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: existing } = await supabaseAdmin.from("email_send_log").select("status, attempts").eq("template", job.template).eq("submission_id", job.submissionId).maybeSingle();
  if (existing?.status === "sent") return { sent: true, duplicate: true };
  const attempts = (existing?.attempts ?? 0) + 1;
  await supabaseAdmin.from("email_send_log").upsert({ submission_type: job.submissionType, submission_id: job.submissionId, template: job.template, recipient: job.to, status: "pending", attempts, updated_at: new Date().toISOString() }, { onConflict: "template,submission_id" });
  const finish = (fields: { status: string; provider_id?: string | null; error?: string | null }) =>
    supabaseAdmin.from("email_send_log").update({ ...fields, updated_at: new Date().toISOString() }).eq("template", job.template).eq("submission_id", job.submissionId);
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
    let id: string | null = null; try { id = JSON.parse(body).id ?? null; } catch { /* keep null */ }
    await finish({ status: "sent", provider_id: id, error: null });
    return { sent: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`Email ${job.template} for ${job.submissionId} failed:`, message);
    await finish({ status: "failed", error: message });
    return { sent: false };
  }
}

/** Sends customer + internal emails; a failure never throws so the saved submission stays intact. */
export async function deliverPair(type: string, id: string, customerTo: string, pair: { customer: Rendered; internal: Rendered }, prefix: string) {
  const { internal } = emailConfig();
  await Promise.all([
    deliverEmail({ submissionType: type, submissionId: id, template: `${prefix}-customer`, to: customerTo, email: pair.customer, ...(internal ? { replyTo: internal } : {}) }),
    deliverEmail({ submissionType: type, submissionId: id, template: `${prefix}-internal`, to: internal, email: pair.internal, replyTo: customerTo }),
  ]);
}
