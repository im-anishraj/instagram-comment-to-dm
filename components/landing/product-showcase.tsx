"use client";

import { useMemo, useState } from "react";

import { showcaseTabs } from "@/lib/landing-content";
import { ArrowRightIcon, BoltIcon, ChartIcon, CheckIcon, ShieldIcon, UsersIcon } from "@/components/landing/landing-icons";

function BuilderPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[0.88fr_1.12fr]">
      <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
        <p className="text-xs font-black uppercase text-cyan-200">Trigger</p>
        <div className="mt-4 rounded-[8px] border border-white/10 bg-[#080a15] p-4">
          <p className="text-sm font-black text-white">Spring Reel #18</p>
          <p className="mt-1 text-xs font-bold text-slate-500">Comment contains any keyword</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["LINK", "GUIDE", "PRICE"].map((keyword) => (
              <span key={keyword} className="rounded-[8px] bg-cyan-300 px-3 py-2 text-xs font-black text-slate-950">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
        <p className="text-xs font-black uppercase text-emerald-200">Private reply</p>
        <div className="mt-4 min-h-44 rounded-[8px] border border-white/10 bg-[#080a15] p-4 text-sm leading-6 text-slate-200">
          Hey {"{first_name}"}, here is the guide from today&apos;s reel. It includes the product links, sizes, and the launch discount:
          <span className="text-cyan-200"> cue.link/spring</span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Active", "Exact match", "Track clicks"].map((item) => (
            <span key={item} className="rounded-[8px] border border-white/10 px-3 py-2 text-xs font-black text-slate-300">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function LogsPanel() {
  const rows = [
    ["@maya.studio", "LINK please", "Sent"],
    ["@rivergoods", "price?", "Sent"],
    ["@luna.launch", "link", "Duplicate"],
    ["@northfit", "GUIDE", "Queued"],
    ["@vivid.store", "details", "No match"],
  ];

  return (
    <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
      <div className="grid gap-3">
        {rows.map(([user, comment, status]) => (
          <div key={`${user}-${comment}`} className="grid grid-cols-[1fr_1fr_auto] items-center gap-3 rounded-[8px] border border-white/10 bg-[#080a15] p-3 text-sm">
            <span className="truncate font-black text-white">{user}</span>
            <span className="truncate text-slate-400">{comment}</span>
            <span
              className={`rounded-[8px] px-2 py-1 text-[11px] font-black ${
                status === "Sent"
                  ? "bg-emerald-300/10 text-emerald-100"
                  : status === "Queued"
                    ? "bg-cyan-300/10 text-cyan-100"
                    : status === "Duplicate"
                      ? "bg-amber-300/10 text-amber-100"
                      : "bg-slate-300/10 text-slate-300"
              }`}
            >
              {status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
      <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase text-cyan-200">Shared report</p>
            <p className="mt-1 text-lg font-black text-white">Client launch summary</p>
          </div>
          <span className="rounded-[8px] bg-white px-3 py-2 text-xs font-black text-slate-950">
            Public view
          </span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            ["1,284", "Sent"],
            ["72", "Skipped"],
            ["24.3%", "CTR"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-[8px] border border-white/10 bg-[#080a15] p-4">
              <p className="text-2xl font-black text-white">{value}</p>
              <p className="mt-1 text-xs font-bold text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-[8px] border border-white/10 bg-[#080a15] p-4">
        <p className="text-xs font-black uppercase text-emerald-200">Timeline</p>
        <div className="mt-5 space-y-4">
          {["Reel connected", "Comment spike detected", "Private replies sent", "Report shared"].map((item) => (
            <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
              <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-emerald-300/10 text-emerald-100">
                <CheckIcon className="h-4 w-4" />
              </span>
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AgencyPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
      <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
        <p className="text-xs font-black uppercase text-cyan-200">Accounts</p>
        <div className="mt-4 space-y-3">
          {["@studio.store", "@client.launch", "@founderlab"].map((account, index) => (
            <div
              key={account}
              className={`rounded-[8px] border p-3 ${
                index === 0
                  ? "border-cyan-200/30 bg-cyan-300/10"
                  : "border-white/10 bg-[#080a15]"
              }`}
            >
              <p className="text-sm font-black text-white">{account}</p>
              <p className="mt-1 text-xs font-bold text-slate-500">
                {index === 0 ? "Selected workspace account" : "Connected account"}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
        <p className="text-xs font-black uppercase text-emerald-200">Team controls</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { Icon: UsersIcon, title: "Members", description: "Invite operators for client campaign work" },
            { Icon: ShieldIcon, title: "Roles", description: "Keep ownership and billing controls clear" },
            { Icon: BoltIcon, title: "Limits", description: "Use Agency volume without hidden state" },
            { Icon: ChartIcon, title: "Reports", description: "Share outcome pages after launch" },
          ].map(({ Icon, title, description }) => (
            <div key={title} className="rounded-[8px] border border-white/10 bg-[#080a15] p-4">
              <Icon className="h-5 w-5 text-cyan-200" />
              <p className="mt-3 text-sm font-black text-white">{title}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const panels = {
  builder: <BuilderPanel />,
  logs: <LogsPanel />,
  reports: <ReportsPanel />,
  agency: <AgencyPanel />,
};

export default function ProductShowcase() {
  const [activeId, setActiveId] = useState(showcaseTabs[0]?.id ?? "builder");
  const activeTab = useMemo(
    () => showcaseTabs.find((tab) => tab.id === activeId) ?? showcaseTabs[0],
    [activeId],
  );

  return (
    <section id="showcase" className="bg-[#0d1020] py-20 text-white sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
          <div data-reveal>
            <p className="text-sm font-black uppercase text-cyan-200">Deep product showcase</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[1.04] text-white sm:text-5xl">
              A real operating room for comment-to-DM campaigns
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
              The product should feel bigger than a trigger builder. CampaignCue brings setup,
              delivery, analytics, reports, and agency account context into one workflow.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label="Product showcase views" data-reveal>
            {showcaseTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeId === tab.id}
                aria-controls={`showcase-panel-${tab.id}`}
                className={`rounded-[8px] border px-4 py-3 text-left text-sm font-black transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 ${
                  activeId === tab.id
                    ? "border-cyan-200/40 bg-cyan-300 text-slate-950"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/[0.08]"
                }`}
                onClick={() => setActiveId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          id={`showcase-panel-${activeTab.id}`}
          role="tabpanel"
          tabIndex={0}
          className="mt-10 rounded-[8px] border border-white/10 bg-white/[0.04] p-3 shadow-[0_36px_110px_rgba(0,0,0,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
          data-reveal
        >
          <div className="rounded-[8px] bg-[#11162a] p-4 sm:p-5">
            <div className="mb-5 flex flex-col gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="text-2xl font-black text-white">{activeTab.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">{activeTab.description}</p>
              </div>
              <a
                href="/login"
                className="inline-flex w-fit items-center justify-center gap-2 rounded-[8px] bg-white px-4 py-3 text-sm font-black text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
              >
                Open CampaignCue
                <ArrowRightIcon />
              </a>
            </div>
            <div className="transition duration-300">{panels[activeTab.id as keyof typeof panels]}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
