import { businessConfig } from "@/config/business";
import { normalizeIndianMobile, sanitizeText } from "@/lib/validation";
import type { EnquiryPayload } from "@/types";

export interface BuiltWhatsAppEnquiry {
  message: string;
  url: string | null;
  whatsappConfigured: boolean;
  normalizedMobile: string;
}

function formatPreferredDate(isoDate?: string): string | null {
  if (!isoDate) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return null;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

export function buildWhatsAppEnquiryMessage(payload: EnquiryPayload): string {
  const fullName = sanitizeText(payload.fullName, 80);
  const mobile = normalizeIndianMobile(payload.mobileNumber) ?? sanitizeText(payload.mobileNumber, 20);
  const formattedMobile = mobile.length === 10 ? `+91 ${mobile}` : mobile;
  const serviceType = sanitizeText(payload.serviceType, 80);
  const propertyType = payload.propertyType
    ? sanitizeText(payload.propertyType, 60)
    : "";
  const tankCapacity = payload.tankCapacity
    ? sanitizeText(payload.tankCapacity, 60)
    : "";
  const areaLocation = sanitizeText(payload.areaLocation, 120);
  const preferredDate = formatPreferredDate(payload.preferredDate);
  const additionalRequirements = payload.additionalRequirements
    ? sanitizeText(payload.additionalRequirements, 500)
    : "";

  const detailLines: string[] = [
    `Name: ${fullName}`,
    `Mobile: ${formattedMobile}`,
    `Service Type: ${serviceType}`,
  ];

  if (propertyType) {
    detailLines.push(`Property Type: ${propertyType}`);
  }
  if (tankCapacity) {
    detailLines.push(`Tank Capacity: ${tankCapacity}`);
  }
  detailLines.push(`Location: ${areaLocation}`);
  if (preferredDate) {
    detailLines.push(`Preferred Date: ${preferredDate}`);
  }

  const sections: string[] = [
    "*New Water Tank Cleaning Enquiry*",
    "",
    `Hello ${businessConfig.name},`,
    "",
    "I would like to request a quotation for water tank cleaning.",
    "",
    "*Customer Details*",
    "",
    detailLines.join("\n"),
  ];

  if (additionalRequirements) {
    sections.push("", "*Additional Requirements*", "", additionalRequirements);
  }

  sections.push(
    "",
    "Please share the service availability and quotation.",
    "",
    "Thank you.",
    "",
    `Enquiry Source: ${businessConfig.name} Website`
  );

  return sections.join("\n");
}

export function prepareWhatsAppEnquiry(
  payload: EnquiryPayload
): BuiltWhatsAppEnquiry {
  const message = buildWhatsAppEnquiryMessage(payload);
  const normalizedMobile =
    normalizeIndianMobile(payload.mobileNumber) ??
    sanitizeText(payload.mobileNumber, 20);

  if (!businessConfig.whatsapp.confirmed || !businessConfig.whatsapp.raw) {
    return {
      message,
      url: null,
      whatsappConfigured: false,
      normalizedMobile,
    };
  }

  const encodedText = encodeURIComponent(message);
  const url = `https://wa.me/${businessConfig.whatsapp.raw}?text=${encodedText}`;

  return {
    message,
    url,
    whatsappConfigured: true,
    normalizedMobile,
  };
}
