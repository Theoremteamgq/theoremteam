import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blogandresources")({
  beforeLoad: () => { throw redirect({ to: "/blog", statusCode: 301 }); },
});
