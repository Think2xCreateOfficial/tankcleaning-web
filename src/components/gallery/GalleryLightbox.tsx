"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GalleryWorkItem } from "@/types";

interface GalleryLightboxProps {
  items: GalleryWorkItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && activeIndex !== null) {
        onNavigate((activeIndex + 1) % items.length);
      } else if (event.key === "ArrowLeft" && activeIndex !== null) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !activeItem || activeIndex === null) return null;

  const goPrev = () =>
    onNavigate((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onNavigate((activeIndex + 1) % items.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Work photograph: ${activeItem.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041B35]/92 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartXRef.current = e.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartXRef.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
        const delta = endX - touchStartXRef.current;
        if (delta > 50) goPrev();
        if (delta < -50) goNext();
        touchStartXRef.current = null;
      }}
    >
      <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#06274B] shadow-2xl ring-1 ring-white/15">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-white sm:px-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#00A9E8]">
              {activeItem.category} • {activeIndex + 1} of {items.length}
            </p>
            <h3 className="font-heading text-sm font-bold sm:text-base">
              {activeItem.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9E8]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative h-[68vh] w-full bg-[#041B35]">
          <Image
            src={activeItem.imageSrc}
            alt={activeItem.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-contain"
          />

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous work photograph"
            className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#06274B]/80 text-white shadow-md ring-1 ring-white/25 transition-colors hover:bg-[#007BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9E8]"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next work photograph"
            className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#06274B]/80 text-white shadow-md ring-1 ring-white/25 transition-colors hover:bg-[#007BC5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9E8]"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="border-t border-white/10 bg-[#06274B] px-4 py-3 text-xs text-slate-200 sm:px-5 sm:text-sm">
          {activeItem.caption}
        </div>
      </div>
    </div>
  );
}
