import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/templates/$slug")({
  loader: async () => {
    throw redirect({ to: "/templates" });
  },
});
