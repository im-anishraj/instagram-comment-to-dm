import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db/client";
import { withWorkspaceLock } from "@/lib/db/workspace-lock";
import { getBaseUrl } from "@/lib/env";
import { canConnectInstagramAccount } from "@/lib/instagram-accounts";
import { getLongLivedToken, getUserInfo, subscribeInstagramAccountToWebhooks } from "@/lib/meta/client";
import {
  encryptToken,
  exchangeCodeForToken,
  verifyOAuthState,
} from "@/lib/meta/oauth";
import { canManageWorkspace } from "@/lib/workspace-access";

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code");
  const error = request.nextUrl.searchParams.get("error");
  const state = verifyOAuthState(request.nextUrl.searchParams.get("state"));
  const baseUrl = getBaseUrl();

  if (error) {
    return NextResponse.redirect(`${baseUrl}/settings?instagram=denied`);
  }

  if (!code || !state) {
    return NextResponse.redirect(`${baseUrl}/settings?instagram=invalid`);
  }

  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.redirect(`${baseUrl}/login`);
  }

  const membership = await prisma.workspaceMember.findFirst({
    where: {
      workspaceId: state.workspaceId,
      userId: session.user.id,
    },
    include: {
      workspace: {
        select: {
          plan: true,
          subscriptionStatus: true,
        },
      },
    },
  });

  if (!membership || !canManageWorkspace(membership.role)) {
    return NextResponse.redirect(`${baseUrl}/settings?instagram=forbidden`);
  }

  try {
    const redirectUri = `${baseUrl}/api/instagram/callback`;
    const { accessToken: shortLivedToken } = await exchangeCodeForToken(
      code,
      redirectUri
    );
    const { accessToken: longLivedToken, expiresIn } =
      await getLongLivedToken(shortLivedToken);
    const userInfo = await getUserInfo(longLivedToken);
    const accountInput = {
      workspaceId: state.workspaceId,
      plan: membership.workspace.plan,
      subscriptionStatus: membership.workspace.subscriptionStatus,
      instagramId: userInfo.id,
    };
    const connection = await canConnectInstagramAccount(accountInput);

    if (!connection.allowed) {
      const reason =
        connection.reason === "already_connected"
          ? "already_connected"
          : "account_limit";
      return NextResponse.redirect(`${baseUrl}/settings?instagram=${reason}`);
    }

    const encryptedToken = encryptToken(longLivedToken);
    const tokenExpiresAt = new Date(Date.now() + expiresIn * 1000);

    let webhookSubscribed = false;
    try {
      const subscription = await subscribeInstagramAccountToWebhooks(
        userInfo.id,
        longLivedToken
      );
      webhookSubscribed = Boolean(subscription.success);
    } catch (subscriptionError) {
      console.warn(
        "[Instagram Callback] Webhook subscription failed:",
        subscriptionError
      );
    }

    return await withWorkspaceLock(state.workspaceId, async (tx) => {
      const current = await canConnectInstagramAccount(accountInput, tx);
      if (!current.allowed) {
        const reason = current.reason === "already_connected" ? "already_connected" : "account_limit";
        return NextResponse.redirect(`${baseUrl}/settings?instagram=${reason}`);
      }

      const profile = {
        username: userInfo.username,
        name: userInfo.name,
        accessToken: encryptedToken,
        tokenExpiresAt,
        webhookSubscribed,
      };
      const identity = { instagramId: userInfo.id, workspaceId: state.workspaceId };
      await tx.instagramAccount.upsert({
        where: identity,
        create: { ...identity, ...profile },
        update: profile,
      });

      return NextResponse.redirect(`${baseUrl}/dashboard?connected=true`);
    });
  } catch (err) {
    console.error("[Instagram Callback] Error:", err);
    return NextResponse.redirect(`${baseUrl}/settings?instagram=failed`);
  }
}
