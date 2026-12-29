"use client";

import { useState } from "react";
import Image from "next/image";
import { Camera, Expand } from "lucide-react";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { genuineWorkGallery } from "@/data/gallery";
import type { GalleryWorkItem } from "@/types";

type CategoryFilter = "All" | GalleryWorkItem["category"];

const CATEGORIES: readonly CategoryFilter[] = [
  "All",
  "Overhead Tank",
  "Underground Sump",
  "Equipment & Process",
];

export function WorkShowcaseSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? genuineWorkGallery
      : genuineWorkGallery.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Our Work Showcase"
          title="See the Difference Professional Cleaning Makes"
          description="Explore our water tank cleaning work and the attention given to every cleaning stage."
          titleId="works-heading"
        />

        {/* Category Filter */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Filter work photographs by category"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                aria-pressed={active}
                className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-bold transition-colors sm:text-sm ${
                  active
                    ? "bg-[#06274B] text-white shadow-xs"
                    : "border border-[#D5E6F5] bg-[#F7FBFF] text-[#06274B] hover:bg-[#EDF8FF]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Gallery: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#D5E6F5] bg-white shadow-xs transition-shadow duration-200 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View larger photograph: ${item.title}`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007BC5]"
              >
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  width={item.width}
                  height={item.height}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-md bg-[#06274B]/82 px-2.5 py-1 text-[11px] font-bold text-white">
                  <Camera className="h-3 w-3 text-[#00A9E8]" aria-hidden="true" />
                  <span>{item.category}</span>
                </span>
                <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#06274B] shadow-md transition-transform group-hover:scale-105">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-heading text-sm font-extrabold text-[#06274B] sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#46566B] sm:text-[13px]">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </section>
  );
}
