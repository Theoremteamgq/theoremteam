import { createServerFn } from "@tanstack/react-start";
import { newsletterSchema } from "./newsletter";

// Public insert-only signup; repeat addresses succeed silently and nothing is ever read back.
export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator(newsletterSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("newsletter_subscribers").insert({ email: data.email, source: "blog" });
    if (error && error.code !== "23505") {
      console.error("Newsletter signup failed", error.code);
      throw new Error("We couldn't add you right now. Please try again.");
    }
    return { subscribed: true };
  });
