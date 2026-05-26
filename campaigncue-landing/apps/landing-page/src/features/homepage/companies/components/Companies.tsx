import { Badge } from "@campaigncue/ui/components/Badge";
import { CheckmarkSquare02Icon } from "@campaigncue/ui/icons/CheckmarkSquare02Icon";

const trustSignals = [
  "Official Meta API workflow",
  "No scraping or password sharing",
  "Rate-limit aware queue",
  "Encrypted token storage",
  "Stripe-ready subscriptions",
  "Agency reporting model",
];

export const Companies = () => (
  <div className="flex w-full max-w-7xl flex-col items-center gap-6 px-4 md:gap-10">
    <h2 className="max-w-5xl text-center font-medium">
      Built for serious Instagram operators, not risky engagement hacks
    </h2>
    <div className="grid w-full grid-cols-1 gap-3 md:grid-cols-3">
      {trustSignals.map((signal) => (
        <Badge
          key={signal}
          variant="secondary"
          className="justify-center gap-2 rounded-2xl border bg-white px-4 py-3 text-base"
        >
          <CheckmarkSquare02Icon className="size-4 text-primary" />
          {signal}
        </Badge>
      ))}
    </div>
  </div>
);
