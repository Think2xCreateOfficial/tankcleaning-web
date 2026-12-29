import { cn } from "@/lib/utils";

interface WaveDividerProps {
  /** Color of the incoming/bottom section that the wave fills into. */
  fillColor: string;
  /** Optional stroke color for the signature cyan/blue accent ribbon matching the reference. */
  accentColor?: string;
  /** Flip vertically for top-of-section transitions vs bottom-of-section transitions. */
  position?: "bottom" | "top";
  variant?: "gentle" | "asymmetric";
  className?: string;
}

export function WaveDivider({
  fillColor,
  accentColor = "#00A9E8",
  position = "bottom",
  variant = "asymmetric",
  className,
}: WaveDividerProps) {
  const pathD =
    variant === "asymmetric"
      ? "M0,48 C240,94 520,6 840,56 C1080,92 1280,44 1440,24 L1440,104 L0,104 Z"
      : "M0,52 C360,96 1080,8 1440,56 L1440,104 L0,104 Z";

  const strokeD =
    variant === "asymmetric"
      ? "M0,48 C240,94 520,6 840,56 C1080,92 1280,44 1440,24"
      : "M0,52 C360,96 1080,8 1440,56";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none w-full overflow-hidden leading-none select-none",
        position === "top" && "rotate-180",
        className
      )}
    >
      <svg
        viewBox="0 0 1440 104"
        preserveAspectRatio="none"
        className="block h-[42px] w-full sm:h-[58px] lg:h-[76px]"
      >
        <path d={pathD} fill={fillColor} />
        {accentColor ? (
          <path
            d={strokeD}
            fill="none"
            stroke={accentColor}
            strokeWidth="4.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ) : null}
      </svg>
    </div>
  );
}
