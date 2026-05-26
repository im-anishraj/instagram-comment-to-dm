import { createFileRoute } from "@tanstack/react-router";
import { Card } from "@/components/Card";
import { ContentPageWrapper } from "@/components/ContentPageWrapper";
import { CtaButtonLink } from "@/components/link";
import { registerUrl } from "@/constants";
import { createMetaTags } from "@/lib/createMetaTags";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Validate your first comment-to-DM workflow.",
    features: ["1 automation", "100 DMs/month", "Campaign logs"],
  },
  {
    name: "Pro",
    price: "$19/mo",
    description: "Run weekly campaigns for one brand or creator business.",
    features: ["10 automations", "2,000 DMs/month", "Tracked links"],
    highlighted: true,
  },
  {
    name: "Agency",
    price: "$49/mo",
    description: "Manage more campaigns, clients, and launch reporting.",
    features: [
      "Unlimited automations",
      "10,000 DMs/month",
      "Shareable reports",
    ],
  },
];

export const Route = createFileRoute("/_layout/pricing")({
  head: () => ({
    meta: createMetaTags({
      title: "Pricing | CampaignCue",
      description:
        "Simple CampaignCue pricing for Instagram comment-to-DM campaigns.",
      imagePath: "/images/default-og.svg",
      path: "/pricing",
    }),
  }),
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <ContentPageWrapper>
      <div className="flex w-full max-w-7xl flex-col items-center gap-12">
        <div className="flex max-w-3xl flex-col gap-4 text-center">
          <h1>Simple pricing for Instagram campaigns that pay back</h1>
          <p className="text-xl text-muted-foreground">
            Start free, upgrade when you need more automations, higher monthly
            DM volume, tracked links, and agency reporting.
          </p>
        </div>
        <div className="grid w-full gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.highlighted
                  ? "relative gap-6 border-primary shadow-2xl shadow-primary/20"
                  : "gap-6"
              }
            >
              {plan.highlighted && (
                <span className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                  Recommended
                </span>
              )}
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-medium">{plan.name}</h2>
                <p>{plan.description}</p>
              </div>
              <div className="font-display text-5xl font-medium">
                {plan.price}
              </div>
              <ul className="flex flex-col gap-2">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <CtaButtonLink
                href={registerUrl}
                size="lg"
                variant={plan.highlighted ? "default" : "secondary"}
              >
                Start {plan.name.toLowerCase()}
              </CtaButtonLink>
            </Card>
          ))}
        </div>
      </div>
    </ContentPageWrapper>
  );
}
