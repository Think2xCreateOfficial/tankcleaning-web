"use client";

import { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { CleaningProcessSection } from "@/components/sections/CleaningProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CTASection } from "@/components/sections/CTASection";
import { FAQSection } from "@/components/sections/FAQSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServiceAreasSection } from "@/components/sections/ServiceAreasSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { WorkShowcaseSection } from "@/components/sections/WorkShowcaseSection";
import type { ServiceTypeOption } from "@/types";

export function LandingPageClient() {
  const [selectedService, setSelectedService] = useState<ServiceTypeOption | "">(
    ""
  );
  const [selectionNonce, setSelectionNonce] = useState(0);

  const handleSelectService = (service: ServiceTypeOption) => {
    setSelectedService(service);
    setSelectionNonce((prev) => prev + 1);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#007BC5] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        {/* 01. Hero and Quick Enquiry */}
        <HeroSection />
        {/* 02. Our Cleaning Services */}
        <ServicesSection onSelectService={handleSelectService} />
        {/* 03. About R.K Water Tank Cleaning */}
        <AboutSection />
        {/* 04. Five-Step Cleaning Process */}
        <CleaningProcessSection />
        {/* 05. Why Choose Us */}
        <WhyChooseUsSection />
        {/* 06. Our Completed Works */}
        <WorkShowcaseSection />
        {/* 07. Customer Segments and Service Areas */}
        <ServiceAreasSection />
        {/* 08. Contact and Service Enquiry */}
        <ContactSection
          selectedService={selectedService}
          selectionNonce={selectionNonce}
        />
        {/* 09. Frequently Asked Questions */}
        <FAQSection />
        {/* Pre-Footer Conversion CTA */}
        <CTASection />
      </main>

      {/* 10. Footer */}
      <Footer onSelectService={handleSelectService} />

    </div>
  );
}
