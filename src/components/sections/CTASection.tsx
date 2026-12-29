import { ArrowRight, CheckCircle2, Droplet, MapPin, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { businessConfig } from "@/config/business";

const CTA_POINTS = [
  "Five-Step Cleaning Process",
  "Overhead Tanks & Underground Sumps",
  "Homes, Apartments & Commercial Properties",
] as const;

export function CTASection() {
  return (
    <section
      id="cta"
      aria-labelledby="cta-heading"
      className="bg-[#EDF8FF] pt-12 sm:pt-16"
    >
      <Container className="pb-10 sm:pb-14">
        <div className="relative overflow-hidden rounded-2xl bg-[#06274B] px-6 py-8 text-white shadow-[0_20px_48px_-16px_rgba(6,39,75,0.45)] sm:px-10 sm:py-11 lg:px-12 lg:py-12">
          {/* Subtle top-right brand blue atmospheric accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#007BC5]/25 blur-2xl"
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2">
                <Droplet
                  className="h-4 w-4 shrink-0 text-[#00A9E8]"
                  aria-hidden="true"
                />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8CE0FF]">
                  Schedule Your Tank Cleaning in Trichy
                </p>
              </div>

              <h2
                id="cta-heading"
                className="font-heading mt-3 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-[36px]"
              >
                Keep Your Water Storage Tanks Clean &amp; Well-Maintained
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200/90 sm:text-base">
                Contact {businessConfig.name} in Woraiyur, Trichy to request a
                cleaning quotation for your overhead tank or underground
                sump.
              </p>

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {CTA_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-xs font-medium text-slate-100 sm:text-[13px]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#00A9E8]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-end xl:items-stretch">
              <ButtonLink
                href="#contact"
                variant="secondary"
                size="lg"
                className="w-full justify-center"
              >
                <span>Request a Cleaning Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              {businessConfig.phone.confirmed ? (
                <ButtonLink
                  href={`tel:${businessConfig.phone.raw}`}
                  variant="outlineLight"
                  size="lg"
                  className="w-full justify-center"
                >
                  <Phone className="h-4 w-4 text-[#00A9E8]" aria-hidden="true" />
                  <span>Call {businessConfig.phone.display}</span>
                </ButtonLink>
              ) : (
                <ButtonLink
                  href={businessConfig.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlineLight"
                  size="lg"
                  className="w-full justify-center"
                >
                  <MapPin
                    className="h-4 w-4 text-[#00A9E8]"
                    aria-hidden="true"
                  />
                  <span>Visit Us in Woraiyur, Trichy</span>
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </Container>

      <WaveDivider
        fillColor="#06274B"
        accentColor="#00A9E8"
        position="bottom"
        variant="gentle"
      />
    </section>
  );
}
