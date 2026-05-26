import { createFileRoute, redirect } from "@tanstack/react-router";
import { ContentPageWrapper } from "@/components/ContentPageWrapper";
import { createMetaTags } from "@/lib/createMetaTags";

const pages = {
  "privacy-policy": {
    title: "CampaignCue Privacy Policy",
    description:
      "Draft privacy policy for CampaignCue's hosted Instagram campaign SaaS.",
    sections: [
      "CampaignCue helps businesses connect Instagram professional accounts, create keyword campaigns, receive comment webhook events, send compliant private replies, and measure campaign outcomes.",
      "We may process account email addresses, workspace settings, connected Instagram metadata, encrypted access tokens, campaign configuration, webhook event identifiers, delivery logs, tracked link clicks, billing identifiers, and operational logs.",
      "Workspace owners can disconnect Instagram, delete campaigns, manage billing, and request deletion of account data. This draft should be reviewed by counsel before public launch.",
    ],
  },
  "terms-of-service": {
    title: "CampaignCue Terms of Service",
    description:
      "Draft terms for CampaignCue accounts, campaigns, and billing.",
    sections: [
      "CampaignCue is a hosted platform for Instagram comment-to-DM campaigns. Users are responsible for connecting only Instagram accounts they are authorized to manage.",
      "Users are responsible for campaign content and must not use CampaignCue for spam, deceptive messages, illegal offers, or content that violates Meta policies or applicable law.",
      "Paid plans are provisioned through Stripe. Plan access, usage limits, cancellations, and failed-payment handling are controlled by subscription status and CampaignCue billing rules.",
    ],
  },
  "business-continuity": {
    title: "CampaignCue Security And Continuity",
    description:
      "CampaignCue reliability, security, and launch-readiness principles.",
    sections: [
      "The target deployment model uses a Next.js web app, Postgres, Redis/BullMQ, a persistent worker, Stripe subscriptions, and scheduled token maintenance.",
      "Reliability principles include stable job IDs, idempotent logs, encrypted Instagram tokens, worker/web separation, plan-limit enforcement, and visible failed or skipped sends.",
      "Public launch depends on configured production infrastructure, Stripe webhook testing, Meta App Review approval or approved test accounts, monitoring, legal review, and support processes.",
    ],
  },
} as const;

export const Route = createFileRoute("/_layout/$slug")({
  loader: async ({ params }) => {
    const page = pages[params.slug as keyof typeof pages];
    if (!page) throw redirect({ to: "/" });
    return { page, slug: params.slug };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? createMetaTags({
          title: `${loaderData.page.title} | CampaignCue`,
          description: loaderData.page.description,
          imagePath: "/images/default-og.svg",
          path: `/${loaderData.slug}`,
        })
      : [],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  const { page } = Route.useLoaderData();
  return (
    <ContentPageWrapper className="max-w-3xl">
      <article className="flex flex-col gap-6">
        <h1>{page.title}</h1>
        <p className="text-xl text-muted-foreground">{page.description}</p>
        {page.sections.map((section) => (
          <p key={section}>{section}</p>
        ))}
      </article>
    </ContentPageWrapper>
  );
}
