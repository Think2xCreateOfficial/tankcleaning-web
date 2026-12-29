import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
  titleId?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  theme = "light",
  titleId,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        isCentered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left",
        className
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-2.5 text-xs font-bold uppercase tracking-[0.14em]",
            isDark ? "text-[#00A9E8]" : "text-[#007BC5]"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={titleId}
        className={cn(
          "font-heading text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[38px] lg:leading-[1.16]",
          isDark ? "text-white" : "text-[#06274B]"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-3.5 text-base leading-relaxed sm:text-[17px]",
            isDark ? "text-slate-200/90" : "text-[#46566B]"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
