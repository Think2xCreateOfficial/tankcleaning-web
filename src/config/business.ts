export interface ContactChannel {
  /** Confirmed human-readable display value; empty string until client confirms. */
  display: string;
  /** Raw normalized value for href (e.g. +919876543210 or 919876543210 for wa.me). */
  raw: string;
  /** True only when verified by the client for public display and live dispatch. */
  confirmed: boolean;
}

function normalizePhone(value: string | undefined): string {
  if (!value) return "";
  return value.replace(/[^\d+]/g, "").trim();
}

function normalizeWhatsAppDigits(value: string | undefined): string {
  if (!value) return "";
  const digits = value.replace(/\D/g, "");
  if (digits.length === 10 && /^[6-9]/.test(digits)) {
    return `91${digits}`;
  }
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits;
  }
  return "";
}

const envPhone = process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim() || "+91 9894523666";
const envWhatsApp = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP?.trim() || "+91 9842476591";
const envEmail = process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() ?? "";
const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://rkwatertankcleaning.think2xcreate.com"
);
if (!["https:", "http:"].includes(siteUrl.protocol) || siteUrl.username || siteUrl.password ||
    siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path.");
}

const normalizedPhoneRaw = normalizePhone(envPhone);
const normalizedWhatsAppDigits = normalizeWhatsAppDigits(envWhatsApp);

export const businessConfig = {
  name: "R.K Water Tank Cleaning",
  shortName: "R.K Tank Cleaning",
  tagline: "Clean Water • Healthy Life",
  contactPerson: "R. Krishna",
  category: "Professional Water Tank Cleaning Services",
  address: {
    street: "140, Nethaji Main Road",
    locality: "Fathima Nagar, Woraiyur",
    city: "Trichy",
    fullCity: "Tiruchirappalli",
    postalCode: "620003",
    state: "Tamil Nadu",
    country: "India",
    formattedSingleLine:
      "140, Nethaji Main Road, Fathima Nagar, Woraiyur, Trichy – 620003, Tamil Nadu, India",
    formattedLines: [
      "140, Nethaji Main Road,",
      "Fathima Nagar, Woraiyur,",
      "Trichy – 620003,",
      "Tamil Nadu, India.",
    ],
  },
  mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    "R.K Water Tank Cleaning, 140 Nethaji Main Road, Fathima Nagar, Woraiyur, Trichy 620003, Tamil Nadu"
  )}`,
  siteUrl: siteUrl.origin,
  phone: {
    display: envPhone,
    raw: normalizedPhoneRaw,
    confirmed: Boolean(envPhone && normalizedPhoneRaw.length >= 10),
  } satisfies ContactChannel,
  whatsapp: {
    display: envWhatsApp,
    raw: normalizedWhatsAppDigits,
    confirmed: Boolean(normalizedWhatsAppDigits.length === 12),
  } satisfies ContactChannel,
  email: {
    display: envEmail,
    raw: envEmail,
    confirmed: Boolean(envEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(envEmail)),
  } satisfies ContactChannel,
  developer: {
    name: "Think2xCreate",
    url: "https://www.think2xcreate.com/",
  },
} as const;
