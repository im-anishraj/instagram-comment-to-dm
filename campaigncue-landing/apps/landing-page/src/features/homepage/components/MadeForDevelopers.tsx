import { GithubIcon } from "@campaigncue/ui/icons/GithubIcon";
import { RulerIcon } from "@campaigncue/ui/icons/RulerIcon";
import { SourceCodeIcon } from "@campaigncue/ui/icons/SourceCodeIcon";
import { SparklesIcon } from "@campaigncue/ui/icons/SparklesIcon";
import { ZapIcon } from "@campaigncue/ui/icons/ZapIcon";
import { cn } from "@campaigncue/ui/lib/cn";
import { TextLink } from "@/components/link";
import { githubRepoUrl } from "../../../constants";

const data = [
  {
    Icon: RulerIcon,
    text: "Open-core engine with clear SaaS upgrade path",
  },
  {
    Icon: SourceCodeIcon,
    text: "Webhook-first architecture for reliable delivery",
  },
  {
    Icon: SparklesIcon,
    text: "Smart campaign recipes and reply quality prompts",
  },
  {
    Icon: ZapIcon,
    text: "Queue-backed sends with retry-safe logs",
  },
];

export const MadeForDevelopers = () => {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col md:items-center gap-4">
        <h2>Built for operators, made trustworthy for developers</h2>
        <div className="flex gap-3 items-center">
          <GithubIcon className="size-4" />
          <TextLink target="_blank" href={githubRepoUrl} hideExternalIcon>
            See the open-core roadmap
          </TextLink>
        </div>
      </div>
      <div className="flex flex-col md:flex-row gap-6">
        {data.map(({ Icon, text }, index) => (
          <div key={text} className="flex items-start gap-3">
            <Icon className="size-4 mt-1" />
            <p
              className={cn(
                "md:w-44",
                index === data.length - 1 ? undefined : "text-balance",
              )}
            >
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
