import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { consultationSchema } from "./consultation";

export const submitConsultation = createServerFn({ method: "POST" })
  .inputValidator(consultationSchema.extend({ submission_id: z.uuid() }))
  .handler(async ({ data }) => {
    const { sendBuildWithUsEmails } = await import("./email/automations.server");
    const delivery = await sendBuildWithUsEmails(data);
    if (!delivery.sent) throw new Error("Your answers could not be emailed. Please try again.");
    return { sent: true };
  });
