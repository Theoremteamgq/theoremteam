// Pure, client-safe HTML builder shared by every Theorem Team email.
import logoAsset from "@/assets/theorem-team-logo.png.asset.json";

export type EmailRow = { label: string; value: string };
export type EmailContent = {
  siteUrl: string;
  /** Host serving the logo image; defaults to siteUrl. */
  assetBaseUrl?: string;
  preview: string;
  eyebrow: string;
  intro: string[];
  rows?: EmailRow[];
  cta?: { label: string; url: string };
  nextSteps?: string[];
  contactEmail: string;
};

export function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}
const safeUrl = (url: string) => (/^(https?:|mailto:)/i.test(url) ? escapeHtml(url) : "#");
const font = "'Bricolage Grotesque', Helvetica, Arial, sans-serif";

export function renderEmail(c: EmailContent) {
  const site = c.siteUrl.replace(/\/$/, "");
  const logo = logoAsset.url.startsWith("http") ? logoAsset.url : `${(c.assetBaseUrl || site).replace(/\/$/, "")}${logoAsset.url}`;
  const p = (t: string) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.6;color:#111016;">${escapeHtml(t)}</p>`;
  const rows = c.rows?.length
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:10px 0 24px;border:1px solid #e6e6e1;border-radius:12px;border-collapse:separate;">${c.rows.map((r, i) =>
        `<tr><td style="padding:12px 16px;${i ? "border-top:1px solid #e6e6e1;" : ""}font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#6b6a70;width:38%;vertical-align:top;">${escapeHtml(r.label)}</td><td style="padding:12px 16px;${i ? "border-top:1px solid #e6e6e1;" : ""}font-size:15px;line-height:1.5;color:#111016;white-space:pre-wrap;word-break:break-word;">${escapeHtml(r.value || "—")}</td></tr>`).join("")}</table>`
    : "";
  const cta = c.cta ? `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:6px 0 26px;"><tr><td style="background:#8DC63F;border-radius:999px;"><a href="${safeUrl(c.cta.url)}" style="display:inline-block;padding:14px 26px;font-family:${font};font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#111016;text-decoration:none;">${escapeHtml(c.cta.label)}</a></td></tr></table>` : "";
  const next = c.nextSteps?.length ? `<p style="margin:0 0 8px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#6b6a70;">What happens next</p>${c.nextSteps.map(p).join("")}` : "";
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;700&display=swap" rel="stylesheet"></head>
<body style="margin:0;padding:0;background:#F7F7F5;font-family:${font};">
<div style="display:none;max-height:0;overflow:hidden;">${escapeHtml(c.preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F7F5;padding:32px 12px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;">
<tr><td style="padding:0 4px 20px;"><a href="${safeUrl(site)}"><img src="${safeUrl(logo)}" alt="Theorem Team" width="150" style="display:block;height:auto;border:0;"></a></td></tr>
<tr><td style="background:#ffffff;border:1px solid #e6e6e1;border-radius:18px;padding:36px 32px;">
<p style="margin:0 0 18px;display:inline-block;padding:6px 12px;border-radius:999px;background:#111016;color:#8DC63F;font-size:11px;font-weight:700;letter-spacing:.12em;">${escapeHtml(c.eyebrow)}</p>
${c.intro.map(p).join("")}${rows}${cta}${next}
</td></tr>
<tr><td style="padding:22px 4px;font-size:12px;line-height:1.7;color:#6b6a70;"><strong style="color:#111016;letter-spacing:.08em;">THEOREM TEAM LTD</strong><br><a href="${safeUrl(site)}" style="color:#6b6a70;">${escapeHtml(site.replace(/^https?:\/\//, ""))}</a> · <a href="mailto:${escapeHtml(c.contactEmail)}" style="color:#6b6a70;">${escapeHtml(c.contactEmail)}</a></td></tr>
</table></td></tr></table></body></html>`;
}
