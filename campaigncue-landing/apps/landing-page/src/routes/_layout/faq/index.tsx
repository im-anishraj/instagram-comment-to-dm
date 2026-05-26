import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/faq/")({
  loader: async () => {
    throw redirect({ to: "/" });
  },
});
