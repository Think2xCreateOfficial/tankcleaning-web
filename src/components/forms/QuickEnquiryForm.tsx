"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Copy, Info } from "lucide-react";
import { useForm } from "react-hook-form";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { FormField, formInputBaseClasses } from "@/components/ui/FormField";
import { useEnquiry } from "@/hooks/useEnquiry";
import {
  quickEnquirySchema,
  TANK_TYPE_OPTIONS,
  type QuickEnquiryValues,
} from "@/lib/validation";

export function QuickEnquiryForm() {
  const { status, submitEnquiry, resetStatus } = useEnquiry();
  const [copied, setCopied] = useState(false);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<QuickEnquiryValues>({
    resolver: zodResolver(quickEnquirySchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      tankType: "",
      areaLocation: "",
    },
  });

  const onSubmit = (values: QuickEnquiryValues) => {
    setCopied(false);
    const enquiry = submitEnquiry({
      source: "hero",
      fullName: values.fullName,
      mobileNumber: values.mobileNumber,
      serviceType: values.tankType,
      areaLocation: values.areaLocation,
    });
    if (enquiry?.url) reset();
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="w-full rounded-2xl bg-white p-5 shadow-[0_24px_50px_-12px_rgba(4,27,53,0.55)] ring-1 ring-slate-200/80 sm:p-6">
      <div className="mb-4 text-center sm:text-left">
        <h2 className="font-heading text-xl font-extrabold text-[#06274B] sm:text-[22px]">
          Cleaning Quote
        </h2>
        <p className="mt-1 text-xs text-[#46566B] sm:text-[13px]">
          Tell us your tank cleaning requirements.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3.5">
        <FormField
          id="hero-full-name"
          label="Full Name"
          required
          error={errors.fullName?.message}
        >
          <input
            id="hero-full-name"
            type="text"
            autoComplete="name"
            maxLength={80}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            className={formInputBaseClasses}
            {...register("fullName", { onChange: resetStatus })}
          />
        </FormField>

        <FormField
          id="hero-mobile-number"
          label="Mobile Number"
          required
          error={errors.mobileNumber?.message}
        >
          <input
            id="hero-mobile-number"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            maxLength={20}
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors.mobileNumber)}
            className={formInputBaseClasses}
            {...register("mobileNumber", { onChange: resetStatus })}
          />
        </FormField>

        <FormField
          id="hero-tank-type"
          label="Tank Type"
          required
          error={errors.tankType?.message}
        >
          <select
            id="hero-tank-type"
            aria-invalid={Boolean(errors.tankType)}
            className={formInputBaseClasses}
            {...register("tankType", { onChange: resetStatus })}
          >
            <option value="">Select tank type</option>
            {TANK_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="hero-area-location"
          label="Area / Location"
          required
          error={errors.areaLocation?.message}
        >
          <input
            id="hero-area-location"
            type="text"
            maxLength={120}
            placeholder="e.g., Woraiyur, Trichy"
            aria-invalid={Boolean(errors.areaLocation)}
            className={formInputBaseClasses}
            {...register("areaLocation", { onChange: resetStatus })}
          />
        </FormField>

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={isSubmitting}
          className="mt-1 w-full rounded-lg bg-[#007BC5] font-bold tracking-tight hover:bg-[#005BAA]"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>Get a Quote on WhatsApp</span>
        </Button>
      </form>

      {status.state === "rate_limited" ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900"
        >
          Please wait {status.secondsRemaining} second
          {status.secondsRemaining > 1 ? "s" : ""} before submitting again.
        </div>
      ) : null}

      {status.state === "ready_whatsapp" ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 rounded-lg border border-sky-200 bg-[#EDF8FF] p-3 text-xs text-[#06274B]"
        >
          <div className="flex items-start gap-2">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#007BC5]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                Your enquiry is ready. Please send the message in WhatsApp to
                complete your request.
              </p>
              {status.result.url ? (
                <a
                  href={status.result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 font-semibold text-[#005BAA] underline"
                >
                  Open WhatsApp again
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      {status.state === "awaiting_configuration" ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-3 rounded-lg border border-sky-200 bg-[#EDF8FF] p-3 text-xs text-[#06274B]"
        >
          <div className="flex items-start gap-2">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#007BC5]"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <p className="font-semibold">
                Enquiry validated — direct WhatsApp dispatch is awaiting client
                number confirmation.
              </p>
              <p className="text-[#46566B]">
                You can copy your prepared enquiry details below or visit our
                Woraiyur, Trichy office.
              </p>
              <button
                type="button"
                onClick={() => handleCopySummary(status.result.message)}
                className="inline-flex items-center gap-1.5 rounded border border-[#007BC5]/30 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#005BAA] hover:bg-sky-50"
              >
                <Copy className="h-3 w-3" aria-hidden="true" />
                <span>{copied ? "Copied summary" : "Copy enquiry summary"}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
