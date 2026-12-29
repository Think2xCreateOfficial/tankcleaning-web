import Image from "next/image";
import {
  ArrowRight,
  Briefcase,
  Building2,
  ExternalLink,
  Home,
  MapPin,
  Store,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { businessConfig } from "@/config/business";

const PROPERTY_SEGMENTS = [
  {
    title: "Individual Houses",
    description: "Overhead tanks and underground sumps for independent homes.",
    icon: Home,
  },
  {
    title: "Residential Apartments",
    description: "Shared water storage tanks in apartment complexes.",
    icon: Building2,
  },
  {
    title: "Offices",
    description: "Water storage maintenance for workplace buildings.",
    icon: Briefcase,
  },
  {
    title: "Commercial Properties",
    description: "Water tanks and sumps for shops and commercial premises.",
    icon: Store,
  },
] as const;

export function ServiceAreasSection() {
  return (
    <section
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="relative bg-[#06274B] text-white"
    >
      <WaveDivider
        fillColor="#FFFFFF"
        accentColor="#00A9E8"
        position="top"
        variant="gentle"
      />

      <Container className="py-10 sm:py-14 lg:py-18">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Property Types & Location"
              title="Cleaning Solutions for Every Property"
              align="left"
              theme="dark"
              titleId="service-areas-heading"
            />

            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {PROPERTY_SEGMENTS.map((segment) => {
                const Icon = segment.icon;
                return (
                  <div
                    key={segment.title}
                    className="rounded-xl border border-white/12 bg-white/6 p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#007BC5]/35 text-[#00A9E8]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-sm font-extrabold text-white">
                        {segment.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {segment.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 rounded-2xl border border-[#00A9E8]/30 bg-[#041B35]/70 p-5">
              <div className="flex items-center gap-2 text-[#00A9E8]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-heading text-base font-extrabold text-white">
                  Water Tank Cleaning in Trichy
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Based in Woraiyur, {businessConfig.name} welcomes enquiries from
                customers looking for professional water tank cleaning services
                in Trichy.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <ButtonLink href="#contact" variant="secondary" size="md">
                  <span>Check Availability</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                <a
                  href={businessConfig.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span>View Location</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border-2 border-[#00A9E8]/35 bg-[#041B35] shadow-2xl">
              <Image
                src="/images/areas/trichy-properties.webp"
                alt="Residential houses and apartment buildings with rooftop water storage tanks in Trichy"
                width={1344}
                height={756}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </Container>

      <WaveDivider
        fillColor="#FFFFFF"
        accentColor="#00A9E8"
        position="bottom"
        variant="asymmetric"
      />
    </section>
  );
}
