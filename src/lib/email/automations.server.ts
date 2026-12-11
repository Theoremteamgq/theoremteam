import { deliverPair, emailConfig } from "./send.server";
import { buildWithUsEmails, freeAuditEmails, prebuiltApplicationEmails, prebuiltOrderEmails, type PrebuiltApplication, type PrebuiltOrder } from "./templates";
import type { z } from "zod";
import type { auditSubmissionSchema } from "@/lib/free-audit";
import type { consultationSchema } from "@/lib/consultation";

export const sendFreeAuditEmails = (a: z.infer<typeof auditSubmissionSchema>) =>
  deliverPair("free_audit", a.id, a.email, freeAuditEmails(a, emailConfig(), new Date()), "free-audit");

export const sendBuildWithUsEmails = (c: z.infer<typeof consultationSchema> & { submission_id: string }) =>
  deliverPair("build_with_us", c.submission_id, c.email, buildWithUsEmails(c, emailConfig(), new Date()), "build-with-us");

export const sendPrebuiltApplicationEmails = (a: PrebuiltApplication) =>
  deliverPair("prebuilt_application", a.applicationId, String(a.answers["email"]), prebuiltApplicationEmails(a, emailConfig(), new Date()), "prebuilt-application");

/** Call only after the payment provider confirms payment. Resend deduplicates webhook replays. */
export const sendPrebuiltOrderEmails = (o: PrebuiltOrder) =>
  deliverPair("prebuilt_store", o.applicationId, String(o.answers["email"]), prebuiltOrderEmails(o, emailConfig(), new Date()), "prebuilt-order");
