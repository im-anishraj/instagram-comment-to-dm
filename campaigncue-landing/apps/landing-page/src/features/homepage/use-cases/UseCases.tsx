import { cn } from "@campaigncue/ui/lib/cn";
import { cx } from "@campaigncue/ui/lib/cva";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CampaignCueLogoFull } from "@/components/CampaignCueLogo";
import { CtaButtonLink } from "@/components/link";
import { Progress } from "@/components/Progress";
import { registerUrl } from "@/constants";

const useCases = [
  {
    label: "Lead magnets",
    keyword: "GUIDE",
    reply: "Sent the free launch checklist and tracked the click.",
    metric: "42 clicks",
    tone: "Creator offer",
  },
  {
    label: "Product drops",
    keyword: "LINK",
    reply: "Delivered the product URL with size and shipping context.",
    metric: "18% CTR",
    tone: "DTC launch",
  },
  {
    label: "Agency reports",
    keyword: "PRICE",
    reply: "Logged every sent, skipped, failed, and clicked outcome.",
    metric: "1 report",
    tone: "Client proof",
  },
] as const;

export const UseCases = ({ className }: { className?: string }) => {
  const [isAutoProgressEnabled, setIsAutoProgressEnabled] = useState(true);
  const [previousIndex, setPreviousIndex] = useState(0);
  const [currentUseCase, setCurrentUseCase] = useState<{
    index: number;
    value: number;
  }>({
    index: 0,
    value: 0,
  });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef);

  useEffect(() => {
    if (intervalRef.current || !isInView || !isAutoProgressEnabled) return;
    intervalRef.current = setInterval(() => {
      setCurrentUseCase((prev) => {
        setPreviousIndex(prev.index);
        if (prev.value < 100) {
          return { ...prev, value: prev.value + 1 };
        }
        return {
          index: prev.index === useCases.length - 1 ? 0 : prev.index + 1,
          value: 0,
        };
      });
    }, 100);

    return () => {
      if (!intervalRef.current) return;
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    };
  }, [isAutoProgressEnabled, isInView]);

  const selectUseCase = (index: number) => {
    setPreviousIndex(currentUseCase.index);
    setCurrentUseCase({ index, value: 0 });
    setIsAutoProgressEnabled(false);
    if (!intervalRef.current) return;
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const getProgressValue = (index: number) => {
    if (isAutoProgressEnabled) {
      if (currentUseCase.index === index) return currentUseCase.value;
      return;
    }
    if (currentUseCase.index === index) return 100;
    return;
  };

  const selectedUseCase = useCases[currentUseCase.index];

  return (
    <div
      className={cn("flex flex-col gap-16 md:gap-20 px-4 md:pt-10", className)}
      ref={containerRef}
    >
      <div className="flex flex-col items-center gap-20">
        <CampaignCueLogoFull width="120px" />
        <Cta />
      </div>
      <div className="flex flex-col items-center gap-4 md:12">
        <div className="flex items-end gap-4 md:gap-12">
          {useCases.map((useCase, index) => (
            <UsecaseTitle
              progressValue={getProgressValue(index)}
              onClick={() => selectUseCase(index)}
              key={useCase.label}
            >
              {useCase.label}
            </UsecaseTitle>
          ))}
        </div>
        <div className="relative isolate">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={currentUseCase.index}
              initial={{
                opacity: 0,
                x: previousIndex > currentUseCase.index ? -40 : 40,
              }}
              animate={{
                opacity: 1,
                x: 0,
                transition: {
                  duration: 0.25,
                  ease: "easeInOut",
                },
              }}
              exit={{
                opacity: 0,
                x: previousIndex > currentUseCase.index ? 40 : -40,
                transition: {
                  duration: 0.15,
                  ease: "easeIn",
                },
              }}
            >
              <figure className="border-2 border-border rounded-lg md:rounded-2xl overflow-hidden outline-4 md:outline-8 outline-gray-900 -outline-offset-[5px] md:-outline-offset-10 outline-solid md:mr-24">
                <CampaignBuilderMockup useCase={selectedUseCase} />
              </figure>
              <figure className="border-[0.5px] md:border-2 border-border rounded-xl md:rounded-4xl overflow-hidden outline-2 md:outline-8 outline-gray-900 -outline-offset-[2.5px] md:-outline-offset-10 outline-solid absolute right-0 -bottom-4 md:-bottom-10">
                <DmPreviewMockup useCase={selectedUseCase} />
              </figure>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const UsecaseTitle = ({
  children,
  progressValue,
  onClick,
}: {
  children: React.ReactNode;
  progressValue?: number;
  onClick?: () => void;
}) => (
  <button
    type="button"
    className="flex flex-col items-center gap-2 shrink-0 cursor-pointer hover:[&_h3]:opacity-100"
    onClick={onClick}
  >
    <h3
      className={cx(
        "text-lg font-medium transition-opacity duration-200 ease-out text-center",
        progressValue ? "opacity-100" : "opacity-50",
      )}
    >
      {children}
    </h3>
    <Progress value={progressValue ?? 0} className="w-12 rounded-full" />
  </button>
);

export const Cta = () => (
  <div className="flex flex-col gap-6 items-center">
    <p className="text-balance max-w-4xl md:text-center text-lg">
      Picture{" "}
      <span className="font-medium">
        an Instagram comment that never goes cold
      </span>
      : it can deliver a guide, send a product link, qualify demand, and show
      exactly which campaign created the click. Instagram attention disappears
      fast,{" "}
      <span className="font-medium">
        CampaignCue turns that intent into a trackable private conversation
      </span>
      .
    </p>
    <div className="w-full md:w-auto flex flex-col md:flex-row gap-4">
      <CtaButtonLink size="lg" href={registerUrl}>
        Start free
      </CtaButtonLink>
    </div>
  </div>
);

const CampaignBuilderMockup = ({
  useCase,
}: {
  useCase: (typeof useCases)[number];
}) => (
  <div className="flex aspect-[16/10] w-[min(88vw,920px)] flex-col bg-[#0B0D14] text-white md:w-[min(68vw,980px)]">
    <div className="flex items-center justify-between border-white/10 border-b px-4 py-3 md:px-6">
      <div className="flex items-center gap-3">
        <div className="size-3 rounded-full bg-[#FF4D8D]" />
        <span className="font-medium">CampaignCue Builder</span>
      </div>
      <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-emerald-200 text-xs">
        Active
      </span>
    </div>
    <div className="grid flex-1 grid-cols-[1fr_.9fr] gap-4 p-4 md:gap-6 md:p-6">
      <div className="flex flex-col gap-4 rounded-2xl bg-white/[0.06] p-4">
        <div>
          <p className="text-white/45 text-xs uppercase">Instagram reel</p>
          <h3 className="mt-1 text-xl">Summer launch campaign</h3>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/20 p-3">
            <p className="text-white/45 text-xs">Keyword</p>
            <p className="mt-1 font-display text-3xl">{useCase.keyword}</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/20 p-3">
            <p className="text-white/45 text-xs">Campaign type</p>
            <p className="mt-1 font-medium">{useCase.tone}</p>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-black/20 p-3">
          <p className="text-white/45 text-xs">Private reply</p>
          <p className="mt-2 text-sm text-white/80">{useCase.reply}</p>
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-2xl bg-linear-to-br from-fuchsia-500/20 via-purple-500/10 to-orange-500/20 p-4">
        <div className="grid gap-3">
          {["Webhook received", "Keyword matched", "Private reply queued"].map(
            (step) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-2"
              >
                <span className="size-2 rounded-full bg-emerald-300" />
                <span className="text-sm">{step}</span>
              </div>
            ),
          )}
        </div>
        <div className="rounded-2xl bg-black/30 p-4">
          <p className="text-white/45 text-xs">Current result</p>
          <p className="font-display text-4xl">{useCase.metric}</p>
        </div>
      </div>
    </div>
  </div>
);

const DmPreviewMockup = ({
  useCase,
}: {
  useCase: (typeof useCases)[number];
}) => (
  <div className="flex h-56 w-24 flex-col gap-2 bg-[#111318] p-2 text-white md:h-[520px] md:w-64 md:p-4">
    <div className="mx-auto h-1 w-8 rounded-full bg-white/20 md:h-1.5 md:w-16" />
    <div className="mt-2 flex flex-col gap-2 md:mt-6 md:gap-4">
      <div className="self-start rounded-2xl rounded-tl-md bg-white/10 p-2 text-[9px] md:p-3 md:text-sm">
        Commented "{useCase.keyword.toLowerCase()}" on your reel.
      </div>
      <div className="self-end rounded-2xl rounded-tr-md bg-linear-to-br from-[#8B5CF6] to-[#FF4D8D] p-2 text-[9px] md:p-3 md:text-sm">
        {useCase.reply}
      </div>
      <div className="self-end rounded-xl border border-white/10 bg-white/5 p-2 text-[8px] md:p-3 md:text-xs">
        Tracked link attached
      </div>
    </div>
    <div className="mt-auto rounded-xl bg-white/10 px-2 py-1 text-[8px] text-white/50 md:px-3 md:py-2 md:text-xs">
      Delivered by CampaignCue
    </div>
  </div>
);
