import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/refund-policy-non-refundable-services-and-conditions-theorem-team")({
  beforeLoad: () => { throw redirect({ to: "/refund-policy", statusCode: 301 }); },
});
