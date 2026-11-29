import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/blogandresources_/$slug")({
  beforeLoad: ({ params }) => { throw redirect({ to: "/blog/$slug", params: { slug: params.slug }, statusCode: 301 }); },
});
