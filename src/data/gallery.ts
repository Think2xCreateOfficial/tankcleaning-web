import type { BeforeAfterPair, GalleryWorkItem } from "@/types";

/**
 * Genuine client-provided photographs of completed and in-progress water tank
 * and underground sump cleaning work.
 */
export const genuineWorkGallery: GalleryWorkItem[] = [
  {
    id: "work-01",
    title: "Overhead Tank — Accumulated Sediment Inspection",
    category: "Overhead Tank",
    caption:
      "Pre-cleaning inspection showing accumulated dark residue inside an overhead tank before sludge removal and pressure washing.",
    imageSrc: "/images/works/work-01-overhead-before.webp",
    imageAlt:
      "Interior of an overhead water storage tank prior to cleaning showing dark surface buildup and suction hose",
    width: 1200,
    height: 1600,
    verifiedClientWork: true,
  },
  {
    id: "work-02",
    title: "Blue Overhead Tank — Completed Cleaning",
    category: "Overhead Tank",
    caption:
      "Clean ribbed interior walls and base of a residential blue overhead water storage tank after five-step cleaning and rinsing.",
    imageSrc: "/images/works/work-02-overhead-blue-clean.webp",
    imageAlt:
      "Cleaned blue plastic overhead water tank interior with spotless walls and outlet fitting",
    width: 1200,
    height: 1600,
    verifiedClientWork: true,
  },
  {
    id: "work-03",
    title: "White Overhead Tank — Completed Cleaning",
    category: "Overhead Tank",
    caption:
      "Freshly cleaned white overhead tank interior showing clear wall ridges, base, and float assembly.",
    imageSrc: "/images/works/work-03-overhead-white-clean.webp",
    imageAlt:
      "Spotless white overhead water storage tank interior after thorough cleaning and final rinse",
    width: 1200,
    height: 1600,
    verifiedClientWork: true,
  },
  {
    id: "work-04",
    title: "White Tiled Underground Sump — Completed",
    category: "Underground Sump",
    caption:
      "Cleaned white ceramic-tiled underground sump walls, floor drain pit, and inlet piping after vacuuming and rinse.",
    imageSrc: "/images/works/work-04-sump-white-tiles.webp",
    imageAlt:
      "Clean white tiled underground water storage sump showing clear floor tiles and pipe lines",
    width: 1200,
    height: 1600,
    verifiedClientWork: true,
  },
  {
    id: "work-05",
    title: "Blue Tiled Underground Sump — Final Rinse",
    category: "Underground Sump",
    caption:
      "Spotless blue-tiled underground sump floor and wall joints after scrubbing, wet vacuuming, and final rinse.",
    imageSrc: "/images/works/work-05-sump-blue-tiles.webp",
    imageAlt:
      "Cleaned blue-tiled underground sump floor after final fresh-water rinse",
    width: 1200,
    height: 1600,
    verifiedClientWork: true,
  },
  {
    id: "work-06",
    title: "Rooftop Overhead Tank — Vacuum Setup",
    category: "Equipment & Process",
    caption:
      "Industrial wet vacuum equipment deployed on a residential terrace for overhead water tank cleaning.",
    imageSrc: "/images/works/work-06-rooftop-vacuum-setup.webp",
    imageAlt:
      "Rooftop residential overhead water tank connected to industrial wet vacuum equipment during cleaning",
    width: 1200,
    height: 1600,
    verifiedClientWork: true,
  },
];

/**
 * Add matched Before & After image pairs from the SAME tank job here once
 * client-verified same-angle pairs are supplied.
 * Keeping this empty prevents misleading transformations between unrelated tanks.
 */
export const verifiedBeforeAfterPairs: BeforeAfterPair[] = [];
