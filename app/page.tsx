import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import LandingHeader from "@/components/landing/landing-header";
import {
  ArrowRightIcon,
  BoltIcon,
  ChartIcon,
  CheckIcon,
  LogoMark,
  MessageIcon,
  ShieldIcon,
  SparkIcon,
  UsersIcon,
} from "@/components/landing/landing-icons";
import {
  HeroProductVisual,
  InsightVisual,
  IntelligenceVisual,
  ReportPreview,
} from "@/components/landing/product-mockups";
import ProductShowcase from "@/components/landing/product-showcase";
import ScrollReveal from "@/components/landing/scroll-reveal";
import SolutionsTabs from "@/components/landing/solutions-tabs";
import {
  heroStats,
  intelligenceCards,
  navItems,
  painPoints,
  pricingTiers,
  productFeatures,
  proofCards,
  resourceLinks,
  roiStats,
  trustSignals,
} from "@/lib/landing-content";

export const metadata: Metadata = {
  title: "CampaignCue - Instagram Comment-to-DM Campaign OS",
  description:
    "Turn Instagram comments into compliant private replies, tracked links, campaign analytics, and client-ready reports for brands, creators, and agencies.",
  openGraph: {
    title: "CampaignCue - Instagram Comment-to-DM Campaign OS",
    description:
      "Launch Meta-compliant comment-to-DM campaigns with templates, tracked links, analytics, and agency reports.",
    type: "website",
  },
};

const featureToneStyles: Record<string, string> = {
  cyan: "bg-cyan-100 text-cyan-800 border-cyan-200",
  rose: "bg-rose-100 text-rose-800 border-rose-200",
  emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
  amber: "bg-amber-100 text-amber-800 border-amber-200",
  indigo: "bg-indigo-100 text-indigo-800 border-indigo-200",
  slate: "bg-slate-100 text-slate-800 border-slate-200",
};

const featureIcons = [MessageIcon, SparkIcon, ChartIcon, BoltIcon, ShieldIcon, UsersIcon];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-sm font-black uppercase text-[#635bff]">
      {children}
    </p>
  );
}

function PrimaryCta({ children = "Start free" }: { children?: string }) {
  return (
    <Link
      href="/login"
      className="landing-cta inline-flex items-center justify-center gap-2 rounded-[8px] bg-slate-950 px-6 py-4 text-sm font-black text-white shadow-[0_18px_44px_rgba(15,23,42,0.24)] transition hover:-translate-y-0.5 hover:bg-[#22203a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
    >
      {children}
      <ArrowRightIcon />
    </Link>
  );
}

function SecondaryCta({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-slate-950/10 bg-white px-6 py-4 text-sm font-black text-slate-900 shadow-[0_14px_30px_rgba(15,23,42,0.08)] transition hover:-translate-y-0.5 hover:border-slate-950/20 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
    >
      {children}
      <ArrowRightIcon />
    </Link>
  );
}

