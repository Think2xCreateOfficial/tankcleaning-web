"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Mail, MapPin, Phone, User, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { businessConfig } from "@/config/business";
import { servicesData } from "@/data/services";
import type { ServiceTypeOption } from "@/types";

interface FooterProps {
  onSelectService?: (service: ServiceTypeOption) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const [showNotice, setShowNotice] = useState(false);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#06274B] text-slate-200">
      <Container className="py-12 sm:py-14">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand Information */}
          <div>
            <div className="inline-block rounded-xl bg-white p-3 shadow-sm">
              <Image
                src="/images/brand/rk-logo.webp"
                alt={`${businessConfig.name} logo`}
                width={156}
                height={119}
                className="h-[62px] w-auto object-contain"
              />
            </div>
            <p className="mt-3 text-sm font-semibold text-[#00A9E8]">
              {businessConfig.tagline}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-slate-300">
              {businessConfig.name} in {businessConfig.address.locality},{" "}
              {businessConfig.address.city} provides structured water storage
              tank cleaning services using a five-step cleaning process.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: "Home", href: "#home" },
                { label: "Services", href: "#services" },
                { label: "About Us", href: "#about" },
                { label: "Our Works", href: "#works" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-[#00A9E8]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cleaning Services */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Cleaning Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicesData.map((service) => (
                <li key={service.id}>
                  <a
                    href="#contact"
                    onClick={() => onSelectService?.(service.title)}
                    className="text-slate-300 transition-colors hover:text-[#00A9E8]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <User
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00A9E8]"
                  aria-hidden="true"
                />
                <span>Contact Person: {businessConfig.contactPerson}</span>
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#00A9E8]"
                  aria-hidden="true"
                />
                <address className="not-italic leading-relaxed">
                  {businessConfig.address.formattedLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>

              {businessConfig.phone.confirmed ? (
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#00A9E8]"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${businessConfig.phone.raw}`}
                    className="font-semibold text-white hover:text-[#00A9E8]"
                  >
                    {businessConfig.phone.display}
                  </a>
                </li>
              ) : null}

              {businessConfig.email.confirmed ? (
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#00A9E8]"
                    aria-hidden="true"
                  />
                  <a
                    href={`mailto:${businessConfig.email.raw}`}
                    className="hover:text-[#00A9E8]"
                  >
                    {businessConfig.email.display}
                  </a>
                </li>
              ) : null}

              <li>
                <a
                  href={businessConfig.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00A9E8] hover:underline"
                >
                  <span>Get Directions on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10 bg-[#041B35]">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-center text-xs text-slate-300 sm:flex-row sm:text-left">
          <p>
            Copyright © {currentYear} {businessConfig.name}. All rights
            reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setShowNotice(true)}
              className="text-slate-300 underline decoration-white/30 underline-offset-2 transition-colors hover:text-[#00A9E8]"
            >
              Enquiry &amp; Privacy Notice
            </button>
          </div>
        </Container>
      </div>

      {showNotice ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041B35]/75 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowNotice(false);
          }}
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 text-[#06274B] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-3">
              <h4
                id="privacy-notice-title"
                className="font-heading text-lg font-extrabold"
              >
                Enquiry &amp; Privacy Notice
              </h4>
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                aria-label="Close notice"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#06274B]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#46566B]">
              <p>
                Information submitted through the quotation enquiry forms on{" "}
                {businessConfig.name} is used solely to prepare your enquiry
                message and respond to your water tank cleaning request.
              </p>
              <p>
                This static website does not store personal form submissions in
                browser storage or external databases. When WhatsApp enquiry
                dispatch is active, your validated details are formatted into a
                WhatsApp message that you review and send directly.
              </p>
            </div>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowNotice(false)}
                className="rounded-lg bg-[#007BC5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#005BAA]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </footer>
  );
}
