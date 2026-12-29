import type { ServiceItem } from "@/types";

export const servicesData: ServiceItem[] = [
  {
    id: "overhead-tank-cleaning",
    title: "Overhead Water Tank Cleaning",
    shortLabel: "Overhead Water Tank",
    description:
      "Removal of accumulated dirt, sludge and deposits from overhead water storage tanks.",
    iconName: "droplets",
  },
  {
    id: "underground-sump-cleaning",
    title: "Underground Sump Cleaning",
    shortLabel: "Underground Sump",
    description:
      "Thorough cleaning of underground water storage sumps and accessible internal surfaces.",
    iconName: "layers",
    featured: true,
  },
  {
    id: "residential-tank-cleaning",
    title: "Residential Tank Cleaning",
    shortLabel: "Residential Tank",
    description:
      "Water tank cleaning solutions for individual houses and residential properties.",
    iconName: "home",
  },
  {
    id: "apartment-tank-cleaning",
    title: "Apartment Tank Cleaning",
    shortLabel: "Apartment Tank",
    description:
      "Cleaning solutions for shared water storage tanks in apartment buildings.",
    iconName: "building2",
  },
  {
    id: "commercial-tank-cleaning",
    title: "Commercial Tank Cleaning",
    shortLabel: "Commercial Tank",
    description:
      "Water storage cleaning solutions for offices and commercial properties.",
    iconName: "briefcase",
  },
  {
    id: "deep-tank-cleaning",
    title: "Deep Tank Cleaning",
    shortLabel: "Deep Tank Cleaning",
    description:
      "Detailed cleaning using the provided five-step cleaning methodology.",
    iconName: "sparkles",
  },
];
