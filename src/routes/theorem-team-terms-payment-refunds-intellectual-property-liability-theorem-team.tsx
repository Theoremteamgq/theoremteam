import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/theorem-team-terms-payment-refunds-intellectual-property-liability-theorem-team")({
  beforeLoad: () => { throw redirect({ to: "/terms-and-conditions", statusCode: 301 }); },
});
