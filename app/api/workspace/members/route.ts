import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getEffectivePlan, PLAN_LIMITS } from "@/lib/billing/plans";
import { prisma } from "@/lib/db/client";
import { withWorkspaceLock } from "@/lib/db/workspace-lock";
import {
  buildInvitationUrl,
  generateInvitationToken,
  getInvitationExpiry,
  normalizeInvitationEmail,
} from "@/lib/workspace-invitations";
import {
  canManageWorkspace,
  getCurrentWorkspaceContext,
} from "@/lib/workspace-access";

const inviteSchema = z.object({
  email: z.string().email(),
  role: z.enum(["ADMIN", "MEMBER"]).default("MEMBER"),
});

const updateMemberSchema = z.object({
  memberId: z.string().min(1),
  role: z.enum(["ADMIN", "MEMBER"]),
});

const deleteSchema = z.object({
  memberId: z.string().min(1).optional(),
  invitationId: z.string().min(1).optional(),
});

async function getMemberPayload(
  workspaceId: string,
  currentUserRole?: "OWNER" | "ADMIN" | "MEMBER"
) {
  const [members, invitations] = await Promise.all([
    prisma.workspaceMember.findMany({
      where: { workspaceId },
      orderBy: [{ role: "asc" }, { createdAt: "asc" }],
      select: {
        id: true,
        role: true,
        createdAt: true,
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    }),
    currentUserRole === "MEMBER" ? [] : prisma.workspaceInvitation.findMany({
      where: { workspaceId, status: "PENDING", expiresAt: { gt: new Date() } },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        email: true,
        role: true,
        token: true,
        expiresAt: true,
        createdAt: true,
      },
    }),
  ]);

  return {
    ...(currentUserRole ? { currentUserRole } : {}),
    members,
    invitations: invitations.map((invitation) => ({
      ...invitation,
      inviteUrl: buildInvitationUrl(invitation.token),
    })),
  };
}

export async function GET() {
  const context = await getCurrentWorkspaceContext();
  if (!context) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    success: true,
    data: {
      ...(await getMemberPayload(context.workspaceId, context.role)),
    },
  });
}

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
      { success: false, error: "Only owners and admins can invite members" },
      { status: 403 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = inviteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Invalid invitation", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const email = normalizeInvitationEmail(parsed.data.email);
  const error = await withWorkspaceLock(context.workspaceId, async (tx) => {
    const now = new Date();
    const workspaceId = context.workspaceId;
    const existingUser = await tx.user.findUnique({
      where: { email },
      select: { id: true },
    });
    const existingMembership = existingUser
      ? await tx.workspaceMember.findUnique({
          where: {
            workspaceId_userId: {
              workspaceId: context.workspaceId,
              userId: existingUser.id,
            },
          },
        })
      : null;
    if (existingMembership) {
      return NextResponse.json(
        { success: false, error: "This user is already a workspace member" },
        { status: 409 }
      );
    }

    const effectivePlan = getEffectivePlan(
      context.workspace.plan,
      context.workspace.subscriptionStatus
    );
    const limit = PLAN_LIMITS[effectivePlan].maxWorkspaceMembers;
    const currentMemberCount = await tx.workspaceMember.count({ where: { workspaceId } });
    // Replacing an invitation for this address does not consume another seat.
    const pendingInviteCount = await tx.workspaceInvitation.count({
      where: { workspaceId, status: "PENDING", expiresAt: { gt: now }, email: { not: email } },
    });

    if (currentMemberCount + pendingInviteCount >= limit) {
      return NextResponse.json(
        {
          success: false,
          error: `Plan limit reached. Your ${effectivePlan} plan allows ${limit} workspace member(s).`,
        },
        { status: 403 }
      );
    }

    if (existingUser) {
      await tx.workspaceMember.upsert({
        where: {
          workspaceId_userId: {
            workspaceId: context.workspaceId,
            userId: existingUser.id,
          },
        },
        create: {
          workspaceId: context.workspaceId,
          userId: existingUser.id,
          role: parsed.data.role,
        },
        update: {},
      });
      await tx.workspaceInvitation.updateMany({
        where: { workspaceId, email, status: "PENDING" },
        data: { status: "ACCEPTED", acceptedAt: now },
      });
    } else {
      await tx.workspaceInvitation.upsert({
        where: {
          workspaceId_email: {
            workspaceId: context.workspaceId,
            email,
          },
        },
        create: {
          workspaceId: context.workspaceId,
          email,
          role: parsed.data.role,
          token: generateInvitationToken(),
          invitedByUserId: context.userId,
          expiresAt: getInvitationExpiry(),
        },
        update: {
          role: parsed.data.role,
          status: "PENDING",
          acceptedAt: null,
          token: generateInvitationToken(),
          invitedByUserId: context.userId,
          expiresAt: getInvitationExpiry(),
        },
      });
    }
    return null;
  });
  if (error) return error;

  return NextResponse.json({
    success: true,
    data: await getMemberPayload(context.workspaceId, context.role),
  });
}

export async function PATCH(request: NextRequest) {
  const context = await getCurrentWorkspaceContext();
  if (!context) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }
  if (!canManageWorkspace(context.role)) {
    return NextResponse.json(
      { success: false, error: "Only owners and admins can update roles" },
      { status: 403 }
    );
  }

  const parsed = updateMemberSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Invalid member update" },
      { status: 400 }
    );
  }

  const member = await prisma.workspaceMember.findFirst({
    where: { id: parsed.data.memberId, workspaceId: context.workspaceId },
  });
  if (!member || member.role === "OWNER" || member.userId === context.userId) {
    return NextResponse.json(
      { success: false, error: "Member cannot be updated" },
      { status: 400 }
    );
  }

  await prisma.workspaceMember.update({
    where: { id: member.id },
    data: { role: parsed.data.role },
  });

  return NextResponse.json({
    success: true,
    data: await getMemberPayload(context.workspaceId, context.role),
  });
}

export async function DELETE(request: NextRequest) {
  const context = await getCurrentWorkspaceContext();
  if (!context) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }
  if (!canManageWorkspace(context.role)) {
    return NextResponse.json(
      { success: false, error: "Only owners and admins can remove members" },
      { status: 403 }
    );
  }

  const parsed = deleteSchema.safeParse(await request.json().catch(() => ({})));
  if (!parsed.success || (!parsed.data.memberId && !parsed.data.invitationId)) {
    return NextResponse.json(
      { success: false, error: "Missing member or invitation ID" },
      { status: 400 }
    );
  }

  if (parsed.data.memberId) {
    const member = await prisma.workspaceMember.findFirst({
      where: { id: parsed.data.memberId, workspaceId: context.workspaceId },
    });
    if (!member || member.role === "OWNER" || member.userId === context.userId) {
      return NextResponse.json(
        { success: false, error: "Member cannot be removed" },
        { status: 400 }
      );
    }

    await prisma.workspaceMember.delete({ where: { id: member.id } });
  }

  if (parsed.data.invitationId) {
    await prisma.workspaceInvitation.updateMany({
      where: {
        id: parsed.data.invitationId,
        workspaceId: context.workspaceId,
        status: "PENDING",
      },
      data: { status: "REVOKED" },
    });
  }

  return NextResponse.json({
    success: true,
    data: await getMemberPayload(context.workspaceId, context.role),
  });
}
