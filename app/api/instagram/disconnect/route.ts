import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import {
  canManageWorkspace,
  getCurrentWorkspaceContext,
} from "@/lib/workspace-access";

export async function POST(request: NextRequest) {
  const context = await getCurrentWorkspaceContext();
  if (!context) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  if (!canManageWorkspace(context.role)) {
    return NextResponse.json(
      { success: false, error: "Only owners and admins can disconnect accounts" },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const instagramAccountId =
    typeof body?.instagramAccountId === "string" ? body.instagramAccountId.trim() : "";
  if (!instagramAccountId) {
    return NextResponse.json(
      { success: false, error: "Missing Instagram account ID" },
      { status: 400 }
    );
  }

  const result = await prisma.instagramAccount.deleteMany({
    where: { workspaceId: context.workspaceId, id: instagramAccountId },
  });
  if (!result.count) {
    return NextResponse.json(
      { success: false, error: "Instagram account not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
