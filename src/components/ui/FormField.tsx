import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({
  id,
  label,
  required,
  error,
  hint,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={id}
        className="text-xs font-semibold tracking-wide text-[#06274B] sm:text-[13px]"
      >
        {label}
        {required ? (
          <span className="ml-0.5 text-[#007BC5]" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1 font-normal text-slate-500">(Optional)</span>
        )}
      </label>
      {children}
      {hint && !error ? (
        <p className="text-xs text-slate-500">{hint}</p>
      ) : null}
      {error ? (
        <p role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const formInputBaseClasses =
  "w-full rounded-lg border border-[#CBDCEB] bg-white px-3.5 py-2.5 text-sm text-[#06274B] placeholder:text-slate-400 transition-colors focus:border-[#007BC5] focus:outline-none focus:ring-2 focus:ring-[#00A9E8]/35 disabled:bg-slate-50 disabled:text-slate-500";
