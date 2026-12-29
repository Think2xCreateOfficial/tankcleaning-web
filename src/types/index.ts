export type TankTypeOption =
  | "Overhead Water Tank"
  | "Underground Sump"
  | "Both"
  | "Other";

export type ServiceTypeOption =
  | "Overhead Water Tank Cleaning"
  | "Underground Sump Cleaning"
  | "Residential Tank Cleaning"
  | "Apartment Tank Cleaning"
  | "Commercial Tank Cleaning"
  | "Deep Tank Cleaning";

export type PropertyTypeOption =
  | "Individual House"
  | "Apartment"
  | "Office"
  | "Commercial Property"
  | "Other";

export type TankCapacityOption =
  | "Below 500 litres"
  | "500–1,000 litres"
  | "1,000–2,000 litres"
  | "2,000–5,000 litres"
  | "Above 5,000 litres"
  | "Not Sure";

export interface ServiceItem {
  id: string;
  title: ServiceTypeOption;
  shortLabel: string;
  description: string;
  iconName:
    | "droplets"
    | "layers"
    | "home"
    | "building2"
    | "briefcase"
    | "sparkles";
  featured?: boolean;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  subtitle?: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  iconName: "waves" | "shovel" | "spray" | "wind" | "droplet";
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: "users" | "shieldCheck" | "droplets" | "award";
}

export interface GalleryWorkItem {
  id: string;
  title: string;
  category: "Overhead Tank" | "Underground Sump" | "Equipment & Process";
  caption: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  verifiedClientWork: boolean;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  description: string;
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  isIllustrative: boolean;
  noticeText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface EnquiryPayload {
  source: "hero" | "contact";
  fullName: string;
  mobileNumber: string;
  serviceType: string;
  propertyType?: string;
  tankCapacity?: string;
  areaLocation: string;
  preferredDate?: string;
  additionalRequirements?: string;
}
