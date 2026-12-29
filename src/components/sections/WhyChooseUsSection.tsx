import Image from "next/image";
import { Award, Droplets, ShieldCheck, Users } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { whyChooseUsItems } from "@/data/cleaning-process";
import type { WhyChooseUsItem } from "@/types";

function BenefitIcon({ name }: { name: WhyChooseUsItem["iconName"] }) {
  const cls = "h-5 w-5 text-[#007BC5]";
  switch (name) {
    case "users":
      return <Users className={cls} aria-hidden="true" />;
    case "shieldCheck":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "droplets":
      return <Droplets className={cls} aria-hidden="true" />;
    case "award":
      return <Award className={cls} aria-hidden="true" />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-us-heading"
      className="border-y border-[#DCECF9] bg-[#EDF8FF] py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="A Cleaning Approach You Can Trust"
              description="Every water tank cleaning visit follows a clear, structured workflow designed around hygiene, water efficiency, and attention to detail."
              align="left"
              titleId="why-choose-us-heading"
            />

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {whyChooseUsItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#D5E6F5] bg-white p-4 shadow-xs"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDF8FF]">
                    <BenefitIcon name={item.iconName} />
                  </div>
                  <h3 className="font-heading mt-3 text-base font-extrabold text-[#06274B]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#46566B] sm:text-[13px]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#CBE4F8] bg-white p-2 shadow-[0_16px_40px_-16px_rgba(6,39,75,0.2)]">
              <Image
                src="/images/why-us/equipment-readiness.webp"
                alt="Organized water tank cleaning equipment including industrial wet vacuum, pressure washer, and submersible pump"
                width={1152}
                height={864}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
