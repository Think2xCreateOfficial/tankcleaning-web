import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ExternalLink, Mail, MapPin, Phone, User } from "lucide-react";
import { ServiceEnquiryForm } from "@/components/forms/ServiceEnquiryForm";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { businessConfig } from "@/config/business";
import type { ServiceTypeOption } from "@/types";

interface ContactSectionProps {
  selectedService?: ServiceTypeOption | "";
  selectionNonce?: number;
}

export function ContactSection({
  selectedService = "",
  selectionNonce = 0,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#DCECF9] bg-[#EDF8FF] py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Business Details */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Contact & Quotation"
              title="Ready for a Cleaner Water Tank?"
              description="Share your water tank cleaning requirements and request a quotation from R.K Water Tank Cleaning."
              align="left"
              titleId="contact-heading"
            />

            <div className="mt-7 space-y-5 rounded-2xl border border-[#D5E6F5] bg-white p-6 shadow-xs">
              <div>
                <h3 className="font-heading text-lg font-extrabold text-[#06274B]">
                  {businessConfig.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#007BC5]">
                  {businessConfig.tagline}
                </p>
              </div>

              <ul className="space-y-4 text-sm text-[#46566B]">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF8FF] text-[#007BC5]">
                    <User className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Contact Person
                    </p>
                    <p className="font-semibold text-[#06274B]">
                      {businessConfig.contactPerson}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF8FF] text-[#007BC5]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Business Address
                    </p>
                    <address className="mt-0.5 not-italic leading-relaxed text-[#06274B]">
                      {businessConfig.address.formattedLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={businessConfig.mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#005BAA] hover:underline"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </li>

                {businessConfig.phone.confirmed ? (
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF8FF] text-[#007BC5]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Phone
                      </p>
                      <a
                        href={`tel:${businessConfig.phone.raw}`}
                        className="font-bold text-[#06274B] hover:text-[#007BC5]"
                      >
                        {businessConfig.phone.display}
                      </a>
                    </div>
                  </li>
                ) : null}

                {businessConfig.whatsapp.confirmed ? (
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-700">
                      <WhatsAppIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        WhatsApp
                      </p>
                      <a
                        href={`https://wa.me/${businessConfig.whatsapp.raw}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#06274B] hover:text-[#007BC5]"
                      >
                        {businessConfig.whatsapp.display}
                      </a>
                    </div>
                  </li>
                ) : null}

                {businessConfig.email.confirmed ? (
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EDF8FF] text-[#007BC5]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Email
                      </p>
                      <a
                        href={`mailto:${businessConfig.email.raw}`}
                        className="font-bold text-[#06274B] hover:text-[#007BC5]"
                      >
                        {businessConfig.email.display}
                      </a>
                    </div>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>

          {/* Right Side: Detailed Service Enquiry Form */}
          <div className="lg:col-span-7">
            <ServiceEnquiryForm
              selectedService={selectedService}
              selectionNonce={selectionNonce}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
