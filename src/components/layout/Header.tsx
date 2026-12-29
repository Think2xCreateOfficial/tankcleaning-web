"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, Phone } from "lucide-react";
import {
  MobileNavigation,
  type NavItem,
} from "@/components/layout/MobileNavigation";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { businessConfig } from "@/config/business";
import { useActiveSection } from "@/hooks/useActiveSection";

const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "services", label: "Services", href: "#services" },
  { id: "about", label: "About Us", href: "#about" },
  { id: "works", label: "Our Works", href: "#works" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

const TRACKED_SECTIONS = ["home", "services", "about", "works", "contact"] as const;

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(TRACKED_SECTIONS);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
          isScrolled
            ? "border-b border-[#D5E6F5] shadow-[0_6px_22px_-12px_rgba(6,39,75,0.22)]"
            : "border-b border-slate-100"
        }`}
      >
        <Container className="flex h-[74px] items-center justify-between gap-4 sm:h-[80px]">
          <a
            href="#home"
            aria-label={`${businessConfig.name} — Return to top`}
            className="flex shrink-0 items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007BC5] rounded-md"
          >
            <Image
              src="/images/brand/rk-logo.webp"
              alt={`${businessConfig.name} logo`}
              width={140}
              height={107}
              priority
              className="h-[52px] w-auto object-contain sm:h-[58px]"
            />
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`rounded-md px-3.5 py-2 text-[14px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007BC5] ${
                        isActive
                          ? "bg-[#EDF8FF] text-[#005BAA]"
                          : "text-[#06274B] hover:bg-slate-50 hover:text-[#007BC5]"
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            {businessConfig.phone.confirmed ? (
              <a
                href={`tel:${businessConfig.phone.raw}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#06274B] transition-colors hover:text-[#007BC5]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDF8FF] text-[#007BC5]">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>Contact Us</span>
              </a>
            ) : null}

            <ButtonLink href="#contact" variant="primary" size="sm">
              <span>Get a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ButtonLink
              href="#contact"
              variant="primary"
              size="sm"
              className="hidden min-h-[38px] px-3.5 py-1.5 text-xs sm:inline-flex"
            >
              Get Quote
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#D5E6F5] bg-white text-[#06274B] transition-colors hover:bg-[#EDF8FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007BC5]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={NAV_ITEMS}
        activeSection={activeSection}
      />
    </>
  );
}
