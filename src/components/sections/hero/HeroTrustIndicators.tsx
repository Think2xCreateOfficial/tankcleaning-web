import { Check } from "lucide-react";

const HERO_BENEFITS = [
  "Five-Step Cleaning Process",
  "Professional Cleaning Equipment",
  "Hygiene-Focused Cleaning",
  "Water-Efficient Approach",
] as const;

export function HeroTrustIndicators() {
  return (
    <ul
      aria-label="Key service highlights"
      className="grid max-w-[490px] grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2"
    >
      {HERO_BENEFITS.map((benefit) => (
        <li
          key={benefit}
          className="flex items-center gap-2 text-[13px] font-medium text-slate-100/95"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00A9E8]/20 text-[#00A9E8] ring-1 ring-[#00A9E8]/40">
            <Check className="h-3 w-3 stroke-[2.75]" aria-hidden="true" />
          </span>
          <span className="leading-snug">{benefit}</span>
        </li>
      ))}
    </ul>
  );
}
