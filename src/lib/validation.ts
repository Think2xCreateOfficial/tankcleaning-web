import { z } from "zod";
import type {
  PropertyTypeOption,
  ServiceTypeOption,
  TankCapacityOption,
  TankTypeOption,
} from "@/types";

export const TANK_TYPE_OPTIONS: readonly TankTypeOption[] = [
  "Overhead Water Tank",
  "Underground Sump",
  "Both",
  "Other",
] as const;

export const SERVICE_TYPE_OPTIONS: readonly ServiceTypeOption[] = [
  "Overhead Water Tank Cleaning",
  "Underground Sump Cleaning",
  "Residential Tank Cleaning",
  "Apartment Tank Cleaning",
  "Commercial Tank Cleaning",
  "Deep Tank Cleaning",
] as const;

export const PROPERTY_TYPE_OPTIONS: readonly PropertyTypeOption[] = [
  "Individual House",
  "Apartment",
  "Office",
  "Commercial Property",
  "Other",
] as const;

export const TANK_CAPACITY_OPTIONS: readonly TankCapacityOption[] = [
  "Below 500 litres",
  "500–1,000 litres",
  "1,000–2,000 litres",
  "2,000–5,000 litres",
  "Above 5,000 litres",
  "Not Sure",
] as const;

export function sanitizeText(value: string, maxLength = 300): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes an Indian 10-digit mobile number (with optional +91 / 91 / 0 prefix).
 * Returns null if invalid.
 */
export function normalizeIndianMobile(raw: string): string | null {
  const digitsOnly = raw.replace(/\D/g, "");
  let national = digitsOnly;

  if (digitsOnly.length === 12 && digitsOnly.startsWith("91")) {
    national = digitsOnly.slice(2);
  } else if (digitsOnly.length === 11 && digitsOnly.startsWith("0")) {
    national = digitsOnly.slice(1);
  }

  if (/^[6-9]\d{9}$/.test(national)) {
    return national;
  }

  return null;
}

const indianMobileSchema = z
  .string()
  .trim()
  .min(1, "Please enter your mobile number.")
  .max(20, "Mobile number is too long.")
  .refine((val) => normalizeIndianMobile(val) !== null, {
    message: "Please enter a valid 10-digit Indian mobile number.",
  });

export const quickEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Full name must be 80 characters or fewer."),
  mobileNumber: indianMobileSchema,
  tankType: z.string().trim().min(1, "Please select a tank type.").max(60),
  areaLocation: z
    .string()
    .trim()
    .min(2, "Please enter your area or location in Trichy.")
    .max(120, "Area / Location must be 120 characters or fewer."),
});

export type QuickEnquiryValues = z.infer<typeof quickEnquirySchema>;

export const serviceEnquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Full name must be 80 characters or fewer."),
  mobileNumber: indianMobileSchema,
  serviceType: z
    .string()
    .trim()
    .min(1, "Please select a service type.")
    .max(80),
  propertyType: z.string().trim().max(60).optional().or(z.literal("")),
  tankCapacity: z.string().trim().max(60).optional().or(z.literal("")),
  areaLocation: z
    .string()
    .trim()
    .min(2, "Please enter your area or location.")
    .max(120, "Area / Location must be 120 characters or fewer."),
  preferredDate: z
    .string()
    .trim()
    .max(20)
    .refine(
      (val) => {
        if (!val) return true;
        return /^\d{4}-\d{2}-\d{2}$/.test(val);
      },
      { message: "Please select a valid date." }
    )
    .optional()
    .or(z.literal("")),
  additionalRequirements: z
    .string()
    .trim()
    .max(500, "Additional requirements must be 500 characters or fewer.")
    .optional()
    .or(z.literal("")),
});

export type ServiceEnquiryValues = z.infer<typeof serviceEnquirySchema>;