export default function Home() {
  return (
    <main className="landing-page min-h-screen overflow-hidden bg-[#fbfbff] text-slate-950">
      <ScrollReveal />
      <LandingHeader navItems={navItems} />

      <section className="relative isolate border-b border-slate-950/10 bg-[linear-gradient(180deg,#ffffff_0%,#f7f8ff_58%,#eff7ff_100%)]">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_78%)]" />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-24">
          <div data-reveal>
            <div className="inline-flex items-center gap-2 rounded-[8px] border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800">
              <ShieldIcon className="h-4 w-4" />
              Free plan. No credit card. Built on official Meta APIs.
            </div>

            <h1 className="mt-7 max-w-4xl text-5xl font-black leading-[0.98] text-slate-950 sm:text-6xl lg:text-7xl">
              Turn Instagram comments into revenue-driving campaigns
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              CampaignCue is the Instagram Campaign OS for brands, creators, and agencies.
              Launch comment-to-DM flows, track clicks, prove delivery, and show clients what happened.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <PrimaryCta />
              <SecondaryCta href="/templates">Browse templates</SecondaryCta>
            </div>

            <dl className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
              {heroStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[8px] border border-slate-950/10 bg-white/82 p-4 shadow-[0_14px_34px_rgba(15,23,42,0.07)]"
                >
                  <dt className="text-3xl font-black text-slate-950">{stat.value}</dt>
                  <dd className="mt-2 text-sm font-bold leading-5 text-slate-500">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-reveal>
            <HeroProductVisual />
          </div>
        </div>
      </section>

      <section className="border-b border-slate-950/10 bg-white py-6" aria-label="Trust signals">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 sm:px-6 lg:px-8" data-reveal>
          <p className="text-sm font-black text-slate-500">
            Built for public launch trust, not risky automation shortcuts
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {trustSignals.map((signal) => (
              <div
                key={signal}
                className="flex min-h-[72px] items-center justify-center rounded-[8px] border border-slate-950/10 bg-[#fbfbff] px-3 py-3 text-center text-sm font-black text-slate-700"
              >
                {signal}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8">
          <div data-reveal>
            <SectionLabel>Problem insight</SectionLabel>
            <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[1.04] text-slate-950 sm:text-5xl">
              Instagram comments are intent signals. Most teams treat them like noise.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              CampaignCue turns public engagement into measurable private conversations while keeping the operator in control of campaigns, limits, and delivery state.
            </p>
          </div>

          <InsightVisual />
        </div>

        <div className="mx-auto mt-12 grid w-full max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {painPoints.map((point) => (
            <article
              key={point.title}
              className="landing-card rounded-[8px] border border-slate-950/10 bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)]"
              data-reveal
            >
              <h3 className="text-xl font-black text-slate-950">{point.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{point.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="product" className="border-y border-slate-950/10 bg-white py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
            <div data-reveal>
              <SectionLabel>Product ecosystem</SectionLabel>
              <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[1.04] text-slate-950 sm:text-5xl">
                More than a trigger. A full campaign layer for Instagram growth.
              </h2>
            </div>
            <p className="max-w-3xl text-base leading-8 text-slate-600" data-reveal>
              From templates to tracked links to client reports, the homepage now tells buyers that CampaignCue can scale from solo creators to agency operators.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {productFeatures.map((feature, index) => {
              const Icon = featureIcons[index % featureIcons.length];
              return (
                <article
                  key={feature.title}
                  className="landing-card rounded-[8px] border border-slate-950/10 bg-[#fbfbff] p-6 shadow-[0_18px_44px_rgba(15,23,42,0.07)]"
                  data-reveal
                >
                  <span
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-[8px] border ${
                      featureToneStyles[feature.tone]
                    }`}
                  >
                    <Icon />
                  </span>
                  <h3 className="mt-6 text-xl font-black text-slate-950">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:px-8">
          <div data-reveal>
            <SectionLabel>Campaign intelligence</SectionLabel>
            <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[1.04] text-slate-950 sm:text-5xl">
              Smart workflows without pretending a bot owns the relationship.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              CampaignCue is AI-forward where it helps operators move faster: campaign recipes, setup hints, quality prompts, and explainable automation state.
            </p>
            <div className="mt-8 grid gap-3">
              {intelligenceCards.map((card) => (
                <div key={card.title} className="rounded-[8px] border border-slate-950/10 bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.06)]">
                  <p className="text-xs font-black uppercase text-[#635bff]">{card.label}</p>
                  <h3 className="mt-2 text-lg font-black text-slate-950">{card.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{card.description}</p>
                </div>
              ))}
            </div>
          </div>

          <IntelligenceVisual />
        </div>
      </section>

      <section id="solutions" className="border-y border-slate-950/10 bg-[#f7f8ff] py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <SectionLabel>Solutions by team</SectionLabel>
            <h2 className="mt-4 text-4xl font-black leading-[1.04] text-slate-950 sm:text-5xl">
              One Campaign OS, tuned for different growth teams
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Agencies, creators, commerce teams, coaches, and local brands all need the same core loop: comment intent in, measurable private reply out.
            </p>
          </div>

          <div className="mt-12">
            <SolutionsTabs />
          </div>
        </div>
      </section>

      <ProductShowcase />

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:px-8">
          <div data-reveal>
            <SectionLabel>Metrics and proof</SectionLabel>
            <h2 className="mt-4 max-w-2xl text-4xl font-black leading-[1.04] text-slate-950 sm:text-5xl">
              Proof that stays honest until real customer proof arrives.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
              No fake logos, no invented quotes, no inflated revenue claims. The page sells the real product surface: tracked delivery, analytics, limits, and Meta-aligned architecture.
            </p>
            <div className="mt-8 grid gap-3">
              {proofCards.map((card) => (
                <article key={card.title} className="rounded-[8px] border border-slate-950/10 bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.06)]">
                  <h3 className="text-lg font-black text-slate-950">{card.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{card.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div data-reveal>
            <ReportPreview />
          </div>
        </div>

        <div className="mx-auto mt-12 grid w-full max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {roiStats.map((stat) => (
            <article key={stat.label} className="landing-card rounded-[8px] border border-slate-950/10 bg-white p-6 shadow-[0_18px_44px_rgba(15,23,42,0.07)]" data-reveal>
              <p className="text-4xl font-black text-slate-950">{stat.value}</p>
              <h3 className="mt-3 text-sm font-black uppercase text-[#635bff]">{stat.label}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{stat.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="pricing" className="border-y border-slate-950/10 bg-white py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <SectionLabel>Pricing</SectionLabel>
            <h2 className="mt-4 text-4xl font-black leading-[1.04] text-slate-950 sm:text-5xl">
              Free to test. Clear limits when campaigns scale.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Pricing is simple because the value is simple: automations, monthly DM volume, analytics, and agency reporting.
            </p>
          </div>

          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <article
                key={tier.name}
                className={`landing-card rounded-[8px] border p-6 shadow-[0_18px_44px_rgba(15,23,42,0.08)] ${
                  tier.featured
                    ? "border-[#635bff]/30 bg-[linear-gradient(180deg,#ffffff,#f4f3ff)]"
                    : "border-slate-950/10 bg-[#fbfbff]"
                }`}
                data-reveal
              >
                <div className="flex min-h-28 items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-black text-slate-950">{tier.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{tier.description}</p>
                  </div>
                  {tier.featured ? (
                    <span className="rounded-[8px] bg-[#635bff] px-3 py-2 text-xs font-black text-white">
                      Popular
                    </span>
                  ) : null}
                </div>

                <div className="mt-7 flex items-end gap-2">
                  <span className="text-5xl font-black text-slate-950">{tier.price}</span>
                  <span className="pb-2 text-sm font-bold text-slate-500">{tier.cadence}</span>
                </div>

                <ul className="mt-7 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm font-bold text-slate-700">
                      <span className="mt-0.5 grid h-5 w-5 place-items-center rounded-[8px] bg-emerald-100 text-emerald-700">
                        <CheckIcon className="h-4 w-4" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/login"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-[8px] px-5 py-4 text-sm font-black transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff] ${
                    tier.featured
                      ? "landing-cta bg-slate-950 text-white shadow-[0_18px_44px_rgba(15,23,42,0.22)] hover:-translate-y-0.5 hover:bg-[#22203a]"
                      : "border border-slate-950/10 bg-white text-slate-950 hover:-translate-y-0.5 hover:border-slate-950/20"
                  }`}
                >
                  {tier.cta}
                  <ArrowRightIcon />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="resources" className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.76fr_1.24fr] lg:items-start">
            <div data-reveal>
              <SectionLabel>Resources</SectionLabel>
              <h2 className="mt-4 text-4xl font-black leading-[1.04] text-slate-950 sm:text-5xl">
                Built to be discovered, shared, and understood fast.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-600">
                Public pages support the launch loop: SEO intent, templates, and agency-specific education.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {resourceLinks.map((resource) => (
                <Link
                  key={resource.href}
                  href={resource.href}
                  className="landing-card rounded-[8px] border border-slate-950/10 bg-white p-5 shadow-[0_18px_44px_rgba(15,23,42,0.07)] transition hover:-translate-y-1 hover:border-[#635bff]/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
                  data-reveal
                >
                  <h3 className="text-lg font-black text-slate-950">{resource.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{resource.description}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#635bff]">
                    Read more
                    <ArrowRightIcon />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-[8px] bg-[#0d1020] p-6 text-white shadow-[0_36px_110px_rgba(15,23,42,0.24)] sm:p-10 lg:p-14" data-reveal>
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase text-cyan-200">Start free in minutes</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-black leading-[1.04] text-white sm:text-5xl">
                Your next reel can become a measurable campaign, not another comment thread.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-400">
                Connect Instagram after signup, launch one campaign for free, and upgrade only when your volume needs it.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                href="/login"
                className="landing-cta inline-flex items-center justify-center gap-2 rounded-[8px] bg-white px-6 py-4 text-sm font-black text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
              >
                Start free
                <ArrowRightIcon />
              </Link>
              <Link
                href="/templates"
                className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-white/10 bg-white/[0.04] px-6 py-4 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-white/[0.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
              >
                View templates
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-950/10 bg-white py-10">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Link href="/" className="flex items-center gap-3 rounded-[8px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#635bff]">
              <LogoMark className="h-10 w-10 text-base" />
              <span className="text-lg font-black text-slate-950">CampaignCue</span>
            </Link>
            <div className="flex flex-wrap gap-3 text-sm font-bold text-slate-600">
              {[...navItems, { label: "Login", href: "/login" }].map((item) => (
                <Link key={`${item.label}-${item.href}`} href={item.href} className="rounded-[8px] px-2 py-1 transition hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-slate-950/10 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
            <p>CampaignCue turns Instagram comment intent into measurable private reply campaigns.</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/privacy" className="hover:text-slate-950">Privacy</Link>
              <Link href="/terms" className="hover:text-slate-950">Terms</Link>
              <Link href="/data-deletion" className="hover:text-slate-950">Data deletion</Link>
              <Link href="/meta-review" className="hover:text-slate-950">Meta review</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
