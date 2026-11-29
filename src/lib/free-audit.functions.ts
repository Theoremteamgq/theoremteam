import { createServerFn } from "@tanstack/react-start";
import { auditSubmissionSchema } from "./free-audit";

export const submitFreeAudit = createServerFn({ method: "POST" })
  .inputValidator(auditSubmissionSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("free_audit_requests").insert(data);
    if (error) {
      // A duplicate request ID is a retry, never permission to read someone else's request.
      if (error.code !== "23505") throw new Error("Your audit request could not be saved. Please try again.");
    }
    const { sendFreeAuditEmails } = await import("./email/automations.server");
    await sendFreeAuditEmails(data);
    return { saved: true };
  });