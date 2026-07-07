import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentWorkspaceId } from "@/lib/auth";
import { prisma } from "@/lib/db/client";
import { getEffectivePlan, PLAN_LIMITS } from "@/lib/billing/plans";
import { calculateCtr, normalizeTopKeywords } from "@/lib/tracking/analytics";
import { buildTrackedUrl } from "@/lib/tracking/message";
import { generateTrackedLinkSlug } from "@/lib/tracking/server";
import { buildReportUrl, generateReportShareSlug } from "@/lib/reports/share";
import {
  canManageWorkspace,
  getCurrentWorkspaceContext,
} from "@/lib/workspace-access";

const createAutomationSchema = z.object({
  name: z.string().min(1).max(100),
  goal: z.string().min(1).max(120).optional().nullable(),
  instagramAccountId: z.string().min(1).optional().nullable(),
  postId: z.string().min(1),
  postUrl: z.string().url().optional().nullable(),
  postThumbnailUrl: z.string().url().optional().nullable(),
  postMediaUrl: z.string().url().optional().nullable(),
  keywords: z.array(z.string().min(1).max(50)).min(1).max(10),
  dmMessage: z.string().min(1).max(1000),
  commentReplyEnabled: z.boolean().optional().default(false),
  commentReply1: z.string().max(1000).optional().nullable(),
  commentReply2: z.string().max(1000).optional().nullable(),
  commentReply3: z.string().max(1000).optional().nullable(),
  trackedDestinationUrl: z.string().url().optional().nullable(),
  isActive: z.boolean().optional().default(true),
  wholeWordMatch: z.boolean().optional().default(true),
});

const updateAutomationSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  goal: z.string().min(1).max(120).optional().nullable(),
  keywords: z.array(z.string().min(1).max(50)).min(1).max(10).optional(),
  dmMessage: z.string().min(1).max(1000).optional(),
  commentReplyEnabled: z.boolean().optional(),
  commentReply1: z.string().max(1000).optional().nullable(),
  commentReply2: z.string().max(1000).optional().nullable(),
  commentReply3: z.string().max(1000).optional().nullable(),
  trackedDestinationUrl: z.string().url().optional().nullable(),
  isActive: z.boolean().optional(),
  wholeWordMatch: z.boolean().optional(),
  reportShareEnabled: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  const workspaceId = await getCurrentWorkspaceId();
  if (!workspaceId) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }
  const instagramAccountId =
    request.nextUrl.searchParams.get("instagramAccountId");
  const accountFilter =
    instagramAccountId && instagramAccountId !== "all"
      ? { instagramAccountId }
      : {};

  const automations = await prisma.automation.findMany({
    where: { workspaceId, ...accountFilter },
    include: {
      instagramAccount: {
        select: { username: true, instagramId: true },
      },
      _count: {
        select: { dmLogs: true },
      },
      trackedLinks: {
        select: {
          id: true,
          slug: true,
          label: true,
          destinationUrl: true,
          _count: { select: { clicks: true } },
        },
        orderBy: { createdAt: "asc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const automationsWithReports = await Promise.all(
    automations.map(async (automation) => {
      if (automation.reportShareSlug) return automation;

      const updated = await prisma.automation.update({
        where: { id: automation.id },
        data: { reportShareSlug: generateReportShareSlug() },
        select: { reportShareSlug: true },
      });

      return {
        ...automation,
        reportShareSlug: updated.reportShareSlug,
      };
    })
  );

  const [statusCounts, clickCounts, keywordCounts] = await Promise.all([
    prisma.dmLog.groupBy({
      by: ["automationId", "status"],
      where: { workspaceId },
      _count: { _all: true },
    }),
    prisma.linkClick.groupBy({
      by: ["automationId"],
      where: { workspaceId },
      _count: { _all: true },
    }),
    prisma.dmLog.groupBy({
      by: ["automationId", "matchedKeyword"],
      where: { workspaceId, matchedKeyword: { not: null } },
      _count: { _all: true },
    }),
  ]);

  const analytics = new Map<
    string,
    {
      sent: number;
      skipped: number;
      failed: number;
      clicks: number;
      topKeywords: { keyword: string; count: number }[];
    }
  >();

  for (const automation of automationsWithReports) {
    analytics.set(automation.id, {
      sent: 0,
      skipped: 0,
      failed: 0,
      clicks: 0,
      topKeywords: [],
    });
  }

  for (const row of statusCounts) {
    const item = analytics.get(row.automationId);
    if (!item) continue;
    const count = row._count._all;
    if (row.status === "SENT") item.sent += count;
    if (row.status === "FAILED") item.failed += count;
    if (row.status.startsWith("SKIPPED_")) item.skipped += count;
  }

  for (const row of clickCounts) {
    const item = analytics.get(row.automationId);
    if (item) item.clicks = row._count._all;
  }

  for (const automation of automationsWithReports) {
    const item = analytics.get(automation.id);
    if (!item) continue;
    item.topKeywords = normalizeTopKeywords(
      keywordCounts
        .filter((row) => row.automationId === automation.id)
        .map((row) => ({
          matchedKeyword: row.matchedKeyword,
          _count: row._count._all,
        })),
      3
    );
  }

  return NextResponse.json({
    success: true,
    data: automationsWithReports.map((automation) => {
      const item = analytics.get(automation.id) ?? {
        sent: 0,
        skipped: 0,
        failed: 0,
        clicks: 0,
        topKeywords: [],
      };

      return {
        ...automation,
        trackedLinks: automation.trackedLinks.map((link) => ({
          ...link,
          trackedUrl: buildTrackedUrl(link.slug),
        })),
        reportUrl: automation.reportShareSlug
          ? buildReportUrl(automation.reportShareSlug)
          : null,
        analytics: {
          ...item,
          ctr: calculateCtr(item.clicks, item.sent),
        },
      };
    }),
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
      { success: false, error: "Only owners and admins can create campaigns" },
      { status: 403 }
    );
  }

  const workspaceId = context.workspaceId;

  const body = await request.json();
  const parsed = createAutomationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid input",
        details: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }
  
if (
  parsed.data.commentReplyEnabled &&
  !parsed.data.commentReply1?.trim() &&
  !parsed.data.commentReply2?.trim() &&
  !parsed.data.commentReply3?.trim()
) {
  return NextResponse.json(
    {
      success: false,
      error: "Please enter at least one public comment reply.",
    },
    { status: 400 }
  );
}


  const requestedInstagramAccountId =
    parsed.data.instagramAccountId && parsed.data.instagramAccountId !== "all"
      ? parsed.data.instagramAccountId
      : null;

  const [workspace, instagramAccount, automationCount] = await Promise.all([
    prisma.workspace.findUnique({
      where: { id: workspaceId },
      select: { plan: true, subscriptionStatus: true },
    }),
    requestedInstagramAccountId
      ? prisma.instagramAccount.findFirst({
          where: { id: requestedInstagramAccountId, workspaceId },
        })
      : prisma.instagramAccount.findFirst({
          where: { workspaceId },
          orderBy: { connectedAt: "desc" },
        }),
    prisma.automation.count({ where: { workspaceId } }),
  ]);

  if (!workspace) {
    return NextResponse.json(
      { success: false, error: "Workspace not found" },
      { status: 404 }
    );
  }

  if (!instagramAccount) {
    return NextResponse.json(
      { success: false, error: "Connect Instagram before creating campaigns" },
      { status: 400 }
    );
  }

  const effectivePlan = getEffectivePlan(
    workspace.plan,
    workspace.subscriptionStatus
  );
  const limit = PLAN_LIMITS[effectivePlan];

  if (automationCount >= limit.maxAutomations) {
    return NextResponse.json(
      {
        success: false,
        error: `Plan limit reached. Your ${effectivePlan} plan allows up to ${limit.maxAutomations} campaign(s).`,
      },
      { status: 403 }
    );
  }

  const { trackedDestinationUrl } = parsed.data;

  const automation = await prisma.automation.create({
    data: {
      name: parsed.data.name,
      goal: parsed.data.goal,
      postId: parsed.data.postId,
      postUrl: parsed.data.postUrl,
      postThumbnailUrl: parsed.data.postThumbnailUrl,
      postMediaUrl: parsed.data.postMediaUrl,
      keywords: parsed.data.keywords,
      dmMessage: parsed.data.dmMessage,
      commentReplyEnabled: parsed.data.commentReplyEnabled,
      commentReply1: parsed.data.commentReply1?.trim() || null,
      commentReply2: parsed.data.commentReply2?.trim() || null,
      commentReply3: parsed.data.commentReply3?.trim() || null,
      isActive: parsed.data.isActive,
      wholeWordMatch: parsed.data.wholeWordMatch,
      workspaceId,
      instagramAccountId: instagramAccount.id,
      reportShareSlug: generateReportShareSlug(),
      ...(trackedDestinationUrl
        ? {
            trackedLinks: {
              create: {
                workspaceId,
                slug: generateTrackedLinkSlug(),
                label: "Primary campaign link",
                destinationUrl: trackedDestinationUrl,
              },
            },
          }
        : {}),
    },
    include: {
      trackedLinks: true,
    },
  });

  return NextResponse.json(
    { success: true, data: automation },
    { status: 201 }
  );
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
      { success: false, error: "Only owners and admins can update campaigns" },
      { status: 403 }
    );
  }

  const workspaceId = context.workspaceId;

  const automationId = request.nextUrl.searchParams.get("id");
  if (!automationId) {
    return NextResponse.json(
      { success: false, error: "Missing campaign ID" },
      { status: 400 }
    );
  }

  const body = await request.json();
  const parsed = updateAutomationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid input",
        details: parsed.error.flatten(),
      },
      { status: 400 }
    );
  }


  const existing = await prisma.automation.findFirst({
  where: { id: automationId, workspaceId },
  include: {
    trackedLinks: true,
  },
});

  if (!existing) {
    return NextResponse.json(
      { success: false, error: "Campaign not found" },
      { status: 404 }
    );
  }
  
