import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/about")({
  loader: async () => {
    throw redirect({ to: "/" });
  },
});
