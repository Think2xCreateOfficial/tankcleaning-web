import type { ProcessStep, WhyChooseUsItem } from "@/types";

export const cleaningProcessSteps: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Dewatering",
    subtitle: "If Required",
    description:
      "Where required, suitable pumps are used to remove stored water before cleaning begins.",
    imageSrc: "/images/process/step-01-dewatering.webp",
    imageAlt:
      "Submersible dewatering pump draining remaining water from a concrete water storage tank",
    iconName: "waves",
  },
  {
    stepNumber: "02",
    title: "Sludge Removal",
    description:
      "Accumulated mud, sludge and debris are removed from the tank floor and corners.",
    imageSrc: "/images/process/step-02-sludge.webp",
    imageAlt:
      "Technician with protective gear removing settled mud and sludge from the floor and corners of a water tank",
    iconName: "shovel",
  },
  {
    stepNumber: "03",
    title: "High-Pressure Scrubbing",
    description:
      "Suitable pressure-cleaning equipment helps remove stubborn deposits, algae and buildup from accessible surfaces.",
    imageSrc: "/images/process/step-03-scrubbing.webp",
    imageAlt:
      "Technician using high-pressure jet equipment to scrub algae and deposits off tiled tank walls",
    iconName: "spray",
  },
  {
    stepNumber: "04",
    title: "Vacuuming",
    description:
      "Industrial wet vacuum equipment is used to remove remaining dirt particles and residual debris.",
    imageSrc: "/images/process/step-04-vacuuming.webp",
    imageAlt:
      "Technician operating an industrial wet vacuum cleaner to extract residual dirt and water from a tank floor",
    iconName: "wind",
  },
  {
    stepNumber: "05",
    title: "Final Rinse",
    description:
      "The tank receives a final rinse to remove remaining cleaning residue and loose dirt.",
    imageSrc: "/images/process/step-05-rinse.webp",
    imageAlt:
      "Clean tiled water tank interior receiving a final fresh-water rinse spray",
    iconName: "droplet",
  },
];

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: "skilled-team",
    title: "Skilled Cleaning Team",
    description: "A structured approach to carrying out water tank cleaning.",
    iconName: "users",
  },
  {
    id: "hygiene-focused",
    title: "Hygiene-Focused Process",
    description:
      "Attention to accumulated dirt, sludge and unwanted deposits.",
    iconName: "shieldCheck",
  },
  {
    id: "water-efficient",
    title: "Water-Efficient Approach",
    description:
      "Cleaning methods intended to avoid unnecessary water wastage.",
    iconName: "droplets",
  },
  {
    id: "quality-focused",
    title: "Quality-Focused Cleaning",
    description: "A step-by-step process with attention to cleaning detail.",
    iconName: "award",
  },
];
