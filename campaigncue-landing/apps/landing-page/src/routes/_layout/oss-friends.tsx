import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/_layout/oss-friends")({
  loader: async () => {
    throw redirect({ to: "/" });
  },
});
