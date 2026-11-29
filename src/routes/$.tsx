import { createFileRoute, notFound } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/not-found-page";

export const Route = createFileRoute("/$")({
  loader: () => {
    throw notFound();
  },
  head: () => ({
    meta: [
      { title: "Page Not Found — Theorem Team" },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  notFoundComponent: NotFoundPage,
  component: () => null,
});
