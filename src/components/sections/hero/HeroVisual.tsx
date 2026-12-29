import Image from "next/image";

/**
 * Layer 01: Full-bleed environmental rooftop water storage tank background
 * with controlled navy overlays for readability and depth.
 */
export function HeroEnvironmentBackground() {
  return (
    <div
      aria-hidden="true"
      className="animate-hero-bg pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <Image
        src="/images/hero/hero-environment.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[66%_45%] opacity-55 xl:object-[62%_45%]"
      />
      {/* Directional navy overlay: crisp solid contrast behind left typography, open depth center-right */}
      <div className="absolute inset-0 bg-[linear-gradient(95deg,rgba(4,23,47,0.96)_0%,rgba(4,23,47,0.90)_38%,rgba(6,39,75,0.56)_65%,rgba(4,23,47,0.82)_100%)]" />
      {/* Subtle vertical vignette anchoring top header seam and bottom wave edge */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,23,47,0.45)_0%,transparent_20%,transparent_72%,rgba(4,23,47,0.88)_100%)]" />
    </div>
  );
}

/**
 * Layer 02: Creative background-overlay technician composition with concentric
 * water-ripple architectural framing and soft atmospheric fade.
 */
export function HeroTechnicianOverlay({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={`animate-hero-tech pointer-events-none relative select-none ${className}`}
    >
      {/* Subtle architectural concentric water-ring backdrop behind technician */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 420"
        className="absolute top-[10%] left-1/2 -z-10 w-[112%] -translate-x-1/2 opacity-30"
      >
        <circle
          cx="210"
          cy="210"
          r="196"
          fill="none"
          stroke="#00A9E8"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <circle
          cx="210"
          cy="210"
          r="152"
          fill="rgba(0,123,197,0.14)"
          stroke="#007BC5"
          strokeWidth="1.2"
        />
        <circle
          cx="210"
          cy="210"
          r="104"
          fill="rgba(0,169,232,0.10)"
        />
      </svg>

      {/* Soft radial cyan backlight to separate silhouette cleanly as an atmospheric overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[12%] top-[14%] bottom-[16%] -z-10 rounded-full bg-[radial-gradient(circle,rgba(0,169,232,0.22)_0%,rgba(0,91,170,0.08)_55%,transparent_78%)]"
      />

      <Image
        src="/images/hero/hero-technician-cutout.webp"
        alt="Water tank cleaning technician in royal-blue uniform holding stainless steel high-pressure spray equipment"
        width={679}
        height={1040}
        priority
        fetchPriority="high"
        sizes="(max-width: 767px) 250px, (max-width: 1279px) 290px, 335px"
        className="relative z-10 h-auto w-full object-contain opacity-95 drop-shadow-[0_18px_32px_rgba(4,16,34,0.65)]"
      />

      {/* Atmospheric bottom & side fade so technician melts seamlessly into the navy hero overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#04172F] via-[#04172F]/65 to-transparent"
      />
    </div>
  );
}
