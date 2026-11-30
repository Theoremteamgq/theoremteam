import { createServerFn } from "@tanstack/react-start";
import { newsletterSchema, NEWSLETTER_ERROR } from "./newsletter";

// Conversion Crusaders signups go to Loops (server-side only); failures are never reported as success.
export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator(newsletterSchema)
  .handler(async ({ data }) => {
    const { subscribeToConversionCrusaders } = await import("./loops.server");
    try { await subscribeToConversionCrusaders(data.email, data.source); }
    catch (error) { console.error("Newsletter signup failed", error); throw new Error(NEWSLETTER_ERROR); }
    return { subscribed: true };
  });
