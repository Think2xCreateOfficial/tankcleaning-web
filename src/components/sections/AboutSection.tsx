import Image from "next/image";
import { ArrowRight, ClipboardCheck, MapPin, User } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { businessConfig } from "@/config/business";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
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
          {/* Left: Large Professional Cleaning Image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border-2 border-[#00A9E8]/35 bg-[#041B35] shadow-2xl">
              <Image
                src="/images/about/about-team.webp"
                alt="Water tank cleaning technicians preparing industrial vacuum and high-pressure cleaning equipment beside an overhead tank"
                width={1152}
                height={864}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          {/* Right: Business Introduction & CTA */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About R.K Water Tank Cleaning"
              title="A Cleaner Tank. A Healthier Home."
              align="left"
              theme="dark"
              titleId="about-heading"
            />

            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-slate-200 sm:text-base">
              <p>
                {businessConfig.name} is a Trichy-based cleaning service focused
                on helping customers maintain cleaner water storage tanks.
              </p>
              <p>
                Our five-step cleaning approach addresses accumulated sludge,
                dirt and deposits using suitable cleaning equipment and a
                structured process.
              </p>
              <p>
                We aim to make water tank cleaning straightforward, convenient
                and hygiene-focused for our customers.
              </p>
            </div>

            <dl className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/12 bg-white/6 p-3.5">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7CD9FF]">
                  <User className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Contact Person</span>
                </dt>
                <dd className="mt-1 font-heading text-sm font-bold text-white">
                  {businessConfig.contactPerson}
                </dd>
              </div>

              <div className="rounded-xl border border-white/12 bg-white/6 p-3.5">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7CD9FF]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className="mt-1 font-heading text-sm font-bold text-white">
                  Woraiyur, {businessConfig.address.city}
                </dd>
              </div>

              <div className="rounded-xl border border-white/12 bg-white/6 p-3.5">
                <dt className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7CD9FF]">
                  <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Methodology</span>
                </dt>
                <dd className="mt-1 font-heading text-sm font-bold text-white">
                  Five-Step Cleaning
                </dd>
              </div>
            </dl>

            <div className="mt-7">
              <ButtonLink href="#contact" variant="secondary" size="lg">
                <span>Discuss Requirements</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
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
