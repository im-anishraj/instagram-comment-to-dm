import { Button } from "@campaigncue/ui/components/Button";
import { Cancel01Icon } from "@campaigncue/ui/icons/Cancel01Icon";
import { PlusSignIcon } from "@campaigncue/ui/icons/PlusSignIcon";
import { cn } from "@campaigncue/ui/lib/cn";
import { cx } from "@campaigncue/ui/lib/cva";
import { motion } from "motion/react";
import { useState } from "react";
import { MotionCard } from "@/components/motion-wrappers";

const isDefined = <T,>(value: T | null | undefined): value is T =>
  value !== null && value !== undefined;

const isNotDefined = <T,>(value: T | null | undefined) => !isDefined(value);

const departments = [
  {
    title: "Agencies",
    sub: "Run comment-to-DM campaigns across clients with cleaner reporting.",
    bulletPoints: [
      {
        main: "Client campaigns",
        sub: "Separate offers, keywords, logs, and reports by workspace and Instagram account.",
      },
      {
        main: "Proof of work",
        sub: "Show sent, skipped, failed, and clicked outcomes without screenshots or manual spreadsheets.",
      },
      {
        main: "Reusable templates",
        sub: "Clone campaign recipes for giveaways, launches, price replies, and DM funnels.",
      },
    ],
    accent: "from-fuchsia-500/35 to-purple-500/20",
  },
  {
    title: "DTC brands",
    sub: "Capture buying intent from reels before shoppers bounce.",
    bulletPoints: [
      {
        main: "Product links",
        sub: "Send the right link when someone comments price, link, color, size, or restock.",
      },
      {
        main: "Launch lists",
        sub: "Turn pre-launch comments into owned follow-up audiences and tracked clicks.",
      },
      {
        main: "DM visibility",
        sub: "Know which comments were skipped by limits, keywords, or delivery issues.",
      },
    ],
    accent: "from-orange-500/35 to-rose-500/20",
  },
  {
    title: "Creators",
    sub: "Sell guides, courses, drops, and services without living in the inbox.",
    bulletPoints: [
      {
        main: "Lead magnets",
        sub: "Send guides, checklists, promo links, or waitlists when followers comment a trigger word.",
      },
      {
        main: "Offer testing",
        sub: "Compare keywords and reply copy across reels to see which campaign gets clicks.",
      },
      {
        main: "Safer automation",
        sub: "Use official private replies and usage limits instead of brittle unofficial tools.",
      },
    ],
    accent: "from-emerald-500/30 to-cyan-500/20",
  },
] as const;

export const ForEveryDepartment = () => {
  const [openedDepartmentIndex, setOpenedDepartmentIndex] = useState<number>();
  const [lastOpenedDepartmentIndex, setLastOpenedDepartmentIndex] = useState<
    number | undefined
  >();

  const openedDepartment = isDefined(openedDepartmentIndex)
    ? departments[openedDepartmentIndex]
    : undefined;

  return (
    <>
      <div className="w-full gap-12 flex flex-col max-w-7xl">
        <div className="flex flex-col gap-4">
          <h2>Designed for teams that grow through Instagram</h2>
          <p className="text-gray-11 font-normal">
            CampaignCue adapts to agency retainers, social commerce, creator
            funnels, coaching launches, and local service demand.
          </p>
        </div>
        <div className="flex isolate flex-col gap-4 md:gap-6 md:flex-row">
          {departments.map((department, index) => (
            <DepartmentCard
              key={department.title}
              department={department}
              index={index}
              onClick={() => {
                setOpenedDepartmentIndex(index);
              }}
              openedDepartmentIndex={openedDepartmentIndex}
              lastOpenedDepartmentIndex={lastOpenedDepartmentIndex}
            />
          ))}
        </div>
      </div>
      {openedDepartment && (
        <div className="fixed size-full inset-0 flex justify-center items-center">
          <button
            type="button"
            aria-label="Close department details"
            className="bg-background/80 absolute inset-0 animate-in fade-in duration-350"
            onClick={() => {
              setLastOpenedDepartmentIndex(openedDepartmentIndex);
              setOpenedDepartmentIndex(undefined);
            }}
          />
          <OpenedDepartmentCard
            className="absolute"
            department={openedDepartment}
            index={openedDepartmentIndex as number}
            onClose={() => {
              setLastOpenedDepartmentIndex(openedDepartmentIndex);
              setOpenedDepartmentIndex(undefined);
            }}
          />
        </div>
      )}
    </>
  );
};

