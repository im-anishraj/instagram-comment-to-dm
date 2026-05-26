import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/blog/$slug")({
  loader: async () => {
    throw redirect({ to: "/blog" });
  },
});
