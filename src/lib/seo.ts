import { businessConfig } from "@/config/business";
import { servicesData } from "@/data/services";

export const seoMeta = {
  title: "Water Tank Cleaning in Trichy | R.K Water Tank Cleaning",
  description:
    "Looking for professional water tank cleaning in Trichy? R.K Water Tank Cleaning in Woraiyur offers a structured five-step cleaning process. Request a quote.",
  keywords: [
    "Water Tank Cleaning in Trichy",
    "Water tank cleaning services in Trichy",
    "Water tank cleaning in Tiruchirappalli",
    "Water tank cleaning in Woraiyur",
    "Professional water tank cleaning",
    "Overhead tank cleaning in Trichy",
    "Underground sump cleaning in Trichy",
  ],
};

export function buildLocalBusinessJsonLd() {
  const baseSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessConfig.name,
    description: seoMeta.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${businessConfig.address.street}, ${businessConfig.address.locality}`,
      addressLocality: businessConfig.address.fullCity,
      addressRegion: businessConfig.address.state,
      postalCode: businessConfig.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: businessConfig.address.fullCity,
    },
    founder: {
      "@type": "Person",
      name: businessConfig.contactPerson,
    },
    hasMap: businessConfig.mapsSearchUrl,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Water Tank Cleaning Services",
      itemListElement: servicesData.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
        },
      })),
    },
  };

  if (businessConfig.siteUrl) {
    baseSchema.url = businessConfig.siteUrl;
    baseSchema.image = `${businessConfig.siteUrl}/images/seo/og-image.jpg`;
    baseSchema.logo = `${businessConfig.siteUrl}/images/brand/rk-logo.png`;
  }

  if (businessConfig.phone.confirmed) {
    baseSchema.telephone = businessConfig.phone.raw;
  }

  if (businessConfig.email.confirmed) {
    baseSchema.email = businessConfig.email.raw;
  }

  return baseSchema;
}
