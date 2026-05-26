import { CtaButtonLink } from "@/components/link";
import { registerUrl } from "@/constants";
import { TopBar } from "./TopBar";

const heroTextHeight = 276;

export const Hero = () => (
  <main
    className="relative isolate flex flex-col items-center md:h-[300vh] w-full"
    style={
      {
        viewTimelineName: "--hero",
        "--hero-text-height": `${heroTextHeight}px`,
      } as React.CSSProperties
    }
  >
    <div className="dark flex w-full justify-center sticky top-4 px-4">
      <TopBar className="hidden md:flex" />
    </div>
    <div className="flex flex-col items-center px-2 gap-10 pb-44 md:sticky md:top-[calc(100vh/2-var(--hero-text-height)/2)] shrink-0 pt-32 md:pt-0">
      <h1
        className="text-center uppercase font-bold text-balance"
        aria-label="Turn comments into campaigns that sell"
      >
        <span className="animate-in fade-in slide-in-from-bottom-10 blur-in-sm inline-block fill-mode-both duration-800 delay-700">
          Turn comments
        </span>
        <br />
        <span className="animate-in fade-in slide-in-from-bottom-10 blur-in-sm inline-block fill-mode-both delay-1900 duration-300">
          into campaigns{" "}
        </span>
        <br />
        <span className="animate-in fade-in slide-in-from-bottom-10 blur-in-sm inline-block fill-mode-both delay-2500 duration-300">
          that sell
        </span>
      </h1>
      <p className="text-center text-foreground/60 font-normal text-balance md:text-xl max-w-3xl animate-in fade-in slide-in-from-bottom-10 blur-in-sm fill-mode-both delay-3000 duration-600">
        CampaignCue is an Instagram Campaign OS for creators, brands, and
        agencies. Launch keyword campaigns, send Meta-compliant private replies,
        track clicks, and prove revenue from every reel.
      </p>

      <div className="flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-10 blur-in-sm fill-mode-both delay-3300 duration-600 md:flex-row">
        <CtaButtonLink size="lg" href={registerUrl}>
          Start free
        </CtaButtonLink>
        <CtaButtonLink size="lg" href="/templates" variant="secondary">
          Browse templates
        </CtaButtonLink>
      </div>
      <p className="-mt-6 text-center text-sm text-foreground/45 animate-in fade-in slide-in-from-bottom-10 blur-in-sm fill-mode-both delay-3500 duration-600">
        Free plan. No credit card. Built on official Meta APIs.
      </p>
    </div>
    <div
      className="h-screen w-full sticky inset-0 px-0 rounded-3xl animate-magic-zoom opacity-0 hidden md:motion-reduce:hidden md:supports-[animation-timeline:scroll()]:block bg-[url('$magicBackgrounds/magic-background-desktop.png')] bg-no-repeat bg-size-[100%]"
      style={{
        animationTimeline: "--hero",
        animationRange: "contain 0% exit-crossing 50%",
      }}
    >
      <div
        className="bg-[url('$magicBackgrounds/magic-background.png')] bg-no-repeat bg-size-[100%] size-full absolute top-0 animate-magic-zoom-blur"
        style={{
          animationTimeline: "--hero",
          animationRange: "contain 0% exit-crossing 50%",
        }}
      />
    </div>
  </main>
);
