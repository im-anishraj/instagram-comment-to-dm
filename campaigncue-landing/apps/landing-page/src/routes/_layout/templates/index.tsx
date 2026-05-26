import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/Card";
import { ContentPageWrapper } from "@/components/ContentPageWrapper";
import { CtaButtonLink } from "@/components/link";
import { currentBaseUrl, registerUrl } from "@/constants";
import { createMetaTags } from "@/lib/createMetaTags";

const templates = [
  {
    name: "Lead Magnet Reel",
    trigger: "Comment GUIDE",
    summary:
      "Send a checklist, PDF, or free resource when followers comment a keyword.",
    bestFor: "Creators, coaches, agencies",
  },
  {
    name: "Product Link Drop",
    trigger: "Comment LINK",
    summary:
      "Reply with a tracked product link from a launch reel or catalog post.",
    bestFor: "DTC brands, boutiques, launches",
  },
  {
    name: "Price Reply Campaign",
    trigger: "Comment PRICE",
    summary:
      "Send pricing context, FAQs, and a next-step link without manual inbox triage.",
    bestFor: "Services, courses, local businesses",
  },
  {
    name: "Waitlist Launch",
    trigger: "Comment WAITLIST",
    summary:
      "Capture demand before a drop and prove which content created signups.",
    bestFor: "Founders, creators, product teams",
  },
  {
    name: "Agency Client Report",
    trigger: "Track every send",
    summary:
      "Package campaign outcomes into a clean client-facing report workflow.",
    bestFor: "Social agencies and consultants",
  },
  {
    name: "Flash Sale DM",
    trigger: "Comment DEAL",
    summary:
      "Deliver a time-sensitive offer while monitoring monthly usage and failures.",
    bestFor: "Commerce teams and launch operators",
  },
];

export const Route = createFileRoute("/_layout/templates/")({
  head: () => ({
    meta: createMetaTags({
      title: "Instagram Campaign Templates | CampaignCue",
      description:
        "Browse CampaignCue templates for Instagram comment-to-DM lead magnets, product drops, price replies, and agency reports.",
      imagePath: "/images/default-og.svg",
      path: "/templates",
    }),
    links: [{ rel: "canonical", href: `${currentBaseUrl}/templates` }],
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <ContentPageWrapper>
      <div className="flex w-full max-w-7xl flex-col gap-12">
        <div className="flex max-w-3xl flex-col gap-4">
          <h1>Campaign templates for Instagram revenue moments</h1>
          <p className="text-xl text-muted-foreground">
            Start with proven comment triggers, reply angles, and measurement
            patterns for launches, lead magnets, price replies, and client
            campaigns.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {templates.map((template) => (
            <Card key={template.name} className="gap-5">
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium uppercase text-primary">
                  {template.trigger}
                </span>
                <h2 className="text-2xl font-medium">{template.name}</h2>
              </div>
              <p>{template.summary}</p>
              <p className="text-sm text-muted-foreground">
                Best for: {template.bestFor}
              </p>
              <CtaButtonLink href={registerUrl} size="lg">
                Clone template
              </CtaButtonLink>
            </Card>
          ))}
        </div>
      </div>
    </ContentPageWrapper>
  );
}
