import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/Card";
import { ContentPageWrapper } from "@/components/ContentPageWrapper";
import { CtaButtonLink } from "@/components/link";
import { registerUrl } from "@/constants";
import { createMetaTags } from "@/lib/createMetaTags";

const resources = [
  {
    title: "How to launch your first comment-to-DM campaign",
    description:
      "Choose one reel, one keyword, one promise, and one tracked link before adding complexity.",
  },
  {
    title: "Why official private replies beat scraping",
    description:
      "A plain-English guide to safer Instagram automation, Meta review, and rate-limit-aware delivery.",
  },
  {
    title: "CampaignCue vs generic DM automation",
    description:
      "The difference between an auto-reply feature and an Instagram Campaign OS with logs, templates, and reports.",
  },
];

export const Route = createFileRoute("/_layout/blog/")({
  head: () => ({
    meta: createMetaTags({
      title: "Resources | CampaignCue",
      description:
        "CampaignCue resources for Instagram comment-to-DM campaigns, templates, launch strategy, and agency reporting.",
      imagePath: "/images/default-og.svg",
      path: "/blog",
    }),
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <ContentPageWrapper className="max-w-5xl">
      <div className="flex flex-col gap-6">
        <h1>Resources for turning Instagram comments into campaigns</h1>
        <p className="max-w-3xl text-xl text-muted-foreground">
          The full editorial library is being rebuilt for CampaignCue. These
          launch topics are the first pillars for SEO, onboarding, and founder
          education.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {resources.map((resource) => (
          <Card key={resource.title} className="gap-4">
            <h2 className="text-2xl font-medium">{resource.title}</h2>
            <p>{resource.description}</p>
          </Card>
        ))}
      </div>
      <CtaButtonLink href={registerUrl} size="lg">
        Start free
      </CtaButtonLink>
    </ContentPageWrapper>
  );
}
