import type { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/db/client";

// Lock the workspace before counting seats, accounts or campaigns so two
// concurrent requests cannot both take the final slot. Keep network calls out.
export function withWorkspaceLock<T>(
  workspaceId: string,
  operation: (tx: Prisma.TransactionClient) => Promise<T>
) {
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM "Workspace" WHERE id = ${workspaceId} FOR UPDATE`;
    return operation(tx);
  });
}
