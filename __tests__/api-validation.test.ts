import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST as disconnect } from "@/app/api/instagram/disconnect/route";
import { POST as invite } from "@/app/api/workspace/members/route";
import { POST as createCampaign } from "@/app/api/automations/route";
import { GET as logs } from "@/app/api/logs/route";
import { proxy } from "@/proxy";
import { commentJobId } from "@/lib/queue/comment-job-id";

const { db, context } = vi.hoisted(() => ({
  context: vi.fn(),
  db: {
    instagramAccount: { deleteMany: vi.fn(), findFirst: vi.fn() },
    workspace: { findUnique: vi.fn() },
    automation: { count: vi.fn(), create: vi.fn() },
    workspaceMember: { count: vi.fn(), findUnique: vi.fn(), upsert: vi.fn() },
    workspaceInvitation: { count: vi.fn(), findUnique: vi.fn() },
    user: { findUnique: vi.fn() },
    dmLog: { findMany: vi.fn(), count: vi.fn() },
  },
}));

vi.mock("@/lib/db/client", () => ({ prisma: db }));
vi.mock("@/lib/db/workspace-lock", () => ({
  withWorkspaceLock: (_id: string, operation: (tx: typeof db) => unknown) => operation(db),
}));
vi.mock("@/lib/auth", () => ({ getCurrentWorkspaceId: async () => "workspace" }));
vi.mock("@/lib/workspace-access", () => ({
  getCurrentWorkspaceContext: context,
  canManageWorkspace: (role: string) => role === "OWNER" || role === "ADMIN",
}));

const post = (body: string) => new NextRequest("https://example.test/api", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body,
});

beforeEach(() => {
  vi.resetAllMocks();
  context.mockResolvedValue({ workspaceId: "workspace", role: "ADMIN" });
});

describe("Instagram disconnect", () => {
  it.each(["", "{", "null", "{}", '{"instagramAccountId":" "}', '{"instagramAccountId":1}'])(
    "never deletes accounts for an invalid request %j", async (body) => {
      expect((await disconnect(post(body))).status).toBe(400);
      expect(db.instagramAccount.deleteMany).not.toHaveBeenCalled();
    }
  );

  it("limits deletion to the requested account in the current workspace", async () => {
    db.instagramAccount.deleteMany.mockResolvedValue({ count: 1 });
    expect((await disconnect(post('{"instagramAccountId":"account"}'))).status).toBe(200);
    expect(db.instagramAccount.deleteMany).toHaveBeenCalledWith({
      where: { workspaceId: "workspace", id: "account" },
    });
  });

  it("reports accounts outside the workspace as missing", async () => {
    db.instagramAccount.deleteMany.mockResolvedValue({ count: 0 });
    expect((await disconnect(post('{"instagramAccountId":"elsewhere"}'))).status).toBe(404);
  });

  it("prevents ordinary members from disconnecting an account", async () => {
    context.mockResolvedValue({ workspaceId: "workspace", role: "MEMBER" });
    expect((await disconnect(post('{"instagramAccountId":"account"}'))).status).toBe(403);
    expect(db.instagramAccount.deleteMany).not.toHaveBeenCalled();
  });
});

it("cannot change the owner's role through an invitation", async () => {
  db.user.findUnique.mockResolvedValue({ id: "owner" });
  db.workspaceMember.findUnique.mockResolvedValue({ role: "OWNER" });
  const response = await invite(post('{"email":"owner@example.test","role":"MEMBER"}'));
  expect(response.status).toBe(409);
  expect(db.workspaceMember.upsert).not.toHaveBeenCalled();
});

it("counts only valid invitations to other addresses against the seat limit", async () => {
  context.mockResolvedValue({
    workspaceId: "workspace", role: "OWNER", workspace: { plan: "AGENCY", subscriptionStatus: "ACTIVE" },
  });
  db.workspaceMember.count.mockResolvedValue(9);
  db.workspaceInvitation.count.mockResolvedValue(1);
  const response = await invite(post('{"email":"new@example.test"}'));
  expect(response.status).toBe(403);
  expect(db.workspaceInvitation.count).toHaveBeenCalledWith({
    where: {
      workspaceId: "workspace", status: "PENDING",
      email: { not: "new@example.test" }, expiresAt: { gt: expect.any(Date) },
    },
  });
});

it("checks the campaign limit before inserting a campaign", async () => {
  db.workspace.findUnique.mockResolvedValue({ plan: "FREE", subscriptionStatus: "NONE" });
  db.instagramAccount.findFirst.mockResolvedValue({ id: "account" });
  db.automation.count.mockResolvedValue(1);
  const response = await createCampaign(post(JSON.stringify({
    name: "Offer", postId: "post", keywords: ["link"], dmMessage: "hello",
  })));
  expect(response.status).toBe(403);
  expect(db.automation.create).not.toHaveBeenCalled();
});

it.each(["page=abc", "limit=abc", "page=1.5", "page=1e50"])(
  "rejects invalid pagination before querying the database (%s)", async (query) => {
    const response = await logs(new NextRequest("https://example.test/api/logs?" + query));
    expect(response.status).toBe(400);
    expect(db.dmLog.findMany).not.toHaveBeenCalled();
  }
);

it.each([
  { name: "   " },
  { keywords: ["🔥"] },
  { dmMessage: "Here is {link}" },
  { trackedDestinationUrl: "file:///invalid" },
])("rejects unusable campaign settings %j", async (overrides) => {
  const response = await createCampaign(post(JSON.stringify({
    name: "Offer", postId: "post", keywords: ["offer"], dmMessage: "Hi", ...overrides,
  })));
  expect(response.status).toBe(400);
});

it("preserves template selection when sending guests to sign-in", () => {
  const path = "/campaigns/new?template=fitness-plan";
  const response = proxy(new NextRequest("https://example.test" + path));
  const location = new URL(response.headers.get("location")!);
  expect(location.pathname).toBe("/login");
  expect(location.searchParams.get("callbackUrl")).toBe(path);
});

it("does not redirect away from login based on a stale cookie", () => {
  const response = proxy(new NextRequest("https://example.test/login", {
    headers: { cookie: "authjs.session-token=expired" },
  }));
  expect(response.headers.has("location")).toBe(false);
});

it("creates stable, distinct queue IDs without BullMQ's reserved separator", () => {
  const id = commentJobId("a:b", "c|d");
  expect(id).not.toContain(":");
  expect(id).toBe(commentJobId("a:b", "c|d"));
  expect(id).not.toBe(commentJobId("a:b|c", "d"));
  expect(id).not.toBe(commentJobId("a:b", "c|d", 1));
});
