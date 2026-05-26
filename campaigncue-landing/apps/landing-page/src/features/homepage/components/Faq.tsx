import { buttonVariants } from "@campaigncue/ui/components/Button";
import { ArrowDown01Icon } from "@campaigncue/ui/icons/ArrowDown01Icon";
import { ArrowUp01Icon } from "@campaigncue/ui/icons/ArrowUp01Icon";
import { cn } from "@campaigncue/ui/lib/cn";
import { motion } from "motion/react";
import { type ReactNode, useState } from "react";
import { TextLink } from "@/components/link";
import { docsUrl } from "../../../constants";

const data = [
  {
    title: "What does the free plan include?",
    content: (
      <>
        The <span className="font-bold">Free</span> plan includes 1 automation
        and 100 DMs per month, which is enough to test one reel, one keyword
        campaign, and the full delivery/logging loop. Pro adds 10 automations
        and 2,000 DMs per month for $19/mo.
      </>
    ),
  },
  {
    title: "Does CampaignCue use the official Instagram API?",
    content: (
      <>
        Yes. CampaignCue is designed around Meta webhook events and Instagram
        private reply behavior. It does not ask businesses to share Instagram
        passwords, run browser automation, or scrape comments.
      </>
    ),
  },
  {
    title: "Will it automatically DM every commenter?",
    content: (
      <>
        No. CampaignCue matches the comment against your active campaign rules,
        checks plan limits, dedupes the automation/comment pair, and then queues
        one compliant private reply only when the campaign should send.
      </>
    ),
  },
  {
    title: "What makes this different from Manychat-style automation?",
    content: (
      <>
        CampaignCue is positioned as an Instagram Campaign OS, not just an
        auto-reply toggle. The roadmap emphasizes campaign templates, tracked
        links, live logs, client reports, agency workspaces, and transparent
        delivery states for teams that need proof of performance.
      </>
    ),
  },
  {
    title: "What do I need before launching publicly?",
    content: (
      <p>
        You need a Meta app with the required Instagram permissions, a connected
        Instagram professional account, Stripe configuration for paid plans, and
        production infrastructure for the web app, worker, Postgres, and Redis.
        <br />
        <br />
        See the{" "}
        <TextLink href={docsUrl} target="_blank">
          documentation
        </TextLink>{" "}
        for setup and review-readiness guidance.
      </p>
    ),
  },
];

export const Faq = () => {
  return (
    <div className="flex flex-col gap-8 max-w-4xl">
      <h2>FAQ</h2>
      <div className="flex flex-col gap-2">
        {data.map(({ title, content }) => (
          <Question key={title} title={title}>
            {content}
          </Question>
        ))}
      </div>
    </div>
  );
};

const Question = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <details
      className="p-4 rounded-xl bg-card text-card-foreground cursor-pointer"
      onToggle={(e) => setIsOpen((e.target as HTMLDetailsElement).open)}
    >
      <summary className="font-display font-medium text-2xl flex justify-between list-none md:gap-12">
        {title}
        <span
          className={cn(
            buttonVariants({ variant: "secondary", size: "icon" }),
            "shrink-0 [&_svg]:size-6",
          )}
        >
          {isOpen ? <ArrowUp01Icon className="size-8" /> : <ArrowDown01Icon />}
        </span>
      </summary>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.4, type: "spring", bounce: 0.15 }}
      >
        <hr className="my-4" />
        {children}
      </motion.div>
    </details>
  );
};
