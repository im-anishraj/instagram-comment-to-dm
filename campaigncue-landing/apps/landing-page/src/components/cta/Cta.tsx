import { cn } from "@campaigncue/ui/lib/cn";
import { CampaignCueLogo } from "@/components/CampaignCueLogo";
import { registerUrl } from "@/constants";
import { CtaButtonLink } from "../link";

export type CtaProps = {
  className?: string;
  children?: React.ReactNode;
  buttonLabel?: string;
  isLogoDisplayed?: boolean;
};
export const Cta = ({
  className,
  children = "Ready to turn Instagram comments into campaigns you can measure?",
  buttonLabel = "Start free",
  isLogoDisplayed = true,
}: CtaProps) => {
  return (
    <div
      className={cn(
        "dark rounded-2xl flex gap-12 py-12 px-4 items-center max-w-7xl w-full",
        className,
        children ? "flex-col" : "justify-center",
      )}
    >
      {isLogoDisplayed && <CampaignCueLogo className="size-24" />}
      {children && (
        <h2 className="text-center px-5 text-balance max-w-5xl">{children}</h2>
      )}
      <div
        className={cn(
          "flex flex-col gap-2 px-2",
          children ? "items-center w-full" : undefined,
        )}
      >
        <CtaButtonLink size="lg" href={registerUrl}>
          {buttonLabel}
        </CtaButtonLink>
        <p className="text-muted-foreground text-center">
          Free plan. No credit card. Upgrade when the campaigns pay back.
        </p>
      </div>
    </div>
  );
};
