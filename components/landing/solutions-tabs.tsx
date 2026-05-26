"use client";

import { useMemo, useState } from "react";

import { solutionTabs } from "@/lib/landing-content";
import { ArrowRightIcon, CheckIcon } from "@/components/landing/landing-icons";

export default function SolutionsTabs() {
  const [activeId, setActiveId] = useState(solutionTabs[0]?.id ?? "agencies");
  const active = useMemo(
    () => solutionTabs.find((solution) => solution.id === activeId) ?? solutionTabs[0],
    [activeId],
  );

  return (
    <div className="rounded-[8px] border border-slate-950/10 bg-white p-3 shadow-[0_28px_70px_rgba(15,23,42,0.10)]" data-reveal>
      <div className="grid gap-3 rounded-[8px] bg-[#f7f8ff] p-3 sm:grid-cols-5" role="tablist" aria-label="CampaignCue solution audiences">
        {solutionTabs.map((solution) => (
          <button
            key={solution.id}
            type="button"
            role="tab"
            aria-selected={activeId === solution.id}
            aria-controls={`solution-panel-${solution.id}`}
            className={`rounded-[8px] px-4 py-3 text-left text-sm font-black transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff] ${
              activeId === solution.id
                ? "bg-slate-950 text-white shadow-[0_14px_30px_rgba(15,23,42,0.16)]"
                : "bg-white text-slate-600 hover:bg-slate-950/[0.04] hover:text-slate-950"
            }`}
            onClick={() => setActiveId(solution.id)}
          >
            {solution.label}
          </button>
        ))}
      </div>

      <div
        id={`solution-panel-${active.id}`}
        role="tabpanel"
        tabIndex={0}
        className="mt-3 grid gap-5 rounded-[8px] border border-slate-950/10 bg-white p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff] lg:grid-cols-[1fr_0.88fr]"
      >
        <div>
          <span className="inline-flex rounded-[8px] bg-cyan-100 px-3 py-2 text-xs font-black text-cyan-800">
            {active.metric}
          </span>
          <h3 className="mt-5 max-w-2xl text-3xl font-black leading-[1.05] text-slate-950">
            {active.title}
          </h3>
          <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
            {active.description}
          </p>
          <a
            href="/login"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-[8px] bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#22203a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
          >
            Build this workflow
            <ArrowRightIcon />
          </a>
        </div>

        <div className="rounded-[8px] border border-slate-950/10 bg-[#fbfbff] p-4">
          <p className="text-sm font-black text-slate-950">Reduces the need for</p>
          <div className="mt-4 grid gap-3">
            {active.replaces.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-[8px] border border-slate-950/10 bg-white p-3 text-sm font-bold text-slate-700">
                <span className="grid h-7 w-7 place-items-center rounded-[8px] bg-emerald-100 text-emerald-700">
                  <CheckIcon className="h-4 w-4" />
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
