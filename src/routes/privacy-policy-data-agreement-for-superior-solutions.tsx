import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy-policy-data-agreement-for-superior-solutions")({
  beforeLoad: () => { throw redirect({ to: "/privacy-policy", statusCode: 301 }); },
});
