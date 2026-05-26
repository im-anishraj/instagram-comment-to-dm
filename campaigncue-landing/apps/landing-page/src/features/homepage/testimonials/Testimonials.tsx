import { Card } from "@/components/Card";
import { CtaButtonLink } from "@/components/link";
import { registerUrl } from "@/constants";

const proofCards = [
  {
    title: "Private reply semantics",
    content:
      "CampaignCue is designed around comment-triggered Instagram private replies using comment IDs, not risky commenter scraping.",
  },
  {
    title: "Retry-safe logs",
    content:
      "Each automation and comment resolves into one durable log, so retries do not create confusing duplicate outcomes.",
  },
  {
    title: "Usage-aware growth",
    content:
      "Plans enforce automation limits and monthly DM quotas, protecting delivery quality and SaaS margins as campaigns scale.",
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "For testing your first comment-to-DM campaign.",
    features: ["1 automation", "100 DMs/month", "Campaign logs"],
  },
  {
    name: "Pro",
    price: "$19/mo",
    description: "For creators and brands running campaigns every week.",
    features: ["10 automations", "2,000 DMs/month", "Tracked links"],
    highlighted: true,
  },
  {
    name: "Agency",
    price: "$49/mo",
    description:
      "For teams managing clients, reporting, and high-volume drops.",
    features: ["Unlimited automations", "10,000 DMs/month", "Client reports"],
  },
];

export const Testimonials = () => {
  return (
    <div className="flex w-full max-w-7xl flex-col items-center gap-12">
      <div className="flex max-w-3xl flex-col gap-4 md:text-center">
        <h2>Launch-ready proof, honest by design</h2>
        <p>
          We are not showing borrowed customer logos or fake testimonials.
          CampaignCue earns trust through visible delivery rules, transparent
          limits, and campaign data your team can inspect.
        </p>
      </div>

      <div className="grid w-full gap-3 md:grid-cols-3">
        {proofCards.map((proof) => (
          <Card key={proof.title} className="gap-3">
            <h3 className="text-2xl font-medium">{proof.title}</h3>
            <p>{proof.content}</p>
          </Card>
        ))}
      </div>

      <div className="grid w-full gap-3 md:grid-cols-3">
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
                Best for launch
              </span>
            )}
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-medium">{plan.name}</h3>
              <p>{plan.description}</p>
            </div>
            <div className="font-display text-5xl font-medium">
              {plan.price}
            </div>
            <ul className="flex flex-col gap-2">
              {plan.features.map((feature) => (
                <li key={feature} className="text-sm text-muted-foreground">
                  {feature}
                </li>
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
  );
};