const commentReplyEnabled =
  parsed.data.commentReplyEnabled ?? existing.commentReplyEnabled;

const commentReply1 =
  parsed.data.commentReply1 ?? existing.commentReply1;

const commentReply2 =
  parsed.data.commentReply2 ?? existing.commentReply2;

const commentReply3 =
  parsed.data.commentReply3 ?? existing.commentReply3;

if (
  commentReplyEnabled &&
  !commentReply1?.trim() &&
  !commentReply2?.trim() &&
  !commentReply3?.trim()
) {
  return NextResponse.json(
    {
      success: false,
      error: "Please enter at least one public comment reply.",
    },
    { status: 400 }
  );
}

  const trackedDestinationUrl = parsed.data.trackedDestinationUrl;
  const trackedLink = existing.trackedLinks[0];

const updated = await prisma.$transaction(async (tx) => {
const updatedAutomation = await tx.automation.update({
  where: { id: automationId },
  data: {
    name: parsed.data.name,
    goal: parsed.data.goal,
    keywords: parsed.data.keywords,
    dmMessage: parsed.data.dmMessage,
    commentReplyEnabled: parsed.data.commentReplyEnabled,
    commentReply1: parsed.data.commentReply1?.trim() || null,
    commentReply2: parsed.data.commentReply2?.trim() || null,
    commentReply3: parsed.data.commentReply3?.trim() || null,
    wholeWordMatch: parsed.data.wholeWordMatch,
    isActive: parsed.data.isActive,
  },
});
	
if (
  trackedDestinationUrl !== undefined &&
  trackedDestinationUrl !== trackedLink?.destinationUrl
) {
       

  if (trackedLink && trackedDestinationUrl) {
    await tx.trackedLink.update({
      where: {
        id: trackedLink.id,
      },
      data: {
        destinationUrl: trackedDestinationUrl,
      },
    });
  } else if (trackedDestinationUrl) {
    await tx.trackedLink.create({
      data: {
        workspaceId,
        automationId,
        slug: generateTrackedLinkSlug(),
        label: "Primary campaign link",
        destinationUrl: trackedDestinationUrl,
      },
    });
  }
}
return updatedAutomation;
});

  return NextResponse.json({ success: true, data: updated });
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
      { success: false, error: "Only owners and admins can delete campaigns" },
      { status: 403 }
    );
  }

  const workspaceId = context.workspaceId;

  const automationId = request.nextUrl.searchParams.get("id");
  if (!automationId) {
    return NextResponse.json(
      { success: false, error: "Missing campaign ID" },
      { status: 400 }
    );
  }

  const existing = await prisma.automation.findFirst({
    where: { id: automationId, workspaceId },
  });

  if (!existing) {
    return NextResponse.json(
      { success: false, error: "Campaign not found" },
      { status: 404 }
    );
  }

  await prisma.automation.delete({ where: { id: automationId } });

  return NextResponse.json({ success: true, data: { deleted: true } });
}
