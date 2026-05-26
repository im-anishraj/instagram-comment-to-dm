"use client";

import Link from "next/link";
import { useState } from "react";

import { ArrowRightIcon, CloseIcon, LogoMark, MenuIcon } from "@/components/landing/landing-icons";

interface NavItem {
  label: string;
  href: string;
}

interface LandingHeaderProps {
  navItems: NavItem[];
}

export default function LandingHeader({ navItems }: LandingHeaderProps) {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-950/10 bg-white/86 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-[8px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#635bff]"
          aria-label="CampaignCue home"
          onClick={closeMenu}
        >
          <LogoMark className="h-10 w-10 text-base" />
          <span className="text-lg font-black text-slate-950">CampaignCue</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[8px] px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-950/[0.04] hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/login"
            className="rounded-[8px] px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-950/[0.04] hover:text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
          >
            Login
          </Link>
          <Link
            href="/login"
            className="landing-cta inline-flex items-center justify-center gap-2 rounded-[8px] bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-[0_18px_36px_rgba(15,23,42,0.22)] transition hover:-translate-y-0.5 hover:bg-[#22203a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
          >
            Start free
            <ArrowRightIcon />
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-slate-950/10 text-slate-950 transition hover:bg-slate-950/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff] lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="landing-mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div
        id="landing-mobile-menu"
        className={`border-t border-slate-950/10 bg-white px-4 py-4 shadow-[0_24px_60px_rgba(15,23,42,0.12)] lg:hidden ${
          open ? "block" : "hidden"
        }`}
      >
        <nav className="grid gap-1" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-[8px] px-3 py-3 text-base font-bold text-slate-800 transition hover:bg-slate-950/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-4 grid gap-2 border-t border-slate-950/10 pt-4">
          <Link
            href="/login"
            className="rounded-[8px] border border-slate-950/10 px-4 py-3 text-center text-sm font-black text-slate-800 transition hover:bg-slate-950/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
            onClick={closeMenu}
          >
            Login
          </Link>
          <Link
            href="/login"
            className="landing-cta inline-flex items-center justify-center gap-2 rounded-[8px] bg-slate-950 px-4 py-3 text-sm font-black text-white shadow-[0_18px_36px_rgba(15,23,42,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#635bff]"
            onClick={closeMenu}
          >
            Start free
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </header>
  );
}
