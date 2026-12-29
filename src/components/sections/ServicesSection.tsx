"use client";

import {
  ArrowRight,
  Briefcase,
  Building2,
  Droplets,
  Home,
  Layers,
  Phone,
  Sparkles,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { businessConfig } from "@/config/business";
import { servicesData } from "@/data/services";
import type { ServiceItem, ServiceTypeOption } from "@/types";

interface ServicesSectionProps {
  onSelectService: (service: ServiceTypeOption) => void;
}

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  const iconClass = "h-6 w-6 text-white";
  switch (name) {
    case "droplets":
      return <Droplets className={iconClass} aria-hidden="true" />;
    case "layers":
      return <Layers className={iconClass} aria-hidden="true" />;
    case "home":
      return <Home className={iconClass} aria-hidden="true" />;
    case "building2":
      return <Building2 className={iconClass} aria-hidden="true" />;
    case "briefcase":
      return <Briefcase className={iconClass} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Professional Water Tank Cleaning Solutions"
          description="Cleaning solutions designed around different water storage requirements."
          titleId="services-heading"
        />

        {/* Reference-aligned cards: circular blue icon container overlapping soft ice-blue card */}
        <div className="mt-12 grid gap-x-6 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service) => (
            <article
              key={service.id}
              className="group relative flex flex-col items-center rounded-2xl border border-[#D5E6F5] bg-[#EDF8FF] px-6 pt-11 pb-7 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#007BC5]/50 hover:shadow-[0_16px_36px_-14px_rgba(0,91,170,0.22)]"
            >
              <div className="absolute -top-7 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#06274B] shadow-md transition-colors duration-200 group-hover:bg-[#007BC5]">
                <ServiceIcon name={service.iconName} />
              </div>

              <h3 className="font-heading text-lg font-extrabold text-[#06274B]">
                {service.title}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#46566B]">
                {service.description}
              </p>

              <div className="mt-5">
                <a
                  href="#contact"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#007BC5]/25 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#005BAA] transition-colors hover:border-[#007BC5] hover:bg-[#007BC5] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007BC5]"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href="#contact" variant="primary" size="lg">
            <span>Get a Cleaning Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>

          {businessConfig.phone.confirmed ? (
            <a
              href={`tel:${businessConfig.phone.raw}`}
              className="inline-flex items-center gap-2.5 text-sm font-bold text-[#06274B] hover:text-[#007BC5]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDF8FF] text-[#007BC5]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>Call {businessConfig.phone.display}</span>
            </a>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
