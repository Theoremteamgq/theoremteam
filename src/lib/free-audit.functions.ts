import { createServerFn } from "@tanstack/react-start";
import { auditSubmissionSchema } from "./free-audit";

export const submitFreeAudit = createServerFn({ method: "POST" })
  .inputValidator(auditSubmissionSchema)
  .handler(async ({ data }) => {
    const { sendFreeAuditEmails } = await import("./email/automations.server");
    const delivery = await sendFreeAuditEmails(data);
    if (!delivery.sent) throw new Error("Your audit request could not be emailed. Please try again.");
    return { sent: true };
  });