const DepartmentCard = ({
  department,
  index,
  onClick,
  openedDepartmentIndex,
  lastOpenedDepartmentIndex,
}: {
  department: (typeof departments)[number];
  lastOpenedDepartmentIndex: number | undefined;
  index: number;
  onClick: () => void;
  openedDepartmentIndex: number | undefined;
  className?: string;
}) => (
  <MotionCard
    layoutId={`dep-${index}`}
    className={cx(
      "p-2 relative isolate cursor-pointer hover:brightness-110 transition-[filter] duration-350",
      lastOpenedDepartmentIndex === index &&
        isNotDefined(openedDepartmentIndex) &&
        "z-10",
    )}
    onClick={() => {
      if (isDefined(openedDepartmentIndex)) return;
      onClick();
    }}
    role="button"
    tabIndex={0}
    onKeyDown={(event) => {
      if (event.target !== event.currentTarget) return;
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      if (isDefined(openedDepartmentIndex)) return;
      onClick();
    }}
  >
    <motion.figure layoutId={`dep-${index}-img`}>
      <DepartmentVisual department={department} />
    </motion.figure>
    <div className="flex flex-col px-2 pb-4 gap-3">
      <motion.h2
        layoutId={`dep-${index}-heading`}
        className="text-3xl font-medium"
        layout="position"
      >
        {department.title}
      </motion.h2>
      <motion.p
        layoutId={`dep-${index}-desc`}
        className="pr-10"
        layout="position"
      >
        {department.sub}
      </motion.p>
    </div>
    {openedDepartmentIndex !== index && (
      <Button
        aria-label="Expand department"
        variant="outline"
        size="icon"
        className="rounded-full p-0 w-6 h-6 absolute bottom-4 right-4"
      >
        <PlusSignIcon />
      </Button>
    )}
  </MotionCard>
);

const OpenedDepartmentCard = ({
  department,
  index,
  className,
  onClose,
}: {
  department: (typeof departments)[number];
  index: number;
  className?: string;
  onClose: () => void;
}) => (
  <MotionCard
    className={cn("mx-4 p-2 max-w-xl", className)}
    layoutId={`dep-${index}`}
  >
    <div className="gap-4 flex flex-col">
      <Button
        aria-label="Close department"
        variant="secondary"
        size="icon"
        className="absolute top-4 right-4 animate-in slide-in-from-bottom-10 fade-in duration-350 delay-500 fill-mode-both"
        onClick={onClose}
      >
        <Cancel01Icon />
      </Button>
      <motion.figure layoutId={`dep-${index}-img`}>
        <DepartmentVisual department={department} />
      </motion.figure>
      <div className="flex flex-col gap-8 pb-4 px-2">
        <div className="flex flex-col gap-3">
          <motion.h2
            className="text-3xl font-medium"
            layoutId={`dep-${index}-heading`}
            layout="position"
          >
            {department.title}
          </motion.h2>
          <motion.p layoutId={`dep-${index}-desc`} layout="position">
            {department.sub}
          </motion.p>
        </div>
        <ul className="flex flex-col gap-4 pl-4 list-inside list-disc">
          {department.bulletPoints.map((bulletPoint, _index) => (
            <li
              className="text-md"
              key={`${bulletPoint.main}-${bulletPoint.sub}`}
            >
              <span className="font-medium">{bulletPoint.main}:</span>{" "}
              {bulletPoint.sub}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </MotionCard>
);

const DepartmentVisual = ({
  department,
}: {
  department: (typeof departments)[number];
}) => (
  <div
    className={cn(
      "grid aspect-[2.1/1] place-items-center rounded-xl bg-linear-to-br p-6",
      department.accent,
    )}
  >
    <div className="grid w-full max-w-md gap-3 rounded-2xl border border-white/15 bg-black/35 p-4 text-white shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="font-medium">{department.title}</span>
        <span className="rounded-full bg-white/15 px-2 py-1 text-xs">Live</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {department.bulletPoints.map((item) => (
          <div key={item.main} className="rounded-xl bg-white/10 p-3">
            <p className="text-[10px] text-white/50 uppercase">{item.main}</p>
            <div className="mt-3 h-2 rounded-full bg-white/30" />
          </div>
        ))}
      </div>
    </div>
  </div>
);
