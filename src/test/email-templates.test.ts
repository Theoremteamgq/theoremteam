import { describe, expect, it } from "vitest";
import { escapeHtml } from "@/lib/email/layout";
import { buildWithUsEmails, freeAuditEmails, prebuiltApplicationEmails } from "@/lib/email/templates";

const cfg = { siteUrl: "https://theoremteam.lovable.app", contactEmail: "info@theoremteam.net" };
const audit = { id: "00000000-0000-4000-8000-000000000001", name: "<b>Ada</b>", email: "ada@x.com", phone: "", shopify_url: "https://shop.example.com", brand_name: "Ada Co", sells: "Soap", traffic: "", revenue: "", help_with: ["Retention" as const], biggest_problem: "", valuable_outcome: "", consent: true as const };

describe("email automations", () => {
  it("uses the supplied subjects", () => {
    const a = freeAuditEmails(audit, cfg, new Date());
    expect(a.customer.subject).toBe("We Received Your Free Audit Request");
    expect(a.internal.subject).toBe("NEW FREE AUDIT REQUEST");
    const b = buildWithUsEmails({ submission_id: audit.id, name: "A", email: "a@x.com", company: "C", website: "https://c.com", service: "CRO", challenge: "x", revenue: "Pre-launch", traffic: "Under 5K", budget: "Not sure yet", timeline: "Just exploring", notes: "" }, cfg, new Date());
    expect(b.customer.subject).toBe("We Received Your Project Details");
    expect(b.internal.subject).toBe("NEW BUILD WITH US QUALIFICATION");
  });
  it("escapes visitor input", () => {
    const html = freeAuditEmails(audit, cfg, new Date()).internal.html;
    expect(html).not.toContain("<b>Ada</b>");
    expect(html).toContain(escapeHtml("<b>Ada</b>"));
  });
  it("emails the complete store application before payment without claiming it is paid", () => {
    const emails = prebuiltApplicationEmails({ applicationId: audit.id, product: "One Product Store", price: "$350.00 USD", answers: { name: "Ada", email: "ada@x.com", brand_name: "Ada Co", niche: "Beauty", specific_requests: "Use a clean layout" } }, cfg, new Date());
    expect(emails.internal.subject).toBe("NEW PRE-BUILT STORE APPLICATION");
    expect(emails.internal.html).toContain("Use a clean layout");
    expect(emails.internal.html).toContain("Payment has not been confirmed");
    expect(emails.customer.html).toContain("no payment is confirmed yet");
  });
});
