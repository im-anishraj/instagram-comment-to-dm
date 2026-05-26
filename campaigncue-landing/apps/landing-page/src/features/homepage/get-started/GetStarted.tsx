import { Card } from "@/components/Card";

const instructions = [
  {
    title: "Connect",
    eyebrow: "01",
    description:
      "Sign in with email, create your workspace, and connect one Instagram professional account.",
  },
  {
    title: "Campaign",
    eyebrow: "02",
    description:
      "Pick a reel, add keywords, write the private reply, and choose a template if you want speed.",
  },
  {
    title: "Measure",
    eyebrow: "03",
    description:
      "Watch live logs, skipped sends, failures, clicks, and monthly usage from one campaign view.",
  },
];

export const GetStarted = () => {
  return (
    <div className="flex flex-col gap-8">
      <h2>Start your first CampaignCue workflow</h2>
      <div className="flex flex-col md:flex-row max-w-7xl gap-2">
        {instructions.map((instruction) => (
          <InstructionCard key={instruction.title} {...instruction} />
        ))}
      </div>
    </div>
  );
};

const InstructionCard = ({
  eyebrow,
  title,
  description,
}: (typeof instructions)[number]) => {
  return (
    <Card className="flex flex-col gap-6 p-1.5 pb-6">
      <div className="grid aspect-[1.6/1] place-items-center rounded-xl bg-[#0B0D14] p-6 text-white">
        <div className="w-full rounded-2xl border border-white/10 bg-white/[0.06] p-4">
          <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
            {eyebrow}
          </span>
          <div className="mt-6 h-3 w-2/3 rounded-full bg-linear-to-r from-purple-400 to-pink-400" />
          <div className="mt-3 h-3 w-1/2 rounded-full bg-white/20" />
          <div className="mt-8 rounded-xl bg-white/10 p-3 text-sm">{title}</div>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-3">
        <h3 className="uppercase font-bold text-lg">{title}</h3>
        <p>{description}</p>
      </div>
    </Card>
  );
};
