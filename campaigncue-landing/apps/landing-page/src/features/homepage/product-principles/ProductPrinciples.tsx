import { buttonVariants } from "@campaigncue/ui/components/Button";
import { ArrowDown01Icon } from "@campaigncue/ui/icons/ArrowDown01Icon";
import { ArrowUp01Icon } from "@campaigncue/ui/icons/ArrowUp01Icon";
import { cn } from "@campaigncue/ui/lib/cn";
import { motion } from "motion/react";
import { useId, useState } from "react";

const data = [
  {
    title: "Campaign-first workflow",
    content:
      "CampaignCue starts where Instagram teams actually work: a reel, a keyword, a promise, and a follow-up message. Each campaign has clear limits, delivery state, tracked links, and reporting built around business outcomes.",
  },
  {
    title: "Meta-compliant delivery",
    content:
      "Private replies are sent from comment IDs through official Instagram API behavior. That keeps the product review-ready, avoids scraping, and gives teams a safer foundation than unofficial browser automation.",
  },
  {
    title: "Automation with guardrails",
    content:
      "Keyword matching, duplicate prevention, monthly usage limits, and rate-limit-aware queues help teams move fast without losing control of who receives what message.",
  },
  {
    title: "Agency-ready by design",
    content:
      "Campaigns, logs, templates, workspaces, and reports are shaped for agencies that need repeatable delivery and proof, not just a single automation toggle.",
  },
  {
    title: "Built for compounding growth",
    content:
      "Every launch teaches the next one: top keywords, best reply angles, link clicks, failed sends, and campaign templates become reusable assets across your Instagram growth system.",
  },
];

export const ProductPrinciples = () => {
  const [openedIndex, setOpenedIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    if (openedIndex === index) return;
    setOpenedIndex(index);
  };

  return (
    <div className="flex flex-col gap-8 max-w-7xl w-full">
      <h2>The operating principles behind CampaignCue</h2>
      <div className="flex md:bg-white rounded-2xl gap-4 p-2 items-start border">
        <div className="flex flex-col gap-2 md:gap-0 md:pl-4 w-full">
          {data.map(({ title, content }, index) => (
            <Principle
              key={title}
              title={title}
              content={content}
              isOpened={index === openedIndex}
              isLastItem={index === data.length - 1}
              onClick={() => toggleIndex(index)}
            />
          ))}
        </div>
        <div className="hidden min-h-[420px] w-full max-w-lg place-items-center rounded-2xl bg-[#0B0D14] p-8 text-white md:grid">
          <div className="w-full rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-medium">Campaign control</span>
              <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-emerald-200 text-sm">
                Healthy
              </span>
            </div>
            <div className="mt-10 grid gap-4">
              {["Meta webhook", "Token refresh", "Plan limits"].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3"
                >
                  <span>{item}</span>
                  <span className="size-3 rounded-full bg-emerald-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Principle = ({
  title,
  content,
  isOpened,
  isLastItem,
  onClick,
}: {
  title: string;
  content: string;
  isOpened: boolean;
  isLastItem: boolean;
  onClick: () => void;
}) => {
  const contentId = useId();

  return (
    <div className="rounded-xl md:rounded-none md:px-0 bg-white border md:border-0 border-border">
      <button
        type="button"
        className="w-full px-4 py-4 font-display font-medium text-2xl flex flex-col items-stretch gap-3 text-left cursor-pointer"
        aria-expanded={isOpened}
        aria-controls={contentId}
        onClick={onClick}
      >
        <span className="flex justify-between">
          {title}
          <span
            className={cn(
              buttonVariants({ variant: "secondary", size: "icon" }),
              "shrink-0 [&_svg]:size-6",
            )}
          >
            {isOpened ? (
              <ArrowUp01Icon className="size-8" />
            ) : (
              <ArrowDown01Icon />
            )}
          </span>
        </span>
      </button>
      {isLastItem ? null : <hr className="hidden md:block mx-4" />}
      <motion.div
        id={contentId}
        className="overflow-hidden"
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: isOpened ? "auto" : 0,
          opacity: isOpened ? 1 : 0,
        }}
        transition={{ duration: 0.4, type: "spring", bounce: 0.15 }}
      >
        <hr className="mb-4 md:hidden mx-4 border-border" />
        <p className="py-4 mx-4">{content}</p>
      </motion.div>
    </div>
  );
};
