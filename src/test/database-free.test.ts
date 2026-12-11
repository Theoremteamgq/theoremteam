import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const files = [
  "src/lib/free-audit.functions.ts",
  "src/lib/consultation.functions.ts",
  "src/lib/store-application.functions.ts",
  "src/lib/store-order.server.ts",
  "src/lib/email/send.server.ts",
  "src/start.ts",
];

describe("database-free website", () => {
  it.each(files)("%s does not use the database or its authentication", file => {
    const source = readFileSync(file, "utf8");
    expect(source).not.toContain("supabase");
    expect(source).not.toContain("email_send_log");
    expect(source).not.toContain("store_applications");
  });

  it("uses Resend idempotency instead of saving an email log", () => {
    const source = readFileSync("src/lib/email/send.server.ts", "utf8");
    expect(source).toContain('"Idempotency-Key": `${job.template}-${job.submissionId}`');
  });
});
