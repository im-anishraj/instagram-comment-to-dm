import { BoltIcon, ChartIcon, CheckIcon, MessageIcon, ShieldIcon, SparkIcon, UsersIcon } from "@/components/landing/landing-icons";

const comments = [
  { user: "@maya.studio", text: "LINK please", state: "Matched" },
  { user: "@houseofivy", text: "price?", state: "Queued" },
  { user: "@launchdesk", text: "Guide", state: "Sent" },
];

export function HeroProductVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[760px]" aria-label="CampaignCue product workflow preview">
      <div className="absolute inset-x-6 top-8 h-72 rounded-[8px] bg-[linear-gradient(135deg,rgba(34,211,238,0.22),rgba(99,102,241,0.16),rgba(251,113,133,0.18))] blur-2xl" />
      <div className="relative rounded-[8px] border border-slate-950/10 bg-white p-2 shadow-[0_34px_90px_rgba(15,23,42,0.18)]">
        <div className="overflow-hidden rounded-[8px] bg-[#0d1020] text-white">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-[8px] bg-[#fb7185]" />
              <span className="h-3 w-3 rounded-[8px] bg-[#fbbf24]" />
              <span className="h-3 w-3 rounded-[8px] bg-[#34d399]" />
            </div>
            <span className="rounded-[8px] border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-bold text-emerald-100">
              Live campaign
            </span>
          </div>

          <div className="grid gap-0 lg:grid-cols-[190px_1fr]">
            <aside className="hidden border-r border-white/10 bg-white/[0.03] p-4 lg:block">
              <p className="text-xs font-bold text-slate-400">Workspace</p>
              <div className="mt-4 space-y-2">
                {["Campaigns", "Templates", "Tracked links", "Reports"].map((item, index) => (
                  <div
                    key={item}
                    className={`rounded-[8px] px-3 py-2 text-sm font-bold ${
                      index === 0 ? "bg-white text-slate-950" : "text-slate-400"
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </aside>

            <div className="p-4 sm:p-5">
              <div className="grid gap-4 xl:grid-cols-[1fr_260px]">
                <section className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase text-cyan-200">Campaign builder</p>
                      <h3 className="mt-2 text-xl font-black text-white">Spring drop link reply</h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">
                        Reply when someone comments LINK, GUIDE, or PRICE on the reel.
                      </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-2 rounded-[8px] bg-cyan-300 px-3 py-2 text-xs font-black text-slate-950">
                      <BoltIcon className="h-4 w-4" />
                      Active
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3 md:grid-cols-3">
                    {["LINK", "GUIDE", "PRICE"].map((keyword) => (
                      <div key={keyword} className="rounded-[8px] border border-cyan-200/20 bg-cyan-300/10 p-3">
                        <p className="text-xs font-bold text-cyan-100">Keyword</p>
                        <p className="mt-1 text-lg font-black text-white">{keyword}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-[8px] border border-white/10 bg-[#070915] p-4">
                    <p className="text-xs font-bold text-slate-500">Private reply</p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">
                      Hey {"{first_name}"}, here is the guide from our reel:
                      <span className="text-cyan-200"> cue.link/spring</span>
                    </p>
                  </div>
                </section>

                <section className="rounded-[8px] border border-white/10 bg-[#070915] p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-black text-white">Comment stream</p>
                    <span className="text-xs font-bold text-slate-500">Now</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {comments.map((comment) => (
                      <div key={`${comment.user}-${comment.text}`} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-3">
                        <div className="flex items-center justify-between gap-3">
                          <p className="truncate text-sm font-bold text-white">{comment.user}</p>
                          <span className="rounded-[8px] bg-emerald-300/10 px-2 py-1 text-[11px] font-black text-emerald-100">
                            {comment.state}
                          </span>
                        </div>
                        <p className="mt-2 text-sm text-slate-300">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  ["1,284", "DMs this month"],
                  ["312", "Tracked clicks"],
                  ["0", "Duplicate sends"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
                    <p className="text-2xl font-black text-white">{value}</p>
                    <p className="mt-1 text-xs font-bold text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -left-2 bottom-8 hidden w-54 rounded-[8px] border border-slate-950/10 bg-white p-4 shadow-[0_24px_50px_rgba(15,23,42,0.16)] sm:block">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-[8px] bg-emerald-100 text-emerald-700">
            <CheckIcon />
          </span>
          <div>
            <p className="text-sm font-black text-slate-950">Private reply sent</p>
            <p className="text-xs font-bold text-slate-500">Logged and deduped</p>
          </div>
        </div>
      </div>

      <div className="absolute -right-2 top-16 hidden w-52 rounded-[8px] border border-slate-950/10 bg-white p-4 shadow-[0_24px_50px_rgba(15,23,42,0.16)] md:block">
        <p className="text-xs font-bold text-slate-500">Tracked result</p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <p className="text-3xl font-black text-slate-950">24.8%</p>
          <ChartIcon className="mb-1 h-6 w-6 text-[#635bff]" />
        </div>
        <p className="mt-1 text-xs font-bold text-slate-500">Click-through on guide link</p>
      </div>
    </div>
  );
}

export function InsightVisual() {
  return (
    <div className="rounded-[8px] border border-slate-950/10 bg-white p-3 shadow-[0_28px_70px_rgba(15,23,42,0.12)]">
      <div className="rounded-[8px] bg-[#101322] p-4 text-white">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-bold text-slate-500">Reel activity</p>
            <p className="mt-1 text-lg font-black">First 30 minutes</p>
          </div>
          <span className="rounded-[8px] bg-rose-300/15 px-3 py-2 text-xs font-black text-rose-100">
            Intent spike
          </span>
        </div>
        <div className="mt-5 grid gap-3">
          {[
            ["Comment", "LINK", "High intent"],
            ["Comment", "price", "Buying signal"],
            ["Comment", "send guide", "Lead magnet"],
          ].map(([type, value, signal]) => (
            <div key={`${type}-${value}`} className="grid grid-cols-[80px_1fr_auto] items-center gap-3 rounded-[8px] border border-white/10 bg-white/[0.04] p-3 text-sm">
              <span className="font-bold text-slate-500">{type}</span>
              <span className="truncate font-black text-white">{value}</span>
              <span className="hidden rounded-[8px] bg-cyan-300/10 px-2 py-1 text-xs font-black text-cyan-100 sm:inline-flex">
                {signal}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-[8px] border border-emerald-300/20 bg-emerald-300/10 p-4">
          <div className="flex items-center gap-3">
            <MessageIcon className="h-5 w-5 text-emerald-100" />
            <p className="text-sm font-bold text-emerald-50">
              CampaignCue converts the comment into a compliant private reply path.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function IntelligenceVisual() {
  return (
    <div className="rounded-[8px] border border-slate-950/10 bg-white p-3 shadow-[0_28px_70px_rgba(15,23,42,0.12)]">
      <div className="rounded-[8px] bg-[#0e1222] p-5 text-white">
        <div className="grid gap-4 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-[8px] bg-cyan-300 text-slate-950">
                <SparkIcon />
              </span>
              <div>
                <p className="text-sm font-black">Campaign suggestion</p>
                <p className="text-xs font-bold text-slate-500">Based on launch goal</p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {[
                "Use LINK and GUIDE as exact-match keywords",
                "Add tracked link to the private reply",
                "Watch skipped replies after plan limits",
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-[8px] border border-white/10 bg-[#070915] p-3 text-sm text-slate-300">
                  <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-200" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-3">
            {[
              { label: "Plan guard", value: "2,000 DMs/month", Icon: ShieldIcon },
              { label: "Queue state", value: "Retry-safe jobs", Icon: BoltIcon },
              { label: "Team view", value: "Agency accounts", Icon: UsersIcon },
            ].map(({ label, value, Icon }) => (
              <div key={label} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
                <Icon className="h-5 w-5 text-cyan-200" />
                <p className="mt-3 text-xs font-bold text-slate-500">{label}</p>
                <p className="mt-1 text-lg font-black text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ReportPreview() {
  return (
    <div className="rounded-[8px] border border-slate-950/10 bg-white p-3 shadow-[0_28px_70px_rgba(15,23,42,0.12)]">
      <div className="rounded-[8px] bg-[#0d1020] p-5 text-white">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase text-cyan-200">Client report</p>
            <h3 className="mt-2 text-2xl font-black">Summer drop campaign</h3>
          </div>
          <span className="w-fit rounded-[8px] bg-white px-3 py-2 text-xs font-black text-slate-950">
            Read-only share link
          </span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            ["1,284", "Replies sent"],
            ["312", "Tracked clicks"],
            ["24.3%", "CTR"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
              <p className="text-3xl font-black text-white">{value}</p>
              <p className="mt-1 text-xs font-bold text-slate-500">{label}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 h-30 rounded-[8px] border border-white/10 bg-[linear-gradient(90deg,rgba(34,211,238,0.16),rgba(99,102,241,0.16),rgba(251,113,133,0.14))] p-4">
          <div className="flex h-full items-end gap-2">
            {[38, 58, 44, 72, 62, 88, 76, 96].map((height, index) => (
              <span
                key={`${height}-${index}`}
                className="flex-1 rounded-[4px] bg-white/80"
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
