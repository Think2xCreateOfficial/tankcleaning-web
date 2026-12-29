"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Copy, Info } from "lucide-react";
import { useForm } from "react-hook-form";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Button } from "@/components/ui/Button";
import { FormField, formInputBaseClasses } from "@/components/ui/FormField";
import { useEnquiry } from "@/hooks/useEnquiry";
import {
  PROPERTY_TYPE_OPTIONS,
  SERVICE_TYPE_OPTIONS,
  serviceEnquirySchema,
  TANK_CAPACITY_OPTIONS,
  type ServiceEnquiryValues,
} from "@/lib/validation";
import type { ServiceTypeOption } from "@/types";

interface ServiceEnquiryFormProps {
  selectedService?: ServiceTypeOption | "";
  selectionNonce?: number;
}

export function ServiceEnquiryForm({
  selectedService = "",
  selectionNonce = 0,
}: ServiceEnquiryFormProps) {
  const { status, submitEnquiry, resetStatus } = useEnquiry();
  const [copied, setCopied] = useState(false);

  const {
    register,
    reset,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ServiceEnquiryValues>({
    resolver: zodResolver(serviceEnquirySchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      serviceType: "",
      propertyType: "",
      tankCapacity: "",
      areaLocation: "",
      preferredDate: "",
      additionalRequirements: "",
    },
  });

  useEffect(() => {
    if (selectedService) {
      setValue("serviceType", selectedService, { shouldValidate: false });
      resetStatus();
    }
  }, [selectedService, selectionNonce, setValue, resetStatus]);

  const onSubmit = (values: ServiceEnquiryValues) => {
    setCopied(false);
    const enquiry = submitEnquiry({
      source: "contact",
      fullName: values.fullName,
      mobileNumber: values.mobileNumber,
      serviceType: values.serviceType,
      propertyType: values.propertyType,
      tankCapacity: values.tankCapacity,
      areaLocation: values.areaLocation,
      preferredDate: values.preferredDate,
      additionalRequirements: values.additionalRequirements,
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
    <div className="rounded-2xl border border-[#D5E6F5] bg-white p-5 shadow-[0_18px_42px_-16px_rgba(6,39,75,0.16)] sm:p-8">
      <div className="mb-6">
        <h3 className="font-heading text-xl font-extrabold text-[#06274B] sm:text-2xl">
          Request a Cleaning Quotation
        </h3>
        <p className="mt-1.5 text-sm text-[#46566B]">
          Share your tank and location details for an accurate quotation from{" "}
          R.K Water Tank Cleaning.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="contact-full-name"
            label="Full Name"
            required
            error={errors.fullName?.message}
          >
            <input
              id="contact-full-name"
              type="text"
              autoComplete="name"
              maxLength={80}
              placeholder="Enter your full name"
              aria-invalid={Boolean(errors.fullName)}
              className={formInputBaseClasses}
              {...register("fullName", { onChange: resetStatus })}
            />
          </FormField>

          <FormField
            id="contact-mobile-number"
            label="Mobile Number"
            required
            error={errors.mobileNumber?.message}
          >
            <input
              id="contact-mobile-number"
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
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="contact-service-type"
            label="Service Type"
            required
            error={errors.serviceType?.message}
          >
            <select
              id="contact-service-type"
              aria-invalid={Boolean(errors.serviceType)}
              className={formInputBaseClasses}
              {...register("serviceType", { onChange: resetStatus })}
            >
              <option value="">Select a cleaning service</option>
              {SERVICE_TYPE_OPTIONS.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="contact-property-type"
            label="Property Type"
            error={errors.propertyType?.message}
          >
            <select
              id="contact-property-type"
              className={formInputBaseClasses}
              {...register("propertyType", { onChange: resetStatus })}
            >
              <option value="">Select property type</option>
              {PROPERTY_TYPE_OPTIONS.map((property) => (
                <option key={property} value={property}>
                  {property}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField
            id="contact-tank-capacity"
            label="Tank Capacity"
            error={errors.tankCapacity?.message}
          >
            <select
              id="contact-tank-capacity"
              className={formInputBaseClasses}
              {...register("tankCapacity", { onChange: resetStatus })}
            >
              <option value="">Select approximate capacity</option>
              {TANK_CAPACITY_OPTIONS.map((capacity) => (
                <option key={capacity} value={capacity}>
                  {capacity}
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="contact-preferred-date"
            label="Preferred Service Date"
            error={errors.preferredDate?.message}
          >
            <input
              id="contact-preferred-date"
              type="date"
              className={formInputBaseClasses}
              {...register("preferredDate", { onChange: resetStatus })}
            />
          </FormField>
        </div>

        <FormField
          id="contact-area-location"
          label="Area / Location"
          required
          error={errors.areaLocation?.message}
        >
          <input
            id="contact-area-location"
            type="text"
            maxLength={120}
            placeholder="e.g., Woraiyur, Thillai Nagar, Trichy"
            aria-invalid={Boolean(errors.areaLocation)}
            className={formInputBaseClasses}
            {...register("areaLocation", { onChange: resetStatus })}
          />
        </FormField>

        <FormField
          id="contact-additional-requirements"
          label="Additional Requirements"
          error={errors.additionalRequirements?.message}
        >
          <textarea
            id="contact-additional-requirements"
            rows={3}
            maxLength={500}
            placeholder="Mention number of tanks, access notes, or questions"
            className={`${formInputBaseClasses} resize-y`}
            {...register("additionalRequirements", { onChange: resetStatus })}
          />
        </FormField>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>Get a Quote on WhatsApp</span>
        </Button>
      </form>

      {status.state === "rate_limited" ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-sm text-amber-900"
        >
          Please wait {status.secondsRemaining} second
          {status.secondsRemaining > 1 ? "s" : ""} before submitting again.
        </div>
      ) : null}

      {status.state === "ready_whatsapp" ? (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 rounded-xl border border-sky-200 bg-[#EDF8FF] p-4 text-sm text-[#06274B]"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#007BC5]"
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
                  className="mt-2 inline-flex items-center gap-1.5 font-semibold text-[#005BAA] underline"
                >
                  Open WhatsApp enquiry message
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
          className="mt-4 rounded-xl border border-sky-200 bg-[#EDF8FF] p-4 text-sm text-[#06274B]"
        >
          <div className="flex items-start gap-2.5">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#007BC5]"
              aria-hidden="true"
            />
            <div className="space-y-2">
              <p className="font-semibold">
                Your enquiry has been validated, and direct WhatsApp dispatch is
                awaiting client confirmation of the official business number.
              </p>
              <p className="text-xs leading-relaxed text-[#46566B]">
                No message has been sent yet. You can copy your structured
                enquiry summary below to keep on hand, or reach R.K Water Tank
                Cleaning at our Woraiyur, Trichy address.
              </p>
              <button
                type="button"
                onClick={() => handleCopySummary(status.result.message)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#007BC5]/30 bg-white px-3 py-1.5 text-xs font-semibold text-[#005BAA] hover:bg-sky-50"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copied ? "Copied summary" : "Copy enquiry summary"}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
