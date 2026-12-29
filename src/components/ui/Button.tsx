import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outlineLight" | "outlineDark" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#007BC5] text-white hover:bg-[#005BAA] active:bg-[#044785] shadow-[0_8px_20px_-4px_rgba(0,123,197,0.45)] focus-visible:ring-[#00A9E8]",
  secondary:
    "bg-[#00A9E8] text-[#06274B] font-semibold hover:bg-[#1BB8F2] active:bg-[#0095CE] shadow-[0_8px_20px_-4px_rgba(0,169,232,0.4)] focus-visible:ring-white",
  outlineLight:
    "border border-white/35 bg-white/10 text-white hover:bg-white/18 hover:border-white/60 focus-visible:ring-[#00A9E8]",
  outlineDark:
    "border border-[#007BC5]/35 bg-white text-[#06274B] hover:border-[#007BC5] hover:bg-[#EDF8FF] focus-visible:ring-[#007BC5]",
  ghost:
    "bg-transparent text-[#005BAA] hover:bg-[#EDF8FF] focus-visible:ring-[#007BC5]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-[40px] px-4 py-2 text-sm gap-2",
  md: "min-h-[46px] px-5 py-2.5 text-[15px] gap-2.5",
  lg: "min-h-[50px] px-6 py-3 text-base gap-2.5",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60 cursor-pointer select-none";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(baseClasses, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(baseClasses, variantStyles[variant], sizeStyles[size], className)}
      {...props}
    >
      {children}
    </a>
  );
}
