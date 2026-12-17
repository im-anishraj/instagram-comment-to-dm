import { beforeEach, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { POST as checkout } from "@/app/api/billing/checkout/route";
import { POST as portal } from "@/app/api/billing/portal/route";
import { POST as webhook } from "@/app/api/stripe/webhook/route";

const { db, stripe, workspace } = vi.hoisted(() => ({
  db: {
    workspace: { findUnique: vi.fn(), update: vi.fn(), updateMany: vi.fn() },
    billingEvent: { findUnique: vi.fn(), create: vi.fn() },
  },
  stripe: {
    customers: { create: vi.fn() },
    checkout: { sessions: { create: vi.fn() } },
    billingPortal: { sessions: { create: vi.fn() } },
    webhooks: { constructEvent: vi.fn() },
  },
  workspace: vi.fn(),
}));

vi.mock("@/lib/db/client", () => ({ prisma: db }));
vi.mock("@/lib/auth", () => ({
  auth: async () => ({ user: { email: "owner@example.test" } }),
}));
vi.mock("@/lib/workspace-access", () => ({
  getCurrentWorkspaceContext: workspace,
  canManageBilling: (role: string) => role === "OWNER",
}));
vi.mock("@/lib/stripe", () => ({ getStripe: () => stripe }));

function request() {
  return new NextRequest("https://example.test/api/billing/checkout", {
    method: "POST",
    headers: { "stripe-signature": "test" },
    body: JSON.stringify({ plan: "PRO" }),
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("NEXTAUTH_URL", "https://example.test");
  vi.stubEnv("STRIPE_PRICE_PRO", "price_pro");
  vi.stubEnv("STRIPE_WEBHOOK_SECRET", "test");
  workspace.mockResolvedValue({ role: "OWNER", workspaceId: "workspace" });
});

it("saves the Stripe customer and includes the workspace in checkout and subscription metadata", async () => {
  db.workspace.findUnique.mockResolvedValue({ name: "Team", stripeCustomerId: null });
  stripe.customers.create.mockResolvedValue({ id: "customer" });
  stripe.checkout.sessions.create.mockResolvedValue({ url: "https://checkout.example.test" });
  const response = await checkout(request());
  expect(await response.json()).toEqual({ success: true, url: "https://checkout.example.test" });
  expect(db.workspace.update).toHaveBeenCalledWith({
    where: { id: "workspace" },
    data: { stripeCustomerId: "customer" },
  });
  const metadata = { workspaceId: "workspace", plan: "PRO" };
  expect(stripe.checkout.sessions.create).toHaveBeenCalledWith(expect.objectContaining({
    customer: "customer",
    metadata,
    subscription_data: { metadata },
    line_items: [{ price: "price_pro", quantity: 1 }],
  }));
});

it("opens the customer portal for the workspace owner", async () => {
  db.workspace.findUnique.mockResolvedValue({ stripeCustomerId: "customer" });
  stripe.billingPortal.sessions.create.mockResolvedValue({ url: "https://portal.example.test" });
  expect((await portal()).status).toBe(200);
  expect(stripe.billingPortal.sessions.create).toHaveBeenCalledWith({
    customer: "customer",
    return_url: "https://example.test/settings",
  });
});

it("rejects billing changes from admins before contacting Stripe", async () => {
  workspace.mockResolvedValue({ role: "ADMIN", workspaceId: "workspace" });
  expect((await checkout(request())).status).toBe(403);
  expect((await portal()).status).toBe(403);
  expect(stripe.checkout.sessions.create).not.toHaveBeenCalled();
  expect(stripe.billingPortal.sessions.create).not.toHaveBeenCalled();
});

it.each([true, false])("stores the billing period for item-level and legacy Stripe data (item-level %s)", async (itemLevel) => {
  const period = { current_period_end: 1900000000 };
  stripe.webhooks.constructEvent.mockReturnValue({
    id: "event", type: "customer.subscription.updated",
    data: { object: {
      id: "subscription", customer: "customer", status: "active",
      metadata: { workspaceId: "workspace" },
      ...(!itemLevel && period),
      items: { data: [{ price: { id: "price_pro" }, ...(itemLevel && period) }] },
    } },
  });
  expect((await webhook(request())).status).toBe(200);
  expect(db.workspace.updateMany).toHaveBeenCalledWith(expect.objectContaining({
    data: expect.objectContaining({
      plan: "PRO", subscriptionStatus: "ACTIVE", currentPeriodEnd: new Date(1900000000000),
    }),
  }));
});
