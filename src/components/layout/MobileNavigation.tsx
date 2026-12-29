"use client";

import { useEffect } from "react";
import Image from "next/image";
import { MapPin, Phone, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { businessConfig } from "@/config/business";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  navItems: readonly NavItem[];
  activeSection: string;
}

export function MobileNavigation({
  isOpen,
  onClose,
  navItems,
  activeSection,
}: MobileNavigationProps) {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="fixed inset-0 z-50 flex justify-end bg-[#041B35]/65 backdrop-blur-xs lg:hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <nav className="flex h-full w-full max-w-xs flex-col justify-between bg-white p-5 shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <Image
              src="/images/brand/rk-logo.webp"
              alt={businessConfig.name}
              width={132}
              height={101}
              className="h-12 w-auto object-contain"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#06274B] hover:bg-slate-50"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ul className="mt-5 space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={onClose}
                    className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#EDF8FF] text-[#005BAA]"
                        : "text-[#06274B] hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="space-y-3 border-t border-slate-100 pt-4">
          {businessConfig.phone.confirmed ? (
            <a
              href={`tel:${businessConfig.phone.raw}`}
              onClick={onClose}
              className="flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#D5E6F5] bg-[#EDF8FF] px-3.5 py-2 text-sm font-bold text-[#06274B]"
            >
              <Phone className="h-4 w-4 text-[#007BC5]" aria-hidden="true" />
              <span>Contact Us</span>
            </a>
          ) : null}

          <ButtonLink
            href="#contact"
            onClick={onClose}
            variant="primary"
            size="md"
            className="w-full"
          >
            Get a Quote
          </ButtonLink>

          <p className="flex items-start gap-2 text-xs leading-relaxed text-[#46566B]">
            <MapPin
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#007BC5]"
              aria-hidden="true"
            />
            <span>
              {businessConfig.address.locality}, {businessConfig.address.city}{" "}
              – {businessConfig.address.postalCode}
            </span>
          </p>
        </div>
      </nav>
    </div>
  );
}
