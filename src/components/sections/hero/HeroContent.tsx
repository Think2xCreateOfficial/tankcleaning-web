"use client";

import { ArrowRight, Droplet } from "lucide-react";

interface HeroContentProps {
  onBookClick: () => void;
}

export function HeroContent({ onBookClick }: HeroContentProps) {
  return (
    <div className="max-w-[495px]">
      {/* Eyebrow: small uppercase label with subtle cyan bar & droplet icon */}
      <div className="animate-hero-in flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-0.5 w-6 shrink-0 rounded-full bg-[#00A9E8]"
        />
        <Droplet
          className="h-3.5 w-3.5 shrink-0 text-[#00A9E8]"
          aria-hidden="true"
        />
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8CE0FF] sm:text-xs">
          Professional Water Tank Cleaning in Trichy
        </p>
      </div>

      {/* Main Editorial Headline */}
      <h1
        id="hero-heading"
        className="font-heading animate-hero-in mt-3.5 text-[32px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white sm:text-[40px] md:text-[38px] lg:text-[44px] xl:text-[48px]"
      >
        Clean Water.
        <span className="mt-1 block text-[#00A9E8]">
          Healthier Everyday Living.
        </span>
      </h1>

      {/* Concise Supporting Description */}
      <p className="animate-hero-stagger mt-4 text-[15px] leading-[1.6] text-slate-200/95 sm:text-base">
        Professional water tank cleaning to remove accumulated sludge, dirt and
        unwanted deposits from your water storage tanks.
      </p>

      {/* Primary & Secondary CTAs */}
      <div className="animate-hero-stagger mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#00A9E8] px-5 py-3 text-[14px] font-bold text-[#04172F] shadow-[0_10px_24px_-6px_rgba(0,169,232,0.5)] transition-all duration-200 hover:bg-[#22BAFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#04172F] sm:text-[15px]"
        >
          <span>Book Tank Cleaning</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#04172F] text-white">
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </button>

        <a
          href="#process"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/28 bg-white/8 px-4 py-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:border-white/55 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#04172F] sm:px-5 sm:text-[15px]"
        >
          <span>View Our Cleaning Process</span>
          <ArrowRight className="h-4 w-4 text-[#00A9E8]" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
