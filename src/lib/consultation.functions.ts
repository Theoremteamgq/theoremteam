import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { consultationSchema } from "./consultation";

// Public insert-only endpoint: no read, update or delete operation is exposed.
export const submitConsultation = createServerFn({ method: "POST" })
  .inputValidator(consultationSchema.extend({ submission_id: z.uuid() }))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("consultation_requests").insert(data);
    // The same submission key can safely be retried after a lost response.
    if (error && error.code !== "23505") {
      console.error("Consultation storage failed", error.code);
      throw new Error("Your answers could not be saved. Please try again.");
    }
    const { sendBuildWithUsEmails } = await import("./email/automations.server");
    await sendBuildWithUsEmails(data);
    return { saved: true };
  });