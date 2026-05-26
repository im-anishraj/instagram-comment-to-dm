import { Button } from "@campaigncue/ui/components/Button";
import { Cancel01Icon } from "@campaigncue/ui/icons/Cancel01Icon";
import { Menu01Icon } from "@campaigncue/ui/icons/Menu01Icon";
import { cn } from "@campaigncue/ui/lib/cn";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { CampaignCueLogoFull } from "@/components/CampaignCueLogo";
import { registerUrl, signinUrl } from "@/constants";
import { ButtonLink, CtaButtonLink, TextLink } from "./link";

const navLinks = [
  { label: "Product", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "Templates", to: "/templates" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", to: "/blog" },
] as const;

type HeaderProps = {
  isOpened?: boolean;
  onOpen: () => void;
  onClose: () => void;
};

export const Header = ({ isOpened = false, onOpen, onClose }: HeaderProps) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleHeaderExpansion = () => {
    if (isOpened) onClose();
    else onOpen();
  };

  return (
    <header className="flex justify-center px-4">
      <motion.nav
        className={cn(
          "flex w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-white/50 bg-white/85 text-gray-950 shadow-xl shadow-black/5 backdrop-blur-xl transition-colors md:hidden",
          isScrolled && "bg-white/95",
        )}
        transition={{ duration: 0.35, type: "spring", bounce: 0.12 }}
        animate={{ height: isOpened ? "calc(100dvh - 2rem)" : "auto" }}
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-between px-4 py-2">
          <Link to="/" aria-label="CampaignCue home">
            <CampaignCueLogoFull />
          </Link>
          <Button
            aria-label={isOpened ? "Close menu" : "Open menu"}
            variant="ghost"
            size="icon"
            onClick={toggleHeaderExpansion}
            className="transition-none"
          >
            {isOpened ? <Cancel01Icon /> : <Menu01Icon />}
          </Button>
        </div>
        <AnimatePresence mode="popLayout">
          {isOpened && (
            <motion.div
              className="flex h-full flex-col justify-between gap-8 px-4 pb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="flex flex-col gap-6 pt-4">
                {navLinks.map((link) => (
                  <TextLink
                    key={link.label}
                    className="text-xl font-normal no-underline"
                    href={"href" in link ? link.href : undefined}
                    to={"to" in link ? link.to : undefined}
                  >
                    {link.label}
                  </TextLink>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <ButtonLink href={signinUrl} variant="outline" size="lg">
                  Login
                </ButtonLink>
                <CtaButtonLink href={registerUrl} size="lg">
                  Start free
                </CtaButtonLink>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <nav
        className={cn(
          "hidden w-full max-w-7xl items-center justify-between rounded-2xl border border-white/50 bg-white/80 px-3 py-2 text-gray-950 shadow-xl shadow-black/5 backdrop-blur-xl transition-all md:flex",
          isScrolled && "bg-white/95 shadow-2xl shadow-black/10",
        )}
        aria-label="Primary navigation"
      >
        <Link to="/" aria-label="CampaignCue home" className="px-2">
          <CampaignCueLogoFull />
        </Link>
        <div className="flex items-center gap-1">
          {navLinks.map((link) => (
            <ButtonLink
              key={link.label}
              href={"href" in link ? link.href : undefined}
              to={"to" in link ? link.to : undefined}
              variant="ghost"
              size="sm"
              className="font-normal"
            >
              {link.label}
            </ButtonLink>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ButtonLink href={signinUrl} variant="ghost" size="sm">
            Login
          </ButtonLink>
          <CtaButtonLink href={registerUrl} size="sm">
            Start free
          </CtaButtonLink>
        </div>
      </nav>
    </header>
  );
};
