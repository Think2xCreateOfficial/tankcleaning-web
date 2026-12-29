import Image from "next/image";
import {
  Droplet,
  Shovel,
  SprayCan,
  Waves,
  Wind,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cleaningProcessSteps } from "@/data/cleaning-process";
import type { ProcessStep } from "@/types";

function StepIcon({ name }: { name: ProcessStep["iconName"] }) {
  const cls = "h-4 w-4 text-[#007BC5]";
  switch (name) {
    case "waves":
      return <Waves className={cls} aria-hidden="true" />;
    case "shovel":
      return <Shovel className={cls} aria-hidden="true" />;
    case "spray":
      return <SprayCan className={cls} aria-hidden="true" />;
    case "wind":
      return <Wind className={cls} aria-hidden="true" />;
    case "droplet":
      return <Droplet className={cls} aria-hidden="true" />;
  }
}

export function CleaningProcessSection() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-white py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="Our Five-Step Water Tank Cleaning Process"
          description="A systematic approach to removing accumulated dirt and deposits from water storage tanks."
          titleId="process-heading"
        />

        {/* Desktop 5-step grid; readable stacked/vertical timeline layout on mobile */}
        <ol className="relative mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-4">
          {cleaningProcessSteps.map((step, index) => (
            <li
              key={step.stepNumber}
              className="relative flex flex-col overflow-hidden rounded-2xl border border-[#D5E6F5] bg-[#F8FCFF] shadow-xs transition-shadow duration-200 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <Image
                  src={step.imageSrc}
                  alt={step.imageAlt}
                  width={960}
                  height={720}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 inline-flex h-8 min-w-[34px] items-center justify-center rounded-lg bg-[#007BC5] px-2 font-heading text-xs font-extrabold tracking-wider text-white shadow">
                  {step.stepNumber}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDF8FF] ring-1 ring-[#CBE4F8]">
                    <StepIcon name={step.iconName} />
                  </span>
                  <div>
                    <h3 className="font-heading text-[15px] font-extrabold leading-snug text-[#06274B]">
                      {step.title}
                    </h3>
                    {step.subtitle ? (
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#007BC5]">
                        ({step.subtitle})
                      </p>
                    ) : null}
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#46566B] sm:text-[13px]">
                  {step.description}
                </p>

                <p className="mt-auto pt-3 text-[11px] font-semibold text-[#005BAA] xl:hidden">
                  Step {index + 1} of {cleaningProcessSteps.length}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
