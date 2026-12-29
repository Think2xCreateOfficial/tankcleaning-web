"use client";

import { useCallback } from "react";
import { QuickEnquiryForm } from "@/components/forms/QuickEnquiryForm";
import { Container } from "@/components/ui/Container";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { HeroContent } from "@/components/sections/hero/HeroContent";
import { HeroTrustIndicators } from "@/components/sections/hero/HeroTrustIndicators";
import {
  HeroEnvironmentBackground,
  HeroTechnicianOverlay,
} from "@/components/sections/hero/HeroVisual";

export function HeroSection() {
  const handleBookClick = useCallback(() => {
    const formContainer = document.getElementById("hero-quote-form");
    const firstInput = document.getElementById("hero-full-name");

    if (formContainer) {
      const rect = formContainer.getBoundingClientRect();
      const isComfortablyVisible =
        rect.top >= 70 && rect.bottom <= window.innerHeight - 16;

      if (!isComfortablyVisible) {
        formContainer.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }

    if (firstInput instanceof HTMLInputElement) {
      window.setTimeout(() => {
        firstInput.focus({ preventScroll: true });
      }, 220);
    }
  }, []);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#04172F] text-white"
    >
      {/* Layer 01: Full-bleed rooftop water tank environmental backdrop */}
      <HeroEnvironmentBackground />

      {/* Main Content Container aligned strictly with Header (max-w-[1260px]) */}
      <Container className="relative z-10 pt-8 pb-6 sm:pt-11 sm:pb-8 md:pt-12 xl:pt-14 xl:pb-12">
        <div className="relative flex flex-col gap-6 md:gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
          {/* Desktop Layer 02: Center-Channel Background-Overlay Technician (strictly between left 495px content & right 376px form) */}
          <div className="pointer-events-none hidden xl:absolute xl:bottom-[-48px] xl:left-[472px] xl:z-0 xl:block xl:w-[332px]">
            <HeroTechnicianOverlay />
          </div>

          {/* Left Zone (Headline, Copy, CTAs, Trust Indicators) + Mobile/Tablet Integrated Visual */}
          <div className="relative z-20 flex flex-col gap-6 md:grid md:grid-cols-12 md:items-end md:gap-6 xl:block xl:w-[495px] xl:shrink-0">
            <div className="md:col-span-7 xl:w-full">
              <HeroContent onBookClick={handleBookClick} />

              <div className="hidden md:mt-7 md:block md:border-t md:border-white/14 md:pt-5">
                <HeroTrustIndicators />
              </div>
            </div>

            {/* Mobile & Tablet Integrated Background-Overlay Technician (hidden on xl+ where center overlay takes over) */}
            <div className="flex justify-center md:col-span-5 md:justify-end xl:hidden">
              <div className="w-[235px] sm:w-[265px] md:w-[285px]">
                <HeroTechnicianOverlay />
              </div>
            </div>

            {/* Mobile-only Trust Indicators between Technician and Form */}
            <div className="border-t border-white/14 pt-4 md:hidden">
              <HeroTrustIndicators />
            </div>
          </div>

          {/* Right Zone: Approved Floating White Enquiry Form (LOCKED COMPONENT) */}
          <div
            id="hero-quote-form"
            className="animate-hero-form relative z-20 mx-auto w-full max-w-[460px] xl:mx-0 xl:w-[376px] xl:shrink-0"
          >
            <QuickEnquiryForm />
          </div>
        </div>
      </Container>

      {/* Organic water-wave transition */}
      <div className="relative z-20 -mt-1 sm:-mt-2 xl:-mt-3">
        <WaveDivider
          fillColor="#FFFFFF"
          accentColor="#00A9E8"
          position="bottom"
          variant="asymmetric"
        />
      </div>
    </section>
  );
}
