import { cn } from "@campaigncue/ui/lib/cn";
import { Link, useLocation } from "@tanstack/react-router";
import { CampaignCueLogoFull } from "@/components/CampaignCueLogo";
import { ButtonLink } from "@/components/link";
import { dashboardUrl } from "@/constants";
import { useIsAuthenticated } from "@/hooks/useIsAuthenticated";

type Props = {
  className?: string;
};

export const TopBar = ({ className }: Props) => {
  const { pathname } = useLocation();
  const isAuthenticated = useIsAuthenticated();

  return (
    <div
      className={cn(
        "bg-transparent flex items-center justify-between flex-1 h-16 max-w-7xl px-4 text-white",
        className,
      )}
    >
      <Link to="/">
        <CampaignCueLogoFull />
      </Link>
      {pathname === "/" && isAuthenticated && (
        <ButtonLink href={dashboardUrl} variant="outline">
          Open dashboard
        </ButtonLink>
      )}
    </div>
  );
};
