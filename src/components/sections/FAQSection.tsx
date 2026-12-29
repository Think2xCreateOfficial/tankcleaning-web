"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqItems } from "@/data/faqs";

export function FAQSection() {
  const [openId, setOpenId] = useState<string>(faqItems[0]?.id ?? "");

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          description="Clear answers about our five-step water tank cleaning process and booking enquiries."
          titleId="faq-heading"
        />

        <div className="mx-auto mt-10 max-w-3xl divide-y divide-[#DCECF9] overflow-hidden rounded-2xl border border-[#D5E6F5] bg-white shadow-xs">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F8FCFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#007BC5] sm:px-6 sm:py-5"
                  >
                    <span className="font-heading text-sm font-bold text-[#06274B] sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#007BC5] transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-[#46566B] sm:px-6">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
