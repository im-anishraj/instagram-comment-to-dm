import { CtaButtonLink } from "@/components/link";
import { registerUrl } from "../../../constants";

const stats = [
  {
    stat: "<60s",
    label: "to create a keyword campaign",
  },
  {
    stat: "1 log",
    label: "per automation and comment",
  },
  {
    stat: "24/7",
    label: "queue-backed delivery visibility",
  },
];

export const JoinTheCommunity = () => (
  <div className="flex w-full max-w-7xl flex-col rounded-2xl border bg-card">
    <div className="relative isolate flex overflow-hidden rounded-2xl p-6 pt-12 md:rounded-b-none md:pb-12 dark">
      <div className="mx-auto flex max-w-4xl flex-col gap-12 md:items-center">
        <div className="flex flex-col gap-6 text-balance md:text-center">
          <h2 className="text-gray-12">
            From viral reel to measurable revenue, without manual inbox chaos
          </h2>
          <p className="text-gray-11">
            CampaignCue gives teams a repeatable launch system: comments enter
            through Meta webhooks, keyword rules decide the campaign, private
            replies send through the queue, and every outcome is visible in logs
            and reports.
          </p>
        </div>
        <CtaButtonLink size="lg" href={registerUrl}>
          Launch your first campaign
        </CtaButtonLink>
      </div>
    </div>
    <div className="grid gap-6 p-6 md:grid-cols-3 md:p-8">
      {stats.map(({ stat, label }) => (
        <div
          key={label}
          className="flex flex-col items-center gap-2 text-center"
        >
          <span className="font-display text-4xl font-medium">{stat}</span>
          <span className="text-gray-11">{label}</span>
        </div>
      ))}
    </div>
  </div>
);
