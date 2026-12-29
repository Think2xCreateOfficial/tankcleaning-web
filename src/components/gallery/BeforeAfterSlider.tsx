"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import type { BeforeAfterPair } from "@/types";

interface BeforeAfterSliderProps {
  pair: BeforeAfterPair;
}

export function BeforeAfterSlider({ pair }: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const next = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(0, Math.min(100, Math.round(next))));
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 5;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPosition((prev) => Math.max(0, prev - step));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPosition((prev) => Math.min(100, prev + step));
    } else if (e.key === "Home") {
      e.preventDefault();
      setPosition(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setPosition(100);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#D5E6F5] bg-white shadow-sm">
      <div
        ref={containerRef}
        className="relative aspect-[4/3] w-full cursor-ew-resize overflow-hidden select-none touch-none bg-slate-900"
        onPointerDown={(e) => {
          setIsDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!isDragging) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setIsDragging(false)}
        onPointerCancel={() => setIsDragging(false)}
      >
        {/* After Image (Full Background) */}
        <Image
          src={pair.afterSrc}
          alt={pair.afterAlt}
          fill
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />

        {/* Before Image (Clipped Foreground) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={pair.beforeSrc}
            alt={pair.beforeAlt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-[#06274B]/85 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-md bg-[#007BC5]/90 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
          After
        </span>

        {/* Divider & Focusable Slider Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={`Before and after comparison for ${pair.title}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={position}
          onKeyDown={handleKeyDown}
          style={{ left: `${position}%` }}
          className="absolute inset-y-0 -ml-0.5 w-1 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A9E8]"
        >
          <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#007BC5] text-white shadow-lg">
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="border-t border-[#E6F0F9] bg-[#F7FBFF] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-heading text-sm font-bold text-[#06274B] sm:text-base">
            {pair.title}
          </h3>
          {pair.isIllustrative ? (
            <span className="rounded-md bg-[#EDF8FF] px-2 py-0.5 text-[11px] font-semibold text-[#005BAA]">
              {pair.noticeText}
            </span>
          ) : null}
        </div>
        <p className="mt-1 text-xs text-[#46566B]">{pair.description}</p>
      </div>
    </div>
  );
}
