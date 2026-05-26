import { CampaignCueLogoFull } from "@/components/CampaignCueLogo";
import { TextLink } from "@/components/link";
import { docsUrl, githubRepoUrl, linkedInUrl } from "../../constants";
import gradientSeparatorSrc from "./assets/gradient-separator.png";

const data = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Solutions", href: "/#solutions" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Templates", to: "/templates" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Documentation", href: docsUrl },
      { label: "Launch plan", to: "/blog" },
      { label: "GitHub", href: githubRepoUrl },
      { label: "LinkedIn", href: linkedInUrl },
    ],
  },
  {
    title: "Use cases",
    links: [
      { label: "Agencies", href: "/#solutions" },
      { label: "DTC brands", href: "/#solutions" },
      { label: "Creators", href: "/#solutions" },
      { label: "Launch teams", href: "/#features" },
    ],
  },
  {
    title: "Company",
    links: [
      {
        label: "Security & continuity",
        to: "/$slug",
        params: { slug: "business-continuity" },
      },
      {
        label: "Terms",
        to: "/$slug",
        params: { slug: "terms-of-service" },
      },
      {
        label: "Privacy",
        to: "/$slug",
        params: { slug: "privacy-policy" },
      },
    ],
  },
] as const;

export const Footer = () => {
  return (
    <footer className="dark flex flex-col pb-12">
      <img src={gradientSeparatorSrc} alt="separator" className="h-2 w-full" />
      <div className="mx-auto flex w-full max-w-7xl flex-col px-6 md:px-4">
        <div className="flex flex-col items-start gap-12 py-12 md:flex-row">
          <CampaignCueLogoFull className="mt-1" />
          <div className="flex w-full flex-col gap-8 md:flex-row md:justify-around">
            {data.map((item) => (
              <div className="flex flex-col gap-3" key={item.title}>
                <h3 className="text-2xl">{item.title}</h3>
                <ul className="flex flex-col gap-1">
                  {item.links.map((link) => (
                    <li key={link.label}>
                      <TextLink
                        href={"href" in link ? link.href : undefined}
                        to={"to" in link ? link.to : undefined}
                        params={"params" in link ? link.params : undefined}
                        target={
                          "href" in link && link.href.startsWith("http")
                            ? "_blank"
                            : undefined
                        }
                        className="font-normal text-muted-foreground"
                        size="sm"
                      >
                        {link.label}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <p className="text-sm text-foreground/70">
          All rights reserved 2026 - CampaignCue
        </p>
      </div>
    </footer>
  );
};
